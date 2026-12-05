import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentPropsWithRef, CSSProperties } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Theme } from "@puzzle-ui/theme";
import { FoldProvider } from "@puzzle-ui/hooks";
import { createResourceScheduler } from "@puzzle-ui/core/resources";
import { AppBar } from "./index";
import { PageLayout } from "../page-layout";

vi.mock("@puzzle-ui/icons", () => ({
  Icon: ({
    name,
    size,
    color,
  }: {
    name: string;
    size?: number;
    color?: string;
  }) => (
    <svg
      data-testid="app-bar-icon"
      data-icon-name={name}
      data-icon-size={size}
      color={color}
    />
  ),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const navigationItems = [
  { label: "Home", href: "/", current: true },
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: "https://github.com", external: true },
];

describe("AppBar", () => {
  it("includes a nonce-authorized offset initializer in sticky server markup", () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(
      <AppBar title="Puzzle" sticky nonce="request-nonce" />,
    );

    expect(container.querySelector("script")).toHaveAttribute(
      "nonce",
      "request-nonce",
    );
    expect(container.querySelector("script")?.textContent).toContain(
      "--puzzle-sticky-offset",
    );
    expect(container.querySelector("style")).toHaveAttribute(
      "nonce",
      "request-nonce",
    );
    expect(container.querySelector("header")).toHaveAttribute(
      "data-puzzle-app-bar",
    );
  });

  it("omits the offset initializer for a non-sticky server render", () => {
    const markup = renderToString(<AppBar title="Puzzle" />);

    expect(markup).not.toContain("<script");
    expect(markup).not.toContain("<style");
    expect(markup).not.toContain("data-puzzle-app-bar=");
  });

  it("measures a sticky app bar inside the page header and restores the offset", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 1000, 80),
    );

    const { container, rerender } = render(
      <PageLayout>
        <PageLayout.Header>
          <AppBar title="Puzzle" sticky />
        </PageLayout.Header>
        <PageLayout.Main>Content</PageLayout.Main>
      </PageLayout>,
    );
    const layout = container.querySelector<HTMLElement>(
      "[data-puzzle-page-layout]",
    )!;

    expect(layout.style.getPropertyValue("--puzzle-sticky-offset")).toBe(
      "80px",
    );

    rerender(
      <PageLayout>
        <PageLayout.Header>
          <AppBar title="Puzzle" />
        </PageLayout.Header>
        <PageLayout.Main>Content</PageLayout.Main>
      </PageLayout>,
    );

    expect(layout.style.getPropertyValue("--puzzle-sticky-offset")).toBe("");
  });

  it("does not let a content example overwrite the page header offset", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 1000, 80),
    );

    const { container } = render(
      <PageLayout style={{ "--puzzle-sticky-offset": "64px" } as CSSProperties}>
        <PageLayout.Main>
          <AppBar title="Example" sticky />
        </PageLayout.Main>
      </PageLayout>,
    );

    expect(
      container
        .querySelector<HTMLElement>("[data-puzzle-page-layout]")!
        .style.getPropertyValue("--puzzle-sticky-offset"),
    ).toBe("64px");
  });

  it("renders the brand as a link labelled by the title", () => {
    render(<AppBar title="Puzzle" logoHref="/home" />);

    expect(screen.getByRole("link", { name: "Puzzle" })).toHaveAttribute(
      "href",
      "/home",
    );
  });

  it("falls back to Home as the brand label for a logo-only brand", () => {
    render(<AppBar logo={<svg />} />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("marks only the current item with aria-current=page", () => {
    render(<AppBar title="Puzzle" navigationItems={navigationItems} />);

    const desktop = screen.getAllByRole("navigation")[0]!;

    expect(within(desktop).getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      within(desktop).getByRole("link", { name: "Docs" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("protects external links from reverse tabnabbing", () => {
    render(<AppBar title="Puzzle" navigationItems={navigationItems} />);

    const link = within(screen.getAllByRole("navigation")[0]!).getByRole(
      "link",
      { name: "GitHub" },
    );

    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.getAttribute("rel")).toContain("noreferrer");
  });

  it("renders navigation icons around the label without changing its accessible name", () => {
    const customIcon = <span data-testid="custom-app-bar-icon">Custom</span>;
    render(
      <AppBar
        navigationItems={[
          {
            label: "Projects",
            href: "/projects",
            prefixIcon: "lucide:folder",
            suffixIcon: "lucide:chevron-right",
          },
          {
            label: "Custom",
            href: "/custom",
            prefixIcon: customIcon,
          },
        ]}
      />,
    );

    const navigation = screen.getAllByRole("navigation")[0]!;
    const projectsLink = within(navigation).getByRole("link", {
      name: "Projects",
    });
    const projectsChildren = Array.from(projectsLink.children);

    expect(projectsChildren.map((child) => child.className)).toEqual([
      "puzzle-app-bar__link-icon",
      "puzzle-app-bar__link-label",
      "puzzle-app-bar__link-icon",
    ]);
    expect(
      within(projectsLink).getAllByTestId("app-bar-icon").map((icon) => ({
        name: icon.getAttribute("data-icon-name"),
        size: icon.getAttribute("data-icon-size"),
        color: icon.getAttribute("color"),
      })),
    ).toEqual([
      { name: "lucide:folder", size: "16", color: "currentColor" },
      { name: "lucide:chevron-right", size: "16", color: "currentColor" },
    ]);
    expect(
      within(projectsLink).getAllByText(/Projects/).length,
    ).toBeGreaterThan(0);
    expect(
      within(navigation).getByRole("link", { name: "Custom" }).querySelector(
        '[data-testid="custom-app-bar-icon"]',
      ),
    ).toBeTruthy();
  });

  it("renders navigation links through the configured theme Link", () => {
    const RouterLink = ({
      to,
      ...props
    }: ComponentPropsWithRef<"a"> & { to: string }) => (
      <a href={to} data-router-link="true" {...props} />
    );

    render(
      <Theme components={{ link: { component: RouterLink, hrefProp: "to" } }}>
        <AppBar title="Puzzle" navigationItems={navigationItems} />
      </Theme>,
    );

    expect(screen.getAllByRole("link", { name: "Docs" })[0]).toHaveAttribute(
      "data-router-link",
      "true",
    );
    expect(screen.getByRole("link", { name: "Puzzle" })).toHaveAttribute(
      "data-router-link",
      "true",
    );
  });

  it("omits the menu button without navigation", () => {
    render(<AppBar title="Puzzle" />);

    expect(
      screen.queryByRole("button", { name: "Open navigation" }),
    ).toBeNull();
  });

  it("links the menu button to the mobile navigation and reports its state", async () => {
    const user = userEvent.setup();

    render(<AppBar title="Puzzle" navigationItems={navigationItems} />);

    const button = screen.getByRole("button", { name: "Open navigation" });

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(
      document.getElementById(button.getAttribute("aria-controls")!),
    ).toBeTruthy();

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(
      await screen.findByRole(
        "dialog",
        { name: "Main navigation" },
        { timeout: 5000 },
      ),
    ).toBeTruthy();
  });

  it("prefetches the drawer on idle without mounting it", async () => {
    const idleCallbacks: Array<() => void> = [];
    const scheduler = createResourceScheduler();
    const registerResource = vi.spyOn(scheduler, "register");
    vi.stubGlobal(
      "requestIdleCallback",
      (callback: () => void) => {
        idleCallbacks.push(callback);
        return idleCallbacks.length;
      },
    );
    vi.stubGlobal("cancelIdleCallback", vi.fn());

    render(
      <FoldProvider scheduler={scheduler}>
        <AppBar title="Puzzle" navigationItems={navigationItems} />
      </FoldProvider>,
    );

    expect(registerResource).toHaveBeenCalledWith(
      expect.objectContaining({
        resource: expect.objectContaining({
          type: "component-chunk",
          priority: "low",
        }),
      }),
    );
    expect(idleCallbacks).toHaveLength(1);
    expect(
      screen.queryByRole("dialog", { name: "Main navigation" }),
    ).toBeNull();

    await act(async () => {
      idleCallbacks[0]!();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(
      screen.queryByRole("dialog", { name: "Main navigation" }),
    ).toBeNull();

    await userEvent.setup().click(
      screen.getByRole("button", { name: "Open navigation" }),
    );
    expect(
      await screen.findByRole("dialog", { name: "Main navigation" }),
    ).toBeTruthy();
  });

  it("renders custom navigation items and trailing components", () => {
    render(
      <AppBar
        title="Puzzle"
        customNavigationItems={["One", "Two"]}
        renderCustomNavigationItems={(item) => <span>{item}</span>}
        trailingComponents={<button type="button">Sign in</button>}
      />,
    );

    expect(screen.getAllByText("One").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy();
  });

  it("uses ariaLabel for the navigation landmark", () => {
    render(
      <AppBar
        title="Puzzle"
        navigationItems={navigationItems}
        ariaLabel="Site"
      />,
    );

    expect(
      screen.getAllByRole("navigation", { name: "Site" }).length,
    ).toBeGreaterThan(0);
  });
});
