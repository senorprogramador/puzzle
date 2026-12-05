import { cleanup, render, screen } from "@testing-library/react";
import { Theme } from "@puzzle-ui/theme";
import { afterEach, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";

import { Button } from "./index";

afterEach(cleanup);

it("preserves native keyboard activation and form submission semantics", async () => {
  const onPreview = vi.fn();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <><button>Before</button><form onSubmit={onSubmit}>
      <Button onClick={onPreview}>Preview</Button>
      <Button type="submit">Publish</Button>
    </form></>,
  );
  screen.getByRole("button", { name: "Before" }).focus();
  await userEvent.keyboard("{Tab}");
  expect(screen.getByRole("button", { name: "Preview" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(onPreview).toHaveBeenCalledOnce();
  expect(onSubmit).not.toHaveBeenCalled();

  await userEvent.keyboard("{Tab}");
  expect(screen.getByRole("button", { name: "Publish" })).toHaveFocus();
  await userEvent.keyboard(" ");
  expect(onSubmit).toHaveBeenCalledOnce();
});

it("skips disabled/loading controls in the tab order and blocks a focused loading link", async () => {
  const onClick = vi.fn();
  render(
    <><button>Before</button><Button disabled>Disabled</Button>
      <Button href="#blocked" loading onClick={onClick}>Loading</Button><button>After</button></>,
  );
  screen.getByRole("button", { name: "Before" }).focus();
  await userEvent.keyboard("{Tab}");
  expect(screen.getByRole("button", { name: "After" })).toHaveFocus();

  const hash = window.location.hash;
  screen.getByRole("link", { name: "Loading" }).focus();
  await userEvent.keyboard("{Enter}");
  await userEvent.keyboard(" ");
  expect(onClick).not.toHaveBeenCalled();
  expect(window.location.hash).toBe(hash);
});

it("shows a visible themed keyboard focus indicator", async () => {
  render(<Theme scope="local"><button>Before</button><Button>Action</Button></Theme>);
  screen.getByRole("button", { name: "Before" }).focus();
  await userEvent.keyboard("{Tab}");
  const button = screen.getByRole("button", { name: "Action" });

  expect(button).toHaveFocus();
  expect(button.matches(":focus-visible")).toBe(true);
  expect(getComputedStyle(button).outlineStyle).toBe("solid");
  expect(parseFloat(getComputedStyle(button).outlineWidth)).toBeGreaterThan(0);
});

it("uses the customizable border-radius token with the theme radius as its default", () => {
  render(
    <Theme scope="local">
      <div data-testid="radius-scope"><Button>Action</Button></div>
      <span
        data-testid="theme-radius"
        style={{ borderRadius: "var(--puzzle-radius-md)" }}
      />
    </Theme>,
  );
  const button = screen.getByRole("button", { name: "Action" });
  const themeRadius = getComputedStyle(screen.getByTestId("theme-radius"));

  expect(getComputedStyle(button).borderRadius).toBe(themeRadius.borderRadius);

  screen.getByTestId("radius-scope").style.setProperty("--puzzle-button-border-radius", "13px");
  expect(getComputedStyle(button).borderRadius).toBe("13px");
});

it("uses the theme stylesheet default without a Theme provider", () => {
  render(<Button>Action</Button>);

  const styles = getComputedStyle(
    screen.getByRole("button", { name: "Action" }),
  );
  expect(styles.borderRadius).toBe("6px");
  expect(styles.gap).toBe("8px");
  expect(styles.paddingLeft).toBe("16px");
  expect(styles.paddingTop).toBe("0px");
});

it("preserves size-specific padding when the Theme paddingX token is unset", () => {
  render(
    <Theme scope="local">
      <Button size="xs">Action</Button>
      <span
        data-testid="size-padding"
        style={{ paddingLeft: "var(--puzzle-space-1, 0.5rem)" }}
      />
    </Theme>,
  );

  expect(
    getComputedStyle(screen.getByRole("button", { name: "Action" }))
      .paddingLeft,
  ).toBe(getComputedStyle(screen.getByTestId("size-padding")).paddingLeft);
});

it("allows Theme tokens to override the button border radius", () => {
  render(
    <Theme scope="local" tokens={{ button: { borderRadius: "13px" } }}>
      <Button>Action</Button>
    </Theme>,
  );

  expect(
    getComputedStyle(screen.getByRole("button", { name: "Action" }))
      .borderRadius,
  ).toBe("13px");
});

it("applies Theme gap and padding tokens to the Button", () => {
  render(
    <Theme
      scope="local"
      tokens={{
        button: { gap: "12px", paddingX: "16px", paddingY: "4px" },
      }}
    >
      <Button>Action</Button>
    </Theme>,
  );

  const styles = getComputedStyle(
    screen.getByRole("button", { name: "Action" }),
  );
  expect(styles.gap).toBe("12px");
  expect(styles.paddingLeft).toBe("16px");
  expect(styles.paddingRight).toBe("16px");
  expect(styles.paddingTop).toBe("4px");
  expect(styles.paddingBottom).toBe("4px");
});

it("removes Link underlining from href Buttons but keeps the link variant underlined", () => {
  render(
    <>
      <Button href="/about">About</Button>
      <Button href="/more" variant="link">
        More
      </Button>
    </>,
  );

  expect(
    getComputedStyle(screen.getByRole("link", { name: "About" }))
      .textDecorationLine,
  ).toBe("none");
  expect(
    getComputedStyle(screen.getByRole("link", { name: "More" }))
      .textDecorationLine,
  ).toBe("underline");
});

it("allows utility classes to override component styles", () => {
  const utilityStyles = document.createElement("style");
  utilityStyles.textContent =
    "@layer components { .rounded-full { border-radius: 9999px; } }";
  document.head.prepend(utilityStyles);

  try {
    render(<Button className="rounded-full">Action</Button>);
    expect(
      getComputedStyle(screen.getByRole("button", { name: "Action" }))
        .borderRadius,
    ).toBe("9999px");
  } finally {
    utilityStyles.remove();
  }
});

it.each(["light", "dark"] as const)("uses the outline colors, radius fallback, and translucent background in %s mode", async (theme) => {
  render(
    <Theme theme={theme} scope="local">
      <Button variant="outline" style={{ transition: "none" }}>
        Outline
      </Button>
      <span
        data-testid="outline-text-token"
        style={{ color: "var(--puzzle-color-text)" }}
      />
      <span
        data-testid="outline-border-token"
        style={{ color: "var(--puzzle-color-border)" }}
      />
      <span
        data-testid="outline-surface-token"
        style={{ backgroundColor: "var(--puzzle-color-surface-sunken)" }}
      />
    </Theme>,
  );
  const button = screen.getByRole("button", { name: "Outline" });
  button.style.setProperty("--puzzle-radius-lg", "initial");
  button.style.setProperty("--puzzle-color-background", "rgb(255 0 0)");

  const rootFontSize = Number.parseFloat(
    getComputedStyle(document.documentElement).fontSize,
  );
  const initialStyles = getComputedStyle(button);

  expect(initialStyles.color).toBe(
    getComputedStyle(screen.getByTestId("outline-text-token")).color,
  );
  expect(initialStyles.borderTopColor).toBe(
    getComputedStyle(screen.getByTestId("outline-border-token")).color,
  );
  expect(initialStyles.backdropFilter).toBe(
    `blur(${rootFontSize * 0.75}px)`,
  );
  expect(initialStyles.backgroundColor).toContain("0.05");

  await userEvent.hover(button);

  const hoverStyles = getComputedStyle(button);
  expect(hoverStyles.color).toBe(
    getComputedStyle(screen.getByTestId("outline-text-token")).color,
  );
  expect(hoverStyles.backgroundColor).toBe(
    getComputedStyle(screen.getByTestId("outline-surface-token")).backgroundColor,
  );
});

for (const theme of ["light", "dark"] as const) {
  for (const variant of ["primary", "secondary"] as const) {
    it(`changes only the ${variant} background on hover in ${theme} mode`, async () => {
      render(
        <Theme theme={theme} scope="local">
          <Button variant={variant} style={{ transition: "none" }}>Action</Button>
        </Theme>,
      );

      const button = screen.getByRole("button", { name: "Action" });
      const background = getComputedStyle(button).backgroundColor;
      const foreground = getComputedStyle(button).color;

      await userEvent.hover(button);

      expect(getComputedStyle(button).backgroundColor).not.toBe(background);
      expect(getComputedStyle(button).color).toBe(foreground);
      expect(getComputedStyle(button).filter).toBe("none");
    });

    for (const state of ["disabled", "loading", "disabled-link"] as const) {
      it(`keeps the ${state} ${variant} background unchanged in ${theme} mode`, async () => {
        render(
          <Theme theme={theme} scope="local">
            <Button
              variant={variant}
              disabled={state !== "loading"}
              loading={state === "loading"}
              href={state === "disabled-link" ? "/example" : undefined}
              style={{ transition: "none" }}
            >
              Action
            </Button>
          </Theme>,
        );

        const button = screen.getByRole(
          state === "disabled-link" ? "link" : "button",
          { name: "Action" },
        );
        const background = getComputedStyle(button).backgroundColor;

        await userEvent.hover(button);

        expect(getComputedStyle(button).backgroundColor).toBe(background);
        expect(getComputedStyle(button).filter).toBe("none");
      });
    }
  }
}
