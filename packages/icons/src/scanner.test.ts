import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { scanIconUsages } from "./scanner";

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories.splice(0).map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );
});

const createFixture = async (source: string) => {
  const root = await mkdtemp(join(tmpdir(), "puzzle-icons-scanner-"));
  temporaryDirectories.push(root);
  const sourceDirectory = join(root, "src");
  await mkdir(sourceDirectory);
  await writeFile(join(sourceDirectory, "icons.tsx"), source);
  return root;
};

describe("scanIconUsages", () => {
  it("collects static names from aliased and namespace imports and reports dynamic names", async () => {
    const root = await createFixture(`
      import { Icon as PuzzleIcon } from "@puzzle-ui/icons";
      import * as Icons from "@puzzle-ui/icons";

      const house = <PuzzleIcon name="lucide:house" preloadSSR />;
      const search = <Icons.Icon name={\`lucide:search\`} preloadSSR={true} />;
      const dynamic = <PuzzleIcon name={iconName} preloadSSR={false} />;
      const spread = <Icons.Icon {...iconProps} />;
      const unrelated = <OtherIcon name="lucide:ignored" />;
    `);

    const scan = await scanIconUsages(root, ["src"]);

    expect(scan.names).toEqual(["lucide:house", "lucide:search"]);
    expect(scan.dynamicUsages).toHaveLength(2);
    expect(scan.dynamicUsages[0]).toMatchObject({
      requiresSSR: false,
      expression: "name={iconName}",
    });
    expect(scan.dynamicUsages[1]).toMatchObject({
      requiresSSR: false,
      expression: "{...iconProps}",
    });
    expect(scan.files).toEqual([join(root, "src", "icons.tsx")]);
  });

  it("includes dynamic names marked for SSR in its diagnostics", async () => {
    const root = await createFixture(`
      import { Icon } from "@puzzle-ui/icons";
      const icon = <Icon name={iconName} preloadSSR />;
    `);

    const scan = await scanIconUsages(root, ["src"]);

    expect(scan.dynamicUsages).toHaveLength(1);
    expect(scan.dynamicUsages[0]).toMatchObject({
      requiresSSR: true,
      expression: "name={iconName}",
      line: 3,
    });
  });
});
