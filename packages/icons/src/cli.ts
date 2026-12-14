#!/usr/bin/env node

import { relative } from "node:path";
import { scanIconUsages } from "./scanner";

const printHelp = () => {
  console.log(
    [
      "Usage: puzzle-icons scan [source-directory ...]",
      "",
      "Scan the selected source directories (default: current directory) for static",
      "Icon name props imported from @puzzle-ui/icons and print a preloadSSRIcons call.",
    ].join("\n"),
  );
};

const main = async () => {
  const [command, ...directories] = process.argv.slice(2);
  if (!command || command === "--help" || command === "-h") {
    printHelp();
    return;
  }
  if (command !== "scan") {
    throw new Error(`Unknown command "${command}". Run "puzzle-icons --help".`);
  }

  const root = process.cwd();
  const scan = await scanIconUsages(root, directories.length > 0 ? directories : ["."]);
  const values = scan.names.map((name) => `  ${JSON.stringify(name)},`).join("\n");
  console.log(`await preloadSSRIcons([\n${values}\n]);`);

  for (const usage of scan.dynamicUsages) {
    const location = `${relative(root, usage.file)}:${usage.line}:${usage.column}`;
    console.error(
      `Dynamic icon usage at ${location} (${usage.expression}) was not included; add its name manually.`,
    );
  }
};

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
