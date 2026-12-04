import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent as browserUserEvent } from "vitest/browser";

import { Hero } from "../hero";
import {
  AccommodationHero,
  AgencyHero,
  CenteredHero,
  SplitHero,
  VideoHero,
} from "./index";

afterEach(() => {
  cleanup();
});

const getColorAlpha = (color: string) => {
  const match = color.match(/(?:\/\s*|,\s*)([\d.]+)\s*\)$/);
  if (!match) throw new Error(`Could not read computed color alpha: ${color}`);
  return Number(match[1]);
};

describe("Hero browser behavior", () => {
  it("renders the hero heading and description", async () => {
    render(
      <Hero
        title="Discover something new"
        description="A responsive hero component."
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: "Discover something new",
      }),
    ).toBeVisible();

    expect(screen.getByText("A responsive hero component.")).toBeVisible();
  });

  it("renders accessible media", async () => {
    render(
      <Hero
        title="Explore the world"
        media={<img src="/test-image.jpg" alt="Example landscape" />}
      />,
    );

    expect(
      screen.getByRole("img", {
        name: "Example landscape",
      }),
    ).toBeVisible();
  });

  it("renders the primary CTA and handles interaction", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Hero
        title="Get started"
        actions={
          <button type="button" onClick={onClick}>
            Start now
          </button>
        }
      />,
    );

    const button = screen.getByRole("button", {
      name: "Start now",
    });

    expect(button).toBeVisible();

    await user.click(button);

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports browser interaction with hero actions", async () => {
    const onClick = vi.fn();

    render(
      <Hero
        title="Explore"
        actions={
          <button type="button" onClick={onClick}>
            Explore now
          </button>
        }
      />,
    );

    await browserUserEvent.click(
      screen.getByRole("button", {
        name: "Explore now",
      }),
    );

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports keyboard interaction with CTA elements", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Hero
        title="Keyboard navigation"
        actions={
          <button type="button" onClick={onClick}>
            Continue
          </button>
        }
      />,
    );

    const button = screen.getByRole("button", {
      name: "Continue",
    });

    button.focus();

    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports custom content inside the hero", () => {
    render(
      <Hero title="Custom content">
        <div>
          <label htmlFor="hero-email">Email</label>
          <input id="hero-email" type="email" />
        </div>
      </Hero>,
    );

    expect(screen.getByLabelText("Email")).toBeVisible();
  });

  it("supports background images without exposing decorative images to assistive technology", () => {
    const { container } = render(
      <Hero backgroundImage="/hero.jpg" title="Background image" />,
    );

    const image = container.querySelector(".puzzle-hero__background-image");

    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("alt", "");
    expect(image?.parentElement).toHaveAttribute("aria-hidden", "true");
  });

  it("supports background videos", () => {
    const { container } = render(
      <Hero
        backgroundVideo={{
          src: "/hero.mp4",
          type: "video/mp4",
          poster: "/hero-poster.jpg",
        }}
        title="Video background"
      />,
    );

    const video = container.querySelector("video");

    expect(video).not.toBeNull();
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
  });

  it("renders the default gradient overlay above a background video", async () => {
    render(
      <VideoHero
        testId="video-overlay-hero"
        backgroundVideo={{ src: "/hero.mp4", type: "video/mp4" }}
      />,
    );

    const hero = screen.getByTestId("video-overlay-hero");
    hero.style.setProperty("--puzzle-overlay-backdrop", "rgb(0 0 0 / 0.35)");

    const video = hero.querySelector("video")!;
    const overlay = hero.querySelector(".puzzle-hero__overlay")!;
    const background = hero.querySelector("[data-hero-background]")!;

    expect(getComputedStyle(video).zIndex).toBe("0");
    expect(getComputedStyle(overlay).zIndex).toBe("1");
    expect(getComputedStyle(overlay).backgroundImage).not.toBe("none");

    for (const width of [390, 768, 1280]) {
      await page.viewport(width, 800);

      const backgroundRect = background.getBoundingClientRect();
      const overlayRect = overlay.getBoundingClientRect();

      expect(overlayRect.width).toBe(backgroundRect.width);
      expect(overlayRect.height).toBe(backgroundRect.height);
    }
  });

  it("renders medium overlay at the exact midpoint between subtle and strong", () => {
    render(
      <>
        <Hero
          testId="subtle-overlay"
          backgroundImage="/hero.jpg"
          overlay="subtle"
        />
        <Hero
          testId="medium-overlay"
          backgroundImage="/hero.jpg"
          overlay="medium"
        />
        <Hero
          testId="strong-overlay"
          backgroundImage="/hero.jpg"
          overlay="strong"
        />
      </>,
    );

    const getOverlayAlpha = (testId: string) => {
      const hero = screen.getByTestId(testId);
      hero.style.setProperty("--puzzle-overlay-backdrop", "rgb(0 0 0 / 0.35)");
      const overlay = hero.querySelector(".puzzle-hero__overlay")!;

      return getColorAlpha(getComputedStyle(overlay).backgroundColor);
    };

    const subtleAlpha = getOverlayAlpha("subtle-overlay");
    const mediumAlpha = getOverlayAlpha("medium-overlay");
    const strongAlpha = getOverlayAlpha("strong-overlay");

    expect(mediumAlpha).toBeCloseTo((subtleAlpha + strongAlpha) / 2, 5);
  });

  it("supports custom accessible labels", () => {
    render(<Hero ariaLabel="Main introduction" title="Welcome" />);

    expect(
      screen.getByRole("region", {
        name: "Main introduction",
      }),
    ).toBeVisible();
  });
});

