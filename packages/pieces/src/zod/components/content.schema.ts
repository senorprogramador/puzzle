import * as z from "zod/v4";

import { definePiece } from "../types";
import {
  SerializableActionSchema,
  SerializableImageSchema,
  SerializableMediaSchema,
  SerializableStyleSchema,
  SerializableTextContentSchema,
} from "../shared";
import type { Template } from "../templates";

const contentSlotSchema = z
  .union([
    SerializableTextContentSchema,
    z.number(),
    z.boolean(),
  ])
  .nullable();

const actionSlotSchema = z
  .union([
    SerializableActionSchema,
    z.array(SerializableActionSchema),
    contentSlotSchema,
  ])
  .nullable();

const editorialImageSchema = z.strictObject({
  src: z.string().optional(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
  loading: z.enum(["eager", "lazy"]).optional(),
  caption: contentSlotSchema.optional(),
});

const editorialAuthorSchema = z.strictObject({
  name: z.string(),
  href: z.string().optional(),
  image: editorialImageSchema.optional(),
});

const blogArticleSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  excerpt: z.string().optional(),
  image: editorialImageSchema.optional(),
  author: editorialAuthorSchema.optional(),
  date: z.string().optional(),
  category: z.string().optional(),
  readingTime: z.union([z.string(), z.number()]).optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
});

const changelogCategorySchema = z.strictObject({
  name: z.string(),
  changes: z.array(contentSlotSchema).optional(),
});

const changelogReleaseSchema = z.strictObject({
  id: z.string(),
  version: z.string(),
  date: z.string().optional(),
  type: z.string().optional(),
  description: contentSlotSchema.optional(),
  categories: z.array(changelogCategorySchema).optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
  group: z.string().optional(),
});

const eventItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  dateLabel: contentSlotSchema.optional(),
  endLabel: contentSlotSchema.optional(),
  description: contentSlotSchema.optional(),
  location: contentSlotSchema.optional(),
  category: z.string().optional(),
  price: contentSlotSchema.optional(),
  href: z.string().optional(),
  image: SerializableImageSchema.nullable().optional(),
  featured: z.boolean().optional(),
});

const galleryItemSchema = z.strictObject({
  id: z.string(),
  image: editorialImageSchema,
  caption: contentSlotSchema.optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
});

const resourceItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  description: contentSlotSchema.optional(),
  metadata: contentSlotSchema.optional(),
  category: z.string().optional(),
  type: z.string().optional(),
  href: z.string().optional(),
  download: z.union([z.boolean(), z.string()]).optional(),
  featured: z.boolean().optional(),
  thumbnail: SerializableImageSchema.nullable().optional(),
  updatedAt: z.string().optional(),
});

const localGuideItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  description: contentSlotSchema.optional(),
  category: z.string().optional(),
  featured: z.boolean().optional(),
  thumbnail: SerializableImageSchema.nullable().optional(),
  href: z.string().optional(),
  kind: z.string().optional(),
  distance: contentSlotSchema.optional(),
  travelTime: contentSlotSchema.optional(),
});

const timelineEventSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  date: z.string().optional(),
  description: contentSlotSchema.optional(),
  image: editorialImageSchema.optional(),
  icon: contentSlotSchema.optional(),
  action: actionSlotSchema.optional(),
});

const videoSourceSchema = z.strictObject({
  src: z.string(),
  type: z.string().optional(),
});

const videoCaptionSchema = z.strictObject({
  src: z.string(),
  srclang: z.string(),
  label: z.string(),
  default: z.boolean().optional(),
});

const videoItemSchema = z.strictObject({
  id: z.string(),
  title: contentSlotSchema,
  accessibleLabel: z.string().optional(),
  sources: z.array(videoSourceSchema),
  poster: z.string().optional(),
  thumbnail: z.string().optional(),
  duration: z.string().optional(),
  description: contentSlotSchema.optional(),
  quote: contentSlotSchema.optional(),
  actor: contentSlotSchema.optional(),
  captions: z.array(videoCaptionSchema).optional(),
});

