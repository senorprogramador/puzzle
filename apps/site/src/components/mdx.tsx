import defaultMdxComponents from "fumadocs-ui/mdx";
import type { ComponentProps, ComponentType } from "react";
import type { MDXComponents } from "mdx/types";
import { cn } from "@puzzle-ui/core";
import { PackageManagerTab, PackageManagerTabs } from "./package-manager-tabs";
import { Link } from "@puzzle-ui/ui";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

// Wraps Fumadocs' heading (keeps anchors and copy-link) with Puzzle typography.
const createHeading = (tag: HeadingTag, level: string) => {
  const Base = defaultMdxComponents[tag] as ComponentType<
    ComponentProps<HeadingTag>
  >;

  const Heading = (props: ComponentProps<HeadingTag>) => (
    <Base
      {...props}
      className={cn(
        "not-prose",
        "puzzle-docs-heading",
        `puzzle-typography-${level}`,
        props.className,
      )}
    />
  );

  return Heading;
};

const headings = {
  h1: createHeading("h1", "headline1"),
  h2: createHeading("h2", "headline2"),
  h3: createHeading("h3", "headline3"),
  h4: createHeading("h4", "headline4"),
};

export const DocsHeading2 = headings.h2;

const createLink = () => {
  return (props: ComponentProps<"a">) => (
    <Link
      {...props}
      className={cn("not-prose", props.className)}
      href={props.href ?? "#"}
    />
  );
};

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...headings,
    PackageManagerTabs,
    PackageManagerTab,
    ...components,
    a: createLink(),
  } satisfies MDXComponents;
}
export const useMDXComponents = getMDXComponents;
declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
