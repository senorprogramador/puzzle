import { describe, expect, it } from "vitest";

import {
  contentPieceDefinitions,
  contentPieceSchemas,
} from "../components/content.schema";

const minimalProps: Record<
  keyof typeof contentPieceDefinitions,
  Record<string, unknown>
> = {
  "blog-section": {
    items: [
      {
        id: "launch",
        title: "A new beginning",
        image: { alt: "The team" },
        author: { name: "Alex" },
        readingTime: 4,
      },
    ],
  },
  "changelog-section": {
    items: [
      {
        id: "release-1",
        version: "1.0.0",
        categories: [{ name: "Added", changes: ["A new feature"] }],
      },
    ],
  },
  "content-section": {
    columns: [
      "First column",
      [{ type: "paragraph", children: [{ type: "text", text: "Second" }] }],
    ],
    media: { type: "video", video: { src: "/intro.mp4" } },
  },
  "event-section": {
    events: [
      {
        id: "conference",
        title: "Annual conference",
        startDate: "2025-06-01T10:00:00Z",
        image: { src: "/event.jpg", alt: "Conference stage" },
      },
    ],
    referenceDate: "2025-05-01",
  },
  "gallery-section": {
    items: [
      {
        id: "studio",
        image: { src: "/studio.jpg", alt: "Studio interior", loading: "lazy" },
        caption: "The new studio",
      },
    ],
  },
  "local-guide-section": {
    places: [
      {
        id: "museum",
        title: "City museum",
        kind: "Culture",
        distance: "500 m",
        thumbnail: { src: "/museum.jpg", alt: "Museum entrance" },
      },
    ],
  },
  "resource-section": {
    items: [
      {
        id: "guide",
        title: "Getting started",
        download: false,
        thumbnail: { src: "/guide.jpg", alt: "Guide cover" },
      },
    ],
  },
  "timeline-section": {
    items: [
      {
        id: "founded",
        title: "Founded",
        date: "2018",
        action: { label: "Our story", href: "/about" },
      },
    ],
  },
  "video-section": {
    videos: [
      {
        id: "intro",
        title: "Product introduction",
        sources: [{ src: "/intro.mp4", type: "video/mp4" }],
        captions: [
          {
            src: "/intro-en.vtt",
            srclang: "en",
            label: "English",
            default: true,
          },
        ],
      },
    ],
    aspectRatio: "16 / 9",
  },
};

describe("content Piece schemas", () => {
  it("round-trips and validates a minimal config for every family schema", () => {
    const definitions = Object.values(contentPieceDefinitions);

    expect(contentPieceSchemas).toHaveLength(definitions.length);
    expect(contentPieceSchemas).toEqual(definitions.map(({ schema }) => schema));

    contentPieceSchemas.forEach((schema, index) => {
      const definition = definitions[index]!;
      const config = {
        type: definition.type,
        template: [definition.template[0]],
        props: minimalProps[definition.type],
      };
      const roundTripped = JSON.parse(JSON.stringify(config));
      const parsed = schema.parse(roundTripped);

      expect(parsed).toHaveProperty("type", definition.type);
      expect(parsed).toHaveProperty("template", config.template);
      expect(parsed).toEqual(config);
    });
  });

  it("rejects runtime callbacks and unsupported nested content", () => {
    expect(() =>
      contentPieceDefinitions["content-section"].schema.parse({
        type: "content-section",
        template: ["content"],
        props: { title: () => "Not serializable" },
      }),
    ).toThrow();

    expect(() =>
      contentPieceDefinitions["content-section"].schema.parse({
        type: "content-section",
        template: ["content"],
        props: {
          children: [{ type: "component", name: "Button" }],
        },
      }),
    ).toThrow();
  });
});
