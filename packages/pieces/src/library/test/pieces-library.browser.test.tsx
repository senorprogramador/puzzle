import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { page } from "vitest/browser";
import { describe, expect, it, vi } from "vitest";

import { PiecesLibrary } from "../../components/library";
import { piecePreviewRegistry } from "../registry/preview-registry";
import {
  getPieceDefinition,
  getPieceTemplates,
  getPieceTypes,
  TemplateSchema,
  type Template,
} from "../../zod";

const supportsTemplate = (type: string, template: Template) =>
  getPieceTemplates(type as string)?.includes(template) ?? false;

const getFirstSupportedTemplate = () => {
  const template = TemplateSchema.options.find((candidate) =>
    getPieceTypes().some((type) => supportsTemplate(type, candidate)),
  );

  if (template === undefined) {
    throw new Error("The Piece registry must include a supported template.");
  }

  return template;
};

const getFirstTypeForTemplate = (template: Template) => {
  const type = getPieceTypes().find((candidate) =>
    supportsTemplate(candidate, template),
  );

  if (type === undefined) {
    throw new Error(`The ${template} template must include a Piece.`);
  }

  return type;
};

describe("PiecesLibrary (browser)", () => {
  it("avoids horizontal overflow at narrow and desktop widths", async () => {
    const { container } = render(
      <PiecesLibrary initialTemplate={getFirstSupportedTemplate()} />,
    );
    const library = container.querySelector<HTMLElement>(
      ".puzzle-pieces-library",
    );

    expect(library).not.toBeNull();

    for (const width of [320, 1280]) {
      await page.viewport(width, 800);

      expect(library!.scrollWidth).toBeLessThanOrEqual(library!.clientWidth);
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
        document.documentElement.clientWidth,
      );
    }
  });

  it("scales previews uniformly to the tile width without stretching badges", async () => {
    const { container } = render(<PiecesLibrary />);
    const preview = container.querySelector<HTMLElement>(
      '[data-piece-type="project-status-badge"] [data-piece-preview]',
    );
    const canvas = preview?.querySelector<HTMLElement>(
      ".puzzle-pieces-library__preview-content",
    );
    const badge = preview?.querySelector<HTMLElement>(
      ".puzzle-project-status-badge",
    );

    expect(preview).not.toBeNull();
    expect(canvas).not.toBeNull();
    expect(badge).not.toBeNull();

    expect(canvas!.offsetWidth).toBe(640);
    expect(canvas!.offsetHeight).toBe(360);
    expect(badge!.offsetHeight).toBeLessThan(48);
    expect(badge!.offsetWidth).toBeLessThan(canvas!.offsetWidth / 2);

    for (const width of [320, 1280]) {
      await page.viewport(width, 800);

      const previewBounds = preview!.getBoundingClientRect();
      const canvasBounds = canvas!.getBoundingClientRect();
      const scaleX = canvasBounds.width / canvas!.offsetWidth;
      const scaleY = canvasBounds.height / canvas!.offsetHeight;

      expect(canvasBounds.width).toBeCloseTo(preview!.clientWidth, 0);
      expect(canvasBounds.height).toBeCloseTo(previewBounds.height, 0);
      expect(scaleX).toBeCloseTo(scaleY, 5);
      expect(scaleX).toBeLessThan(1);
    }
  });

  it("supports focused keyboard selection with Enter and Space", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const type = getFirstTypeForTemplate(template);
    const onChange = vi.fn();
    const { container } = render(
      <PiecesLibrary initialTemplate={template} onChange={onChange} />,
    );

    await user.type(
      screen.getByRole("searchbox", { name: "Search pieces" }),
      type,
    );
    const button = screen.getByRole("button", {
      name: `Select ${piecePreviewRegistry[type].name} (${type})`,
    });

    button.focus();
    expect(button).toHaveFocus();
    await user.keyboard("{Enter}");

    const selection = {
      type,
      template,
      definition: getPieceDefinition(type),
    };
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith(selection);
    expect(button).toHaveFocus();

    onChange.mockClear();
    await user.keyboard(" ");

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith(selection);
    expect(button).toHaveFocus();
    expect(
      container.querySelector(
        `[data-piece-type="${type}"] [aria-pressed="true"]`,
      ),
    ).toBe(button);
  });

  it("does not select a Piece when its inert preview surface is clicked", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const type = getFirstTypeForTemplate(template);
    const onChange = vi.fn();
    const { container } = render(
      <PiecesLibrary initialTemplate={template} onChange={onChange} />,
    );

    await user.type(
      screen.getByRole("searchbox", { name: "Search pieces" }),
      type,
    );
    const preview = container.querySelector<HTMLElement>(
      `[data-piece-type="${type}"] [data-piece-preview]`,
    );
    expect(preview).not.toBeNull();

    const bounds = preview!.getBoundingClientRect();
    const clickTarget = document.elementFromPoint(
      bounds.left + bounds.width / 2,
      bounds.top + bounds.height / 2,
    );
    expect(clickTarget).not.toBeNull();
    await user.click(clickTarget as HTMLElement);

    expect(onChange).not.toHaveBeenCalled();
  });

  it("loads the deterministic local image used by a preview", async () => {
    const { container } = render(<PiecesLibrary />);
    const image = container.querySelector<HTMLImageElement>(
      '[data-piece-preview] img[src^="data:image/"]',
    );
    expect(image).not.toBeNull();

    await waitFor(() => {
      expect(image!.naturalWidth).toBeGreaterThan(0);
    });
    expect(image!.getBoundingClientRect().width).toBeGreaterThan(0);
  });

  it("renders project avatars as local SVG images", async () => {
    const { container } = render(<PiecesLibrary />);
    const avatars = ["project-members", "project-card"].map((type) =>
      container.querySelector<HTMLImageElement>(
        `[data-piece-type="${type}"] img`,
      ),
    );

    expect(avatars.every((avatar) => avatar !== null)).toBe(true);
    expect(
      avatars.every((avatar) =>
        avatar!.getAttribute("src")?.startsWith("data:image/svg+xml"),
      ),
    ).toBe(true);

    await waitFor(() => {
      expect(avatars.every((avatar) => avatar!.naturalWidth > 0)).toBe(true);
    });
  });
});
