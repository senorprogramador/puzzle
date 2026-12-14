import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Icon, IconSSRProvider, type IconProps, type IconSSRData } from "./icon";

const renderIcon = (props: IconProps, icons: IconSSRData = {}) =>
  renderToStaticMarkup(
    createElement(
      IconSSRProvider,
      { icons },
      createElement(Icon, props),
    ),
  );

describe("Icon loading layout", () => {
  it("reserves an explicit size on the icon and its fallback", () => {
    const markup = renderIcon({ name: "lucide:star", size: 32 });
    expect(markup).toContain('width="32"');
    expect(markup).toContain('height="32"');
  });

  it("reserves one em by default", () => {
    const markup = renderIcon({ name: "lucide:star" });
    expect(markup).toContain('width="1em"');
    expect(markup).toContain('height="1em"');
    expect(markup).not.toContain("width:1em");
  });

  it("preserves caller styling and dimensions", () => {
    const markup = renderIcon({
      name: "lucide:star",
      width: 24,
      height: 30,
      style: { marginLeft: 8, color: "red" },
      className: "custom",
      "aria-hidden": true,
    });
    expect(markup).toContain('class="custom"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("margin-left:8px");
    expect(markup).toContain('width="24"');
    expect(markup).toContain('height="30"');
  });

  it("lets size and color override caller styling, including a zero size", () => {
    const markup = renderIcon({
      name: "lucide:star",
      size: 0,
      color: "blue",
      style: { width: 24, color: "red" },
    });
    expect(markup).toContain('width="0"');
    expect(markup).toContain('height="0"');
    expect(markup).toContain("color:blue");
    expect(markup).not.toContain("color:red");
  });

  it("uses explicit size before width and height props or style dimensions", () => {
    const markup = renderIcon({
      name: "lucide:star",
      size: 20,
      width: 24,
      height: 30,
      style: { width: 40, height: 50, color: "red" },
    });
    expect(markup).toContain('width="20"');
    expect(markup).toContain('height="20"');
  });

  it("uses the color prop before style color and retains unrelated styles", () => {
    const markup = renderIcon({
      name: "lucide:star",
      color: "blue",
      style: { color: "red", marginTop: 4 },
    });
    expect(markup).toContain("color:blue");
    expect(markup).toContain("margin-top:4px");
    expect(markup).not.toContain("color:red");
  });

  it("renders caller children unless the loader is enabled", () => {
    const child = createElement("title", null, "Search");
    const withChildren = renderIcon({ name: "lucide:search", children: child });
    const withLoader = renderIcon({
      name: "lucide:search",
      children: child,
      showLoader: true,
    });
    expect(withChildren).toContain("<title>Search</title>");
    expect(withLoader).not.toContain("<title>Search</title>");
    expect(withLoader.match(/<rect\b/g)).toHaveLength(12);
  });

  it("renders preloaded icon data into server HTML", () => {
    const markup = renderIcon(
      { name: "lucide:star", preloadSSR: true },
      {
        "lucide:star": {
          body: '<path d="M1 1h2v2"/>',
          width: 24,
          height: 24,
        },
      },
    );
    expect(markup).toContain("<svg");
    expect(markup).toContain('<path d="M1 1h2v2"/>');
    expect(markup).toContain('viewBox="0 0 24 24"');
  });

  it("requires preloaded data for icons marked for SSR", () => {
    expect(() => renderIcon({ name: "lucide:star", preloadSSR: true })).toThrow(
      'Icon "lucide:star" is marked for SSR preloading',
    );
  });
});
