import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMediaAssetService, createMediaFolderService } from "@puzzle-ui/media";
import { InMemoryMediaObjectStorageAdapter } from "@puzzle-ui/media/testing/adapters";
import { VideoUpload, type VideoUploadHandler } from "@puzzle-ui/ui";
import { afterEach, describe, expect, it } from "vitest";

import { createMediaClient, createMediaUploadQueue } from "@puzzle-ui/fullstack/media/client";
import { MemoryStorageAdapter } from "../../media/tests/helpers/memory-storage-adapter.ts";
import { createMediaFixture } from "./media-fixtures.mjs";

afterEach(cleanup);

describe("VideoUpload media integration (browser)", () => {
  it("uploads the real video fixture through the media API and object storage", async () => {
    const response = await fetch(
      new URL(
        "../../ui/src/components/forms/video-upload/fixtures/finite-duration.webm",
        import.meta.url,
      ),
    );
    expect(response.ok).toBe(true);

    const source = await response.blob();
    const expectedBytes = new Uint8Array(await source.arrayBuffer());
    const file = new File([source], "sample.webm", {
      type: "video/webm",
      lastModified: 1,
    });

    const storage = new MemoryStorageAdapter();
    const objectStorage = new InMemoryMediaObjectStorageAdapter();
    const assets = createMediaAssetService({ storage, objectStorage });
    const folders = createMediaFolderService({ storage });
    await Promise.all([assets.ready, folders.ready]);

    const api = createMediaFixture({
      assets,
      folders,
      objectStorage,
      allowedMimeTypes: undefined,
      maxUploadBytes: expectedBytes.byteLength,
    });
    const apiRequests: string[] = [];
    const client = createMediaClient({
      fetch: async (input, init) => {
        const requestUrl =
          input instanceof Request
            ? input.url
            : new URL(input, "https://app.example.test").toString();
        const request = new Request(requestUrl, init);
        apiRequests.push(
          `${request.method} ${new URL(request.url).pathname}`,
        );
        return api.server.dispatch(request);
      },
      uploadTransport: async ({ target, file: upload, onProgress }) => {
        expect(target.method).toBe("PUT");
        const uploadId = new URL(target.url).pathname
          .split("/")
          .filter(Boolean)[0];
        if (!uploadId) throw new Error("The media upload target has no session ID.");
        const bytes = new Uint8Array(await upload.arrayBuffer());
        await objectStorage.writeForTesting(uploadId, bytes, upload.type);
        onProgress(bytes.byteLength, upload.size);
      },
    });
    const queue = createMediaUploadQueue(client, { maxRetries: 0 });

    let uploadedAsset:
      | {
          id: string;
          kind: string;
          mimeType: string;
          size: number;
          status: string;
        }
      | undefined;
    const onUpload: VideoUploadHandler = (sourceFile, context) => {
      const task = queue.createTask(
        {
          file: sourceFile,
          kind: "video",
          metadata: {
            width: context.metadata.width,
            height: context.metadata.height,
            duration: context.metadata.duration,
          },
        },
        {
          signal: context.signal,
          onProgress: (progress) => context.onProgress(progress.percent),
        },
      );

      return {
        done: task.promise.then((asset) => {
          uploadedAsset = asset;
        }),
        pause: () => task.pause(),
        resume: () => task.resume(sourceFile),
        cancel: () => task.cancel(),
      };
    };

    const user = userEvent.setup();
    const { container } = render(<VideoUpload onUpload={onUpload} />);
    const input = container.querySelector<HTMLInputElement>('input[type="file"]');
    if (!input) throw new Error("VideoUpload did not render a file input.");
    await user.upload(input, file);

    expect(
      await screen.findByText("Uploaded · awaiting processing status"),
    ).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(uploadedAsset).toMatchObject({
      kind: "video",
      mimeType: "video/webm",
      size: expectedBytes.byteLength,
      status: "uploaded",
    });
    expect(apiRequests).toContain("POST /api/media/uploads/intent");
    expect(
      apiRequests.some(
        (request) =>
          request.startsWith("POST /api/media/uploads/") &&
          request.endsWith("/complete"),
      ),
    ).toBe(true);

    if (!uploadedAsset) throw new Error("The media client did not return an asset.");
    const storedAsset = await assets.get("tenant-a", uploadedAsset.id);
    expect(objectStorage.getBytesForTesting(storedAsset.object)).toEqual(
      expectedBytes,
    );
    queue.close();
  });
});
