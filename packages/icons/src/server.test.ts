import { afterEach, describe, expect, it, vi } from "vitest";
import { preloadSSRIcons } from "./server";

const makeResponse = (prefix: string, names: string[]) =>
  new Response(
    JSON.stringify({
      prefix,
      icons: Object.fromEntries(
        names.map((name) => [
          name,
          { body: `<path id="${name}"/>`, width: 24, height: 24 },
        ]),
      ),
    }),
    { status: 200 },
  );

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("preloadSSRIcons", () => {
  it("deduplicates names and batches by provider and prefix", async () => {
    const requestedURLs: URL[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: URL) => {
        requestedURLs.push(new URL(input));
        const prefix = requestedURLs.at(-1)?.pathname.split("/").at(-1)?.replace(".json", "") ?? "";
        const names = requestedURLs
          .at(-1)
          ?.searchParams.get("icons")
          ?.split(",") ?? [];
        return makeResponse(prefix, names);
      }),
    );

    const icons = await preloadSSRIcons(
      [
        "lucide:house",
        "lucide:search",
        "lucide:house",
        "tabler:house",
        "@custom:lucide:house",
      ],
      { apiProviders: { custom: "https://icons.example/api" } },
    );

    expect(requestedURLs).toHaveLength(3);
    expect(
      requestedURLs.map((url) => [url.host, url.pathname, url.searchParams.get("icons")]),
    ).toEqual([
      ["api.iconify.design", "/lucide.json", "house,search"],
      ["api.iconify.design", "/tabler.json", "house"],
      ["icons.example", "/api/lucide.json", "house"],
    ]);
    expect(icons["lucide:house"].body).toBe('<path id="house"/>');
    expect(icons["@custom:lucide:house"].body).toBe('<path id="house"/>');
  });

  it("rejects unconfigured providers before making a request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(preloadSSRIcons(["@custom:lucide:house"])).rejects.toThrow(
      'No API resource is configured for Iconify provider "custom"',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("requires HTTPS for configured custom providers", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      preloadSSRIcons(["@custom:lucide:house"], {
        apiProviders: { custom: "http://icons.example/api" },
      }),
    ).rejects.toThrow('Iconify provider "custom" must use an HTTPS API base URL');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects invalid names and failed API responses", async () => {
    await expect(preloadSSRIcons(["../icons:house"])).rejects.toThrow(
      'Invalid Iconify icon name "../icons:house"',
    );

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("unavailable", { status: 503 })),
    );
    await expect(preloadSSRIcons(["lucide:house"])).rejects.toThrow(
      "failed with HTTP 503",
    );
  });

  it("rejects icons missing from a successful API response", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => makeResponse("lucide", [])));

    await expect(preloadSSRIcons(["lucide:house"])).rejects.toThrow(
      'Icon "lucide:house" was not found by the Iconify API',
    );
  });
});
