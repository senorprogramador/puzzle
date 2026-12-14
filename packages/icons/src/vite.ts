import { isAbsolute, relative, resolve, sep } from "node:path";
import type { Plugin } from "vite";
import { isIconSourceFile, scanIconUsages } from "./scanner";
import { preloadSSRIcons, type PreloadSSRIconsOptions } from "./server";

export const PUZZLE_ICON_VIRTUAL_ID = "virtual:puzzle-icons/ssr";

const RESOLVED_VIRTUAL_ID = `\0${PUZZLE_ICON_VIRTUAL_ID}`;

export type PuzzleIconsViteOptions = PreloadSSRIconsOptions & {
  include?: readonly string[];
};

const isWithinDirectory = (directory: string, file: string): boolean => {
  const path = relative(directory, file);
  return path !== "" && path !== ".." &&
    !path.startsWith(`..${sep}`) &&
    !isAbsolute(path);
};

const serializeModule = (icons: Awaited<ReturnType<typeof preloadSSRIcons>>) => {
  const data = JSON.stringify(icons)
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
  return `const iconSSRData = ${data};\nexport { iconSSRData };\nexport default iconSSRData;\n`;
};

export const puzzleIcons = (
  options: PuzzleIconsViteOptions = {},
): Plugin => {
  const include = options.include ?? ["src"];
  let root = process.cwd();
  let sourceDirectories: string[] = [];
  let sourceFiles = new Set<string>();
  let moduleCode = serializeModule({});
  let loadedNames = "";

  const refresh = async (context: {
    warn: (warning: string) => void;
    error: (message: string) => never;
  }) => {
    const scan = await scanIconUsages(root, include);
    sourceDirectories = scan.directories;
    sourceFiles = new Set(scan.files);

    for (const usage of scan.dynamicUsages) {
      const location = `${relative(root, usage.file)}:${usage.line}:${usage.column}`;
      const warning =
        `Dynamic Icon name at ${location} (${usage.expression}) cannot be resolved by the ` +
        "Vite preloader.";
      if (usage.requiresSSR) context.error(warning);
      context.warn(warning);
    }

    const nameKey = JSON.stringify(scan.names);
    if (nameKey !== loadedNames) {
      const icons = await preloadSSRIcons(scan.names, {
        apiProviders: options.apiProviders,
      });
      moduleCode = serializeModule(icons);
      loadedNames = nameKey;
    }
  };

  return {
    name: "@puzzle-ui/icons:vite",
    enforce: "pre",
    configResolved(resolvedConfig) {
      root = resolvedConfig.root;
    },
    async buildStart() {
      await refresh(this);
    },
    resolveId(source) {
      return source === PUZZLE_ICON_VIRTUAL_ID
        ? RESOLVED_VIRTUAL_ID
        : undefined;
    },
    load(id) {
      return id === RESOLVED_VIRTUAL_ID ? moduleCode : undefined;
    },
    async handleHotUpdate({ file, modules, server }) {
      const absoluteFile = resolve(root, file);
      if (
        !isIconSourceFile(absoluteFile) ||
        (!sourceFiles.has(absoluteFile) &&
          !sourceDirectories.some((directory) =>
            isWithinDirectory(directory, absoluteFile),
          ))
      ) {
        return;
      }

      await refresh(this);
      const virtualModule = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
      if (!virtualModule) return;
      server.moduleGraph.invalidateModule(virtualModule);
      return [...new Set([...modules, virtualModule])];
    },
  };
};
