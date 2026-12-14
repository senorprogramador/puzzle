import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PUZZLE_ICON_VIRTUAL_ID,
  puzzleIcons,
} from "./vite";

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
  vi.unstubAllGlobals();
});

const createFixture = async (source: string) => {
  const root = await mkdtemp(join(tmpdir(), "puzzle-icons-vite-"));
  temporaryDirectories.push(root);
  const sourceDirectory = join(root, "src");
  await mkdir(sourceDirectory);
  await writeFile(join(sourceDirectory, "icons.tsx"), source);
  return root;
};

const invokeHook = async (
  hook: unknown,
  context: object,
  args: unknown[] = [],
): Promise<unknown> => {
  let handler = hook;
  if (typeof handler === "object" && handler !== null && "handler" in handler) {
    handler = handler.handler;
  }
  if (typeof handler !== "function") {
    throw new Error("Expected a Vite plugin hook function.");
  }
  return Reflect.apply(handler, context, args);
};

describe("puzzleIcons", () => {
  it("loads build-time icon data through the virtual module", async () => {
    const root = await createFixture(`
      import { Icon } from "@puzzle-ui/icons";
      const house = <Icon name="lucide:house" />;
    `);
    const fetchMock = vi.fn(async () =>
      new Response(
        JSON.stringify({
          prefix: "lucide",
          icons: { house: { body: "<path/>", width: 24, height: 24 } },
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    const plugin = puzzleIcons();
    const context = {
      warn: vi.fn(),
      error: (message: string): never => {
        throw new Error(message);
      },
    };

    await invokeHook(plugin.configResolved, {}, [{ root }]);
    await invokeHook(plugin.buildStart, context);

    const resolvedId = await invokeHook(
      plugin.resolveId,
      {},
      [PUZZLE_ICON_VIRTUAL_ID],
    );
    const code = await invokeHook(plugin.load, {}, [resolvedId]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(code).toContain('export default iconSSRData');
    expect(code).toContain('"lucide:house"');
  });

  it("fails when an SSR-preloaded icon has a dynamic name", async () => {
    const root = await createFixture(`
      import { Icon } from "@puzzle-ui/icons";
      const icon = <Icon name={iconName} preloadSSR />;
    `);
    const plugin = puzzleIcons();
    const context = {
      warn: vi.fn(),
      error: (message: string): never => {
        throw new Error(message);
      },
    };

    await invokeHook(plugin.configResolved, {}, [{ root }]);
    await expect(invokeHook(plugin.buildStart, context)).rejects.toThrow(
      "Dynamic Icon name at src/icons.tsx:3:26",
    );
  });

  it("warns when a dynamic icon name is not marked for SSR", async () => {
    const root = await createFixture(`
      import { Icon } from "@puzzle-ui/icons";
      const icon = <Icon name={iconName} />;
    `);
    const plugin = puzzleIcons();
    const context = {
      warn: vi.fn(),
      error: (message: string): never => {
        throw new Error(message);
      },
    };

    await invokeHook(plugin.configResolved, {}, [{ root }]);
    await invokeHook(plugin.buildStart, context);

    expect(context.warn).toHaveBeenCalledWith(
      expect.stringContaining("Dynamic Icon name at src/icons.tsx"),
    );
  });
});