const blogSectionVariantSchema = z.enum([
  "grid",
  "featured",
  "list",
  "masonry",
  "carousel",
  "editorial",
  "magazine",
  "split",
  "compact",
  "categories",
  "latest",
  "horizontal",
  "cards",
]);

const resourceSectionVariantSchema = z.enum([
  "grid",
  "featured",
  "downloads",
  "categories",
  "list",
  "cards",
  "library",
  "split",
  "filterable",
  "webinars",
]);

const sectionProps = {
  actions: z
    .union([SerializableActionSchema, z.array(SerializableActionSchema)])
    .nullable()
    .optional(),
  alignment: z.enum(["left", "center", "right"]).optional(),
  "aria-label": z.string().optional(),
  "aria-labelledby": z.string().optional(),
  children: contentSlotSchema.optional(),
  className: z.string().optional(),
  description: contentSlotSchema.optional(),
  eyebrow: contentSlotSchema.optional(),
  fullWidth: z.boolean().optional(),
  id: z.string().optional(),
  noPadding: z.boolean().optional(),
  role: z.string().optional(),
  style: SerializableStyleSchema.optional(),
  tabIndex: z.number().optional(),
  theme: z.enum(["default", "light", "dark", "primary", "secondary", "accent"]).optional(),
  title: contentSlotSchema.optional(),
} satisfies z.ZodRawShape;

const contentTemplate = [
  "content",
  "campaign",
  "general",
] as const satisfies readonly [Template, ...Template[]];

export const BlogSectionDefinition = definePiece({
  type: "blog-section",
  template: ["blog", "content"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: blogSectionVariantSchema.optional(),
    items: z.array(blogArticleSchema),
    featuredArticle: blogArticleSchema.optional(),
  }),
});
export const BlogSectionSchema = BlogSectionDefinition.schema;
export type BlogSectionConfig = z.infer<typeof BlogSectionSchema>;

export const ChangelogSectionDefinition = definePiece({
  type: "changelog-section",
  template: ["saas", "content"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "timeline",
        "list",
        "cards",
        "grouped",
        "versioned",
        "featured",
        "compact",
        "release-notes",
        "categories",
        "split",
        "vertical",
        "horizontal",
      ])
      .optional(),
    items: z.array(changelogReleaseSchema),
    featuredRelease: changelogReleaseSchema.optional(),
  }),
});
export const ChangelogSectionSchema = ChangelogSectionDefinition.schema;
export type ChangelogSectionConfig = z.infer<typeof ChangelogSectionSchema>;

export const ContentSectionDefinition = definePiece({
  type: "content-section",
  template: contentTemplate,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "single-column",
        "two-column",
        "three-column",
        "split",
        "image-left",
        "image-right",
        "media",
        "editorial",
        "quote",
        "narrow",
        "wide",
        "full-width",
      ])
      .optional(),
    image: editorialImageSchema.optional(),
    media: SerializableMediaSchema.nullable().optional(),
    columns: z.array(contentSlotSchema).optional(),
    sidebar: contentSlotSchema.optional(),
    attribution: z.string().optional(),
  }),
});
export const ContentSectionSchema = ContentSectionDefinition.schema;
export type ContentSectionConfig = z.infer<typeof ContentSectionSchema>;

export const EventSectionDefinition = definePiece({
  type: "event-section",
  template: ["event", "content"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "list",
        "featured",
        "calendar",
        "timeline",
        "upcoming",
        "past",
        "cards",
        "split",
        "carousel",
      ])
      .optional(),
    events: z.array(eventItemSchema),
    featuredEventId: z.string().optional(),
    filterable: z.boolean().optional(),
    referenceDate: z.string().optional(),
    emptyState: contentSlotSchema.optional(),
  }),
});
export const EventSectionSchema = EventSectionDefinition.schema;
export type EventSectionConfig = z.infer<typeof EventSectionSchema>;

