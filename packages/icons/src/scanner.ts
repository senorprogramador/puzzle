import { parse } from "@babel/parser";
import { readdir, readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";

const SOURCE_EXTENSION = /\.(?:tsx?|jsx?|mts|cts|mjs|cjs)$/;
const IGNORED_DIRECTORIES = new Set([
  ".git",
  ".next",
  ".turbo",
  "build",
  "coverage",
  "dist",
  "node_modules",
]);
const SKIPPED_AST_KEYS = new Set([
  "comments",
  "leadingComments",
  "innerComments",
  "trailingComments",
  "tokens",
  "loc",
  "start",
  "end",
  "extra",
]);

type ASTNode = Record<string, unknown> & { type: string };

export type DynamicIconUsage = {
  file: string;
  line: number;
  column: number;
  requiresSSR: boolean;
  expression: string;
};

export type IconSourceScan = {
  names: string[];
  dynamicUsages: DynamicIconUsage[];
  files: string[];
  directories: string[];
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isASTNode = (value: unknown): value is ASTNode =>
  isRecord(value) && typeof value.type === "string";

const visitAST = (value: unknown, visit: (node: ASTNode) => void): void => {
  if (Array.isArray(value)) {
    value.forEach((item) => visitAST(item, visit));
    return;
  }
  if (!isASTNode(value)) return;

  visit(value);
  for (const [key, child] of Object.entries(value)) {
    if (!SKIPPED_AST_KEYS.has(key)) visitAST(child, visit);
  }
};

const getNode = (node: ASTNode, key: string): ASTNode | undefined => {
  const value = node[key];
  return isASTNode(value) ? value : undefined;
};

const getRecord = (
  node: Record<string, unknown>,
  key: string,
): Record<string, unknown> | undefined => {
  const value = node[key];
  return isRecord(value) ? value : undefined;
};

const getIdentifier = (node: ASTNode | undefined): string | undefined =>
  node?.type === "Identifier" || node?.type === "JSXIdentifier"
    ? typeof node.name === "string"
      ? node.name
      : undefined
    : undefined;

const getStringLiteral = (node: ASTNode | undefined): string | undefined =>
  node?.type === "StringLiteral" && typeof node.value === "string"
    ? node.value
    : undefined;

const getStaticValue = (node: ASTNode | undefined): string | undefined => {
  if (!node) return undefined;
  const literal = getStringLiteral(node);
  if (literal !== undefined) return literal;

  if (node.type === "TemplateLiteral") {
    const expressions = node.expressions;
    const quasis = node.quasis;
    if (Array.isArray(expressions) && expressions.length === 0 && Array.isArray(quasis)) {
      const first = quasis[0];
      if (isRecord(first)) {
        const value = getRecord(first, "value");
        if (typeof value?.cooked === "string") return value.cooked;
      }
    }
  }

  if (
    node.type === "TSAsExpression" ||
    node.type === "TSTypeAssertion" ||
    node.type === "TSNonNullExpression" ||
    node.type === "ParenthesizedExpression"
  ) {
    return getStaticValue(getNode(node, "expression"));
  }
};

const sourceLocation = (node: ASTNode) => {
  const location = getRecord(node, "loc");
  const start = location && getRecord(location, "start");
  return {
    line: typeof start?.line === "number" ? start.line : 1,
    column: typeof start?.column === "number" ? start.column + 1 : 1,
  };
};

const sourceExpression = (node: ASTNode, source: string): string => {
  const start = typeof node.start === "number" ? node.start : 0;
  const end = typeof node.end === "number" ? node.end : start;
  return source.slice(start, end);
};

const isPreloadEnabled = (attributes: ASTNode[]): boolean => {
  const attribute = attributes.find(
    (item) =>
      item.type === "JSXAttribute" &&
      getIdentifier(getNode(item, "name")) === "preloadSSR",
  );
  if (!attribute) return false;
  if (!attribute.value) return true;

  const value = getNode(attribute, "value");
  const expression = value?.type === "JSXExpressionContainer"
    ? getNode(value, "expression")
    : value;
  return expression?.type !== "BooleanLiteral" || expression.value !== false;
};

const isIconTag = (
  node: ASTNode | undefined,
  iconBindings: Set<string>,
  iconNamespaces: Set<string>,
): boolean => {
  if (!node) return false;
  if (node.type === "JSXIdentifier") {
    const name = getIdentifier(node);
    return name !== undefined && iconBindings.has(name);
  }
  if (node.type === "JSXMemberExpression") {
    const objectName = getIdentifier(getNode(node, "object"));
    const propertyName = getIdentifier(getNode(node, "property"));
    return objectName !== undefined &&
      propertyName === "Icon" &&
      iconNamespaces.has(objectName);
  }
  return false;
};

const scanSource = (
  source: string,
  file: string,
): Pick<IconSourceScan, "names" | "dynamicUsages"> => {
  let ast: unknown;
  try {
    ast = parse(source, {
      sourceType: "unambiguous",
      plugins: ["typescript", "jsx", "decorators-legacy", "importAttributes"],
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`Could not scan icon usages in "${file}": ${detail}`, {
      cause: error,
    });
  }

  const iconBindings = new Set<string>();
  const iconNamespaces = new Set<string>();
  visitAST(ast, (node) => {
    if (
      node.type !== "ImportDeclaration" ||
      getStringLiteral(getNode(node, "source")) !== "@puzzle-ui/icons" ||
      !Array.isArray(node.specifiers)
    ) {
      return;
    }

    for (const specifier of node.specifiers) {
      if (!isASTNode(specifier)) continue;
      const localName = getIdentifier(getNode(specifier, "local"));
      if (!localName) continue;

      if (
        specifier.type === "ImportSpecifier" &&
        getIdentifier(getNode(specifier, "imported")) === "Icon"
      ) {
        iconBindings.add(localName);
      } else if (specifier.type === "ImportNamespaceSpecifier") {
        iconNamespaces.add(localName);
      }
    }
  });

  const names = new Set<string>();
  const dynamicUsages: DynamicIconUsage[] = [];
  visitAST(ast, (node) => {
    if (node.type !== "JSXOpeningElement") return;
    if (!isIconTag(getNode(node, "name"), iconBindings, iconNamespaces)) return;

    const attributes = Array.isArray(node.attributes)
      ? node.attributes.filter(isASTNode)
      : [];
    const requiresSSR = isPreloadEnabled(attributes);
    const nameAttributes = attributes.filter(
      (attribute) =>
        attribute.type === "JSXAttribute" &&
        getIdentifier(getNode(attribute, "name")) === "name",
    );

    for (const attribute of nameAttributes) {
      const value = getNode(attribute, "value");
      const expression =
        value?.type === "JSXExpressionContainer"
          ? getNode(value, "expression")
          : value;
      const name = getStaticValue(expression);
      if (name !== undefined) {
        names.add(name);
        continue;
      }

      const location = sourceLocation(attribute);
      dynamicUsages.push({
        file,
        ...location,
        requiresSSR,
        expression: sourceExpression(attribute, source),
      });
    }

    for (const spread of attributes.filter(
      (attribute) => attribute.type === "JSXSpreadAttribute",
    )) {
      dynamicUsages.push({
        file,
        ...sourceLocation(spread),
        requiresSSR,
        expression: sourceExpression(spread, source),
      });
    }
  });

  return {
    names: [...names].sort((left, right) => left.localeCompare(right)),
    dynamicUsages,
  };
};

const collectSourceFiles = async (directory: string): Promise<string[]> => {
  const files: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name),
  )) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) {
        files.push(...(await collectSourceFiles(path)));
      }
    } else if (entry.isFile() && SOURCE_EXTENSION.test(extname(entry.name))) {
      files.push(path);
    }
  }

  return files;
};

export const scanIconUsages = async (
  root: string,
  include: readonly string[],
): Promise<IconSourceScan> => {
  if (include.length === 0) {
    throw new Error("At least one icon source directory must be configured.");
  }

  const directories = [...new Set(include.map((directory) => resolve(root, directory)))];
  const files = [
    ...new Set(
      (
        await Promise.all(directories.map((directory) => collectSourceFiles(directory)))
      ).flat(),
    ),
  ].sort((left, right) => left.localeCompare(right));
  const scans = await Promise.all(
    files.map(async (file) => scanSource(await readFile(file, "utf8"), file)),
  );
  const dynamicUsages = scans.flatMap((scan) => scan.dynamicUsages);
  const names = [...new Set(scans.flatMap((scan) => scan.names))].sort((left, right) =>
    left.localeCompare(right),
  );

  return {
    names,
    dynamicUsages,
    files,
    directories,
  };
};

export const isIconSourceFile = (file: string): boolean =>
  SOURCE_EXTENSION.test(extname(file));
