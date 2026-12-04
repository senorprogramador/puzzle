import { describe, expect, it } from "vitest";

import * as CmsComponents from "../../components/cms";
import * as MediaComponents from "../../components/media";
import {
  mediaCmsPieceDefinitions,
  mediaCmsPieceSchemas,
} from "../components/media-cms.schema";

const minimalAsset = {
  id: "asset-1",
  folderId: null,
  originalName: "photo.jpg",
  displayName: "Photo",
  kind: "image",
  mimeType: "image/jpeg",
  size: 1024,
  status: "ready",
  tags: [],
  hotspots: [],
  focalPoint: null,
  variants: [],
};

const minimalCollection = {
  kind: "collection",
  fields: {
    title: { type: "text", required: true },
    body: { type: "richText", localized: true },
  },
};

const configProps = {
  "media-library": { assets: [] },
  "asset-picker-dialog": {
    open: false,
    libraryProps: { assets: [] },
  },
  "asset-details-panel": { asset: minimalAsset },
  "media-field": {
    label: "Image",
    libraryProps: { assets: [] },
  },
  "audit-log-viewer": { events: [] },
  "block-editor": { label: "Content blocks", definitions: [], value: [] },
  "cms-shell": {
    children: "Page content",
    title: "Content",
    navigation: [{ id: "entries", label: "Entries", href: "/entries" }],
  },
  "content-list": { items: [] },
  "content-editor": { contentType: minimalCollection, value: {} },
  "editorial-calendar": { items: [], timeZone: "UTC" },
  "localization-editor": { contentType: minimalCollection, values: {} },
  "publish-scheduler": {},
  "relationship-field": {
    label: "Related article",
    relation: { type: "relationship", target: "articles" },
    options: [],
    value: null,
  },
  "revision-history": { revisions: [] },
  "webhook-management": {
    subscriptions: [],
    eventTypes: [],
    deliveries: [],
  },
} as const;

const mediaComponentExportIds = {
  AssetDetailsPanel: "asset-details-panel",
  AssetPickerDialog: "asset-picker-dialog",
  MediaField: "media-field",
  MediaLibrary: "media-library",
} as const;

const cmsComponentExportIds = {
  AuditLogViewer: "audit-log-viewer",
  BlockEditor: "block-editor",
  CmsShell: "cms-shell",
  ContentEditor: "content-editor",
  ContentList: "content-list",
  EditorialCalendar: "editorial-calendar",
  LocalizationEditor: "localization-editor",
  PublishScheduler: "publish-scheduler",
  RelationshipField: "relationship-field",
  RevisionHistory: "revision-history",
  WebhookManagement: "webhook-management",
} as const;

describe("media and CMS Piece schemas", () => {
  it("covers every canonical component export with its unique schema type ID", () => {
    expect(Object.keys(MediaComponents).sort()).toEqual(
      Object.keys(mediaComponentExportIds).sort(),
    );
    expect(Object.keys(CmsComponents).sort()).toEqual(
      Object.keys(cmsComponentExportIds).sort(),
    );
    expect(
      Object.values({
        ...mediaComponentExportIds,
        ...cmsComponentExportIds,
      }).sort(),
    ).toEqual(Object.keys(mediaCmsPieceDefinitions).sort());
    expect(mediaCmsPieceSchemas).toHaveLength(
      Object.keys(mediaCmsPieceDefinitions).length,
    );
  });

  it("round-trips a valid minimal config for every schema in the family tuple", () => {
    const definitions = Object.values(mediaCmsPieceDefinitions);

    mediaCmsPieceSchemas.forEach((schema, index) => {
      const definition = definitions[index]!;
      const config = {
        type: definition.type,
        template: [definition.template[0]],
        props: configProps[definition.type],
      };
      const serializedConfig = JSON.parse(JSON.stringify(config));
      const parsed = schema.parse(serializedConfig);

      expect(parsed).toEqual(serializedConfig);
      expect(parsed.type).toBe(definition.type);
      expect(parsed.template).toEqual([definition.template[0]]);
    });
  });

  it("rejects runtime callbacks and unsafe nested media values", () => {
    expect(() =>
      mediaCmsPieceDefinitions["media-library"].schema.parse({
        type: "media-library",
        template: ["dashboard"],
        props: { assets: [], onSelectionChange: () => undefined },
      }),
    ).toThrow();

    expect(() =>
      mediaCmsPieceDefinitions["media-library"].schema.parse({
        type: "media-library",
        template: ["dashboard"],
        props: {
          assets: [{ ...minimalAsset, storageKey: "private/object/key" }],
        },
      }),
    ).toThrow();
  });

  it("accepts caller-authorized video URLs in media-library projections", () => {
    const videoAsset = {
      ...minimalAsset,
      id: "video-1",
      originalName: "hero.mp4",
      displayName: "Hero video",
      kind: "video",
      mimeType: "video/mp4",
      videoUrl: "https://media.example.test/temporary-read-target",
    };

    expect(
      mediaCmsPieceDefinitions["media-library"].schema.parse({
        type: "media-library",
        template: ["dashboard"],
        props: { assets: [videoAsset] },
      }),
    ).toMatchObject({
      props: { assets: [videoAsset] },
    });
  });

  it("rejects runtime callbacks and unsupported CMS nested values", () => {
    expect(() =>
      mediaCmsPieceDefinitions["content-editor"].schema.parse({
        type: "content-editor",
        template: ["content"],
        props: {
          contentType: {
            kind: "collection",
            fields: { title: { type: "text", validate: () => true } },
          },
          value: {},
        },
      }),
    ).toThrow();

    expect(() =>
      mediaCmsPieceDefinitions["editorial-calendar"].schema.parse({
        type: "editorial-calendar",
        template: ["content"],
        props: {
          items: [],
          timeZone: "UTC",
          initialMonth: new Date("2026-01-01T00:00:00.000Z"),
        },
      }),
    ).toThrow();
  });
});