export const GallerySectionDefinition = definePiece({
  type: "gallery-section",
  template: ["portfolio", "content"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "masonry",
        "justified",
        "bento",
        "featured",
        "carousel",
        "collage",
        "editorial",
        "fullscreen",
        "thumbnails",
        "horizontal",
        "vertical",
        "asymmetric",
        "mixed",
        "portfolio",
      ])
      .optional(),
    items: z.array(galleryItemSchema),
    lightbox: z.boolean().optional(),
  }),
});
export const GallerySectionSchema = GallerySectionDefinition.schema;
export type GallerySectionConfig = z.infer<typeof GallerySectionSchema>;

export const LocalGuideSectionDefinition = definePiece({
  type: "local-guide-section",
  template: ["accommodation", "content", "campaign"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: resourceSectionVariantSchema.optional(),
    filterable: z.boolean().optional(),
    emptyState: contentSlotSchema.optional(),
    places: z.array(localGuideItemSchema),
    featuredPlaceId: z.string().optional(),
    mapSlot: contentSlotSchema.optional(),
    mapLabel: z.string().optional(),
    distanceLabel: contentSlotSchema.optional(),
    travelTimeLabel: contentSlotSchema.optional(),
  }),
});
export const LocalGuideSectionSchema = LocalGuideSectionDefinition.schema;
export type LocalGuideSectionConfig = z.infer<typeof LocalGuideSectionSchema>;

export const ResourceSectionDefinition = definePiece({
  type: "resource-section",
  template: ["content", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: resourceSectionVariantSchema.optional(),
    items: z.array(resourceItemSchema),
    featuredResourceId: z.string().optional(),
    searchable: z.boolean().optional(),
    filterable: z.boolean().optional(),
    emptyState: contentSlotSchema.optional(),
  }),
});
export const ResourceSectionSchema = ResourceSectionDefinition.schema;
export type ResourceSectionConfig = z.infer<typeof ResourceSectionSchema>;

export const TimelineSectionDefinition = definePiece({
  type: "timeline-section",
  template: ["content", "business"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "vertical",
        "horizontal",
        "alternating",
        "centered",
        "cards",
        "milestones",
        "history",
        "editorial",
        "compact",
        "numbered",
        "connected",
        "split",
      ])
      .optional(),
    items: z.array(timelineEventSchema),
  }),
});
export const TimelineSectionSchema = TimelineSectionDefinition.schema;
export type TimelineSectionConfig = z.infer<typeof TimelineSectionSchema>;

export const VideoSectionDefinition = definePiece({
  type: "video-section",
  template: ["campaign", "content"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "featured",
        "split",
        "background",
        "carousel",
        "grid",
        "playlist",
        "cinematic",
        "browser",
        "phone",
        "testimonials",
        "tutorial",
        "lightbox",
      ])
      .optional(),
    videos: z.array(videoItemSchema),
    featuredVideoId: z.string().optional(),
    selectedVideoId: z.string().optional(),
    controls: z.boolean().optional(),
    autoplay: z.boolean().optional(),
    muted: z.boolean().optional(),
    loop: z.boolean().optional(),
    preload: z.enum(["none", "metadata"]).optional(),
    aspectRatio: z.enum(["16 / 9", "4 / 3", "1 / 1", "9 / 16"]).optional(),
  }),
});
export const VideoSectionSchema = VideoSectionDefinition.schema;
export type VideoSectionConfig = z.infer<typeof VideoSectionSchema>;

export const contentPieceDefinitions = {
  "blog-section": BlogSectionDefinition,
  "changelog-section": ChangelogSectionDefinition,
  "content-section": ContentSectionDefinition,
  "event-section": EventSectionDefinition,
  "gallery-section": GallerySectionDefinition,
  "local-guide-section": LocalGuideSectionDefinition,
  "resource-section": ResourceSectionDefinition,
  "timeline-section": TimelineSectionDefinition,
  "video-section": VideoSectionDefinition,
} as const;

export const contentPieceSchemas = [
  BlogSectionSchema,
  ChangelogSectionSchema,
  ContentSectionSchema,
  EventSectionSchema,
  GallerySectionSchema,
  LocalGuideSectionSchema,
  ResourceSectionSchema,
  TimelineSectionSchema,
  VideoSectionSchema,
] as const;
