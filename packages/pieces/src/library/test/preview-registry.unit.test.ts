import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { getPieceTypes } from "../../zod";
import { piecePreviewRegistry } from "../registry/preview-registry";

describe("Piece preview registry", () => {
  it("covers every canonical Piece exactly once with a non-empty name", () => {
    const pieceTypes = getPieceTypes();
    const entries = Object.entries(piecePreviewRegistry);
    const keys = entries.map(([type]) => type);
    const previewTypes = entries.map(([, preview]) => preview.type);
    const canonicalTypes = new Set(pieceTypes);

    expect(pieceTypes).toHaveLength(131);
    expect(new Set(keys).size).toBe(keys.length);
    expect(new Set(previewTypes).size).toBe(previewTypes.length);
    expect(
      keys.every((type) =>
        canonicalTypes.has(type as (typeof pieceTypes)[number]),
      ),
    ).toBe(true);
    expect(keys.sort()).toEqual([...pieceTypes].sort());

    for (const [type, preview] of entries) {
      expect(preview.type).toBe(type);
      expect(preview.name.trim()).not.toBe("");
    }
  });

  it("renders every preview to static markup", () => {
    const renderedTypes: string[] = [];

    for (const [type, preview] of Object.entries(piecePreviewRegistry)) {
      const markup = renderToStaticMarkup(preview.renderPreview());

      expect(markup, `${type} should render static markup`).toEqual(
        expect.any(String),
      );
      renderedTypes.push(type);
    }

    expect(renderedTypes).toHaveLength(131);
    expect(new Set(renderedTypes).size).toBe(131);
  });
});