describe("Hero responsive configuration", () => {
  it.each(["split", "asymmetric"] as const)(
    "stacks %s on mobile and uses columns on wider viewports",
    async (layout) => {
      render(
        <Hero
          testId="responsive-layout-hero"
          layout={layout}
          title="Responsive layout"
          media={<img src="/image.jpg" alt="Landscape" />}
        />,
      );

      const hero = screen.getByTestId("responsive-layout-hero");
      const inner = hero.querySelector("[data-hero-inner]")!;
      const media = hero.querySelector("[data-hero-media]")!;
      const content = hero.querySelector("[data-hero-content]")!;

      for (const [width, columns] of [
        [390, 1],
        [768, 1],
        [800, 2],
        [1024, 2],
        [1280, 2],
      ] as const) {
        await page.viewport(width, 800);

        expect(
          getComputedStyle(inner).gridTemplateColumns.split(" "),
        ).toHaveLength(columns);

        const mediaRect = media.getBoundingClientRect();
        const contentRect = content.getBoundingClientRect();

        expect(contentRect.width).toBeGreaterThan(0);
        if (columns === 1) {
          expect(contentRect.top).toBeGreaterThanOrEqual(mediaRect.bottom);
        } else {
          expect(contentRect.right).toBeLessThanOrEqual(mediaRect.left);
        }
      }
    },
  );

  it("exposes the desktop layout configuration", () => {
    render(
      <Hero
        testId="responsive-hero"
        layout="split"
        mediaPosition="right"
        title="Responsive"
        media={<img src="/image.jpg" alt="Landscape" />}
      />,
    );

    const hero = screen.getByTestId("responsive-hero");

    expect(hero).toHaveAttribute("data-layout", "split");
    expect(hero).toHaveAttribute("data-media-position", "right");
    expect(hero).toHaveAttribute("data-reverse-mobile", "true");
  });

  it("exposes the mobile reversal configuration", () => {
    render(
      <Hero
        testId="normal-order-hero"
        layout="split"
        reverseOnMobile={false}
        title="Normal order"
        media={<img src="/image.jpg" alt="Product" />}
      />,
    );

    expect(screen.getByTestId("normal-order-hero")).toHaveAttribute(
      "data-reverse-mobile",
      "false",
    );
  });

  it("renders the content and media layout hooks", () => {
    render(
      <Hero
        testId="layout-hero"
        title="Layout"
        media={<img src="/image.jpg" alt="Product" />}
      />,
    );

    const hero = screen.getByTestId("layout-hero");

    expect(hero.querySelector("[data-hero-inner]")).not.toBeNull();

    expect(hero.querySelector("[data-hero-content]")).not.toBeNull();

    expect(hero.querySelector("[data-hero-media]")).not.toBeNull();
  });

  it("supports background media without a separate media column", () => {
    render(
      <Hero
        testId="background-hero"
        mediaPosition="background"
        media={<img src="/image.jpg" alt="Background" />}
        title="Background"
      />,
    );

    const hero = screen.getByTestId("background-hero");

    expect(hero).toHaveAttribute("data-has-background", "true");

    expect(hero.querySelector("[data-hero-media]")).toBeNull();

    expect(hero.querySelector(".puzzle-hero__background-media")).not.toBeNull();
  });
});

describe("Hero presets in browser", () => {
  it("renders SplitHero", () => {
    render(<SplitHero testId="split-hero" title="Split layout" />);

    expect(screen.getByTestId("split-hero")).toHaveAttribute(
      "data-layout",
      "split",
    );
  });

  it("renders CenteredHero", () => {
    render(<CenteredHero testId="centered-hero" title="Centered layout" />);

    expect(screen.getByTestId("centered-hero")).toHaveAttribute(
      "data-layout",
      "centered",
    );
  });

  it("renders AgencyHero", () => {
    render(<AgencyHero testId="agency-hero" title="Agency" />);

    expect(screen.getByTestId("agency-hero")).toHaveAttribute(
      "data-theme",
      "dark",
    );
  });

  it("renders AccommodationHero", () => {
    render(
      <AccommodationHero
        testId="accommodation-hero"
        title="Stay in Andalusia"
      />,
    );

    expect(screen.getByTestId("accommodation-hero")).toHaveAttribute(
      "data-media-position",
      "background",
    );
  });
});
