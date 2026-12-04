import * as z from "zod/v4";
import type {
  CmsCollectionPresentation as PublicCmsCollectionPresentation,
  CmsContentRevision,
  CmsEntryStatus,
  FieldDescriptor as CmsFieldDescriptor,
  CmsFields,
  CmsPresentationBlock,
  CmsPresentationField,
  CmsValue,
  CmsWebhookEventType,
} from "@puzzle-ui/cms";

import { SerializableTextContentSchema } from "../shared";
import { definePiece } from "../types";
import type { Template } from "../templates";

type CmsBlockDefinition = NonNullable<
  Extract<CmsFieldDescriptor, { readonly type: "blocks" }>["blocks"]
>[number];

const mediaAssetKindSchema = z.enum([
  "image",
  "video",
  "audio",
  "document",
  "other",
]);
const mediaAssetStatusSchema = z.enum([
  "pending-upload",
  "uploaded",
  "processing",
  "ready",
  "failed",
  "deleted",
]);
const mediaLibraryCropSchema = z.strictObject({
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
});
const mediaLibraryFocalPointSchema = z.strictObject({
  x: z.number(),
  y: z.number(),
});
const mediaLibraryHotspotSchema = z.strictObject({
  ...mediaLibraryCropSchema.shape,
  id: z.string(),
  label: z.string().optional(),
  data: z
    .record(
      z.string(),
      z.union([z.string(), z.number(), z.boolean(), z.null()]),
    )
    .optional(),
});
const mediaLibraryVariantSchema = z.strictObject({
  id: z.string(),
  assetId: z.string(),
  name: z.string(),
  kind: z.enum(["image", "video", "poster", "manifest", "thumbnail"]),
  status: z.enum(["pending", "ready", "failed"]),
  mimeType: z.string().optional(),
  size: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  duration: z.number().optional(),
  bitrate: z.number().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  previewUrl: z.string().nullable().optional(),
});
const mediaLibraryUsageSchema = z.strictObject({
  resourceType: z.string(),
  resourceId: z.string(),
  fieldKey: z.string(),
  updatedAt: z.string().optional(),
});
const mediaLibraryAssetSchema = z.strictObject({
  id: z.string(),
  folderId: z.string().nullable(),
  originalName: z.string(),
  displayName: z.string(),
  kind: mediaAssetKindSchema,
  mimeType: z.string(),
  size: z.number(),
  status: mediaAssetStatusSchema,
  previewUrl: z.string().nullable().optional(),
  videoUrl: z.string().nullable().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  duration: z.number().optional(),
  orientation: z.number().optional(),
  altText: z.string().nullable().optional(),
  caption: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  tags: z.array(z.string()),
  crop: mediaLibraryCropSchema.nullable().optional(),
  hotspots: z.array(mediaLibraryHotspotSchema),
  focalPoint: mediaLibraryFocalPointSchema.nullable(),
  variants: z.array(mediaLibraryVariantSchema),
  usages: z.array(mediaLibraryUsageSchema).optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});
const mediaLibraryFolderSchema = z.strictObject({
  id: z.string(),
  parentId: z.string().nullable(),
  name: z.string(),
});
const mediaLibraryQuerySchema = z.strictObject({
  folderId: z.string().nullable(),
  search: z.string(),
  kind: z.union([mediaAssetKindSchema, z.literal("all")]),
  status: z.union([mediaAssetStatusSchema, z.literal("all")]),
  tag: z.string().nullable(),
  sortBy: z.enum(["name", "kind", "status", "size", "updatedAt"]),
  sortDirection: z.enum(["asc", "desc"]),
  page: z.number(),
  pageSize: z.number(),
  view: z.enum(["grid", "list"]),
});
const mediaLibraryDefaultQuerySchema = z.strictObject({
  folderId: z.string().nullable().optional(),
  search: z.string().optional(),
  kind: z.union([mediaAssetKindSchema, z.literal("all")]).optional(),
  status: z.union([mediaAssetStatusSchema, z.literal("all")]).optional(),
  tag: z.string().nullable().optional(),
  sortBy: z.enum(["name", "kind", "status", "size", "updatedAt"]).optional(),
  sortDirection: z.enum(["asc", "desc"]).optional(),
  page: z.number().optional(),
  pageSize: z.number().optional(),
  view: z.enum(["grid", "list"]).optional(),
});

const mediaLibraryPickerPropsSchema = z.strictObject({
  assets: z.array(mediaLibraryAssetSchema),
  folders: z.array(mediaLibraryFolderSchema).optional(),
  query: mediaLibraryQuerySchema.optional(),
  defaultQuery: mediaLibraryDefaultQuerySchema.optional(),
  loading: z.boolean().optional(),
  loadingNextPage: z.boolean().optional(),
  error: SerializableTextContentSchema.optional(),
  permissionDenied: z.boolean().optional(),
  canUpload: z.boolean().optional(),
  showDetailsPanel: z.boolean().optional(),
  id: z.string().optional(),
  className: z.string().optional(),
});

const mediaLibraryPropsSchema = z.strictObject({
  assets: z.array(mediaLibraryAssetSchema),
  folders: z.array(mediaLibraryFolderSchema).optional(),
  selectionMode: z.enum(["none", "single", "multiple"]).optional(),
  selectedAssetIds: z.array(z.string()).optional(),
  defaultSelectedAssetIds: z.array(z.string()).optional(),
  query: mediaLibraryQuerySchema.optional(),
  defaultQuery: mediaLibraryDefaultQuerySchema.optional(),
  loading: z.boolean().optional(),
  loadingNextPage: z.boolean().optional(),
  error: SerializableTextContentSchema.optional(),
  permissionDenied: z.boolean().optional(),
  canUpload: z.boolean().optional(),
  showDetailsPanel: z.boolean().optional(),
  id: z.string().optional(),
  className: z.string().optional(),
});

export const MediaLibraryDefinition = definePiece({
  type: "media-library",
  template: ["dashboard", "content", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: mediaLibraryPropsSchema,
});
export const MediaLibrarySchema = MediaLibraryDefinition.schema;
export type MediaLibraryConfig = z.infer<typeof MediaLibraryDefinition.props>;

export const AssetPickerDialogDefinition = definePiece({
  type: "asset-picker-dialog",
  template: ["dashboard", "content", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    open: z.boolean(),
    libraryProps: mediaLibraryPickerPropsSchema,
    allowedKinds: z.array(mediaAssetKindSchema).optional(),
    initialFolderId: z.string().nullable().optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    confirmLabel: z.string().optional(),
    cancelLabel: z.string().optional(),
    multiple: z.boolean().optional(),
    value: z.union([z.string().nullable(), z.array(z.string())]).optional(),
  }),
});
export const AssetPickerDialogSchema = AssetPickerDialogDefinition.schema;
export type AssetPickerDialogConfig = z.infer<
  typeof AssetPickerDialogDefinition.props
>;

export const AssetDetailsPanelDefinition = definePiece({
  type: "asset-details-panel",
  template: ["dashboard", "content"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    asset: mediaLibraryAssetSchema,
    folders: z.array(mediaLibraryFolderSchema).optional(),
    readOnly: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const AssetDetailsPanelSchema = AssetDetailsPanelDefinition.schema;
export type AssetDetailsPanelConfig = z.infer<
  typeof AssetDetailsPanelDefinition.props
>;

export const MediaFieldDefinition = definePiece({
  type: "media-field",
  template: ["content", "dashboard", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    id: z.string().optional(),
    name: z.string().optional(),
    label: SerializableTextContentSchema,
    description: SerializableTextContentSchema.optional(),
    error: SerializableTextContentSchema.optional(),
    required: z.boolean().optional(),
    requiredMessage: z.string().optional(),
    disabled: z.boolean().optional(),
    readOnly: z.boolean().optional(),
    value: z.string().nullable().optional(),
    asset: mediaLibraryAssetSchema.nullable().optional(),
    libraryProps: mediaLibraryPickerPropsSchema,
    allowedKinds: z.array(mediaAssetKindSchema).optional(),
    className: z.string().optional(),
  }),
});
export const MediaFieldSchema = MediaFieldDefinition.schema;
export type MediaFieldConfig = z.infer<typeof MediaFieldDefinition.props>;

const cmsScalarSchema = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
]);
const cmsValueSchema: z.ZodType<CmsValue> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(cmsValueSchema),
    z.record(z.string(), cmsValueSchema),
  ]),
);
const cmsFieldsSchema: z.ZodType<CmsFields> = z.record(
  z.string(),
  cmsValueSchema,
);
const cmsFieldValidationSchema = z.strictObject({
  min: z.number().optional(),
  max: z.number().optional(),
  minLength: z.number().optional(),
  maxLength: z.number().optional(),
  pattern: z.string().optional(),
  allowedValues: z.array(cmsScalarSchema).optional(),
});
const cmsSelectOptionSchema = z.strictObject({
  label: z.string(),
  value: z.union([z.string(), z.number(), z.boolean()]),
});
const cmsFieldBaseShape = {
  label: z.string().optional(),
  required: z.boolean().optional(),
  localized: z.boolean().optional(),
  validation: cmsFieldValidationSchema.optional(),
};

const cmsFieldSchema: z.ZodType<CmsPresentationField> = z.lazy(() =>
  z.discriminatedUnion("type", [
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("text"),
      defaultValue: z.string().optional(),
      trim: z.boolean().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("textarea"),
      defaultValue: z.string().optional(),
      rows: z.number().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("number"),
      defaultValue: z.number().optional(),
      step: z.number().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("boolean"),
      defaultValue: z.boolean().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("date"),
      defaultValue: z.string().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("datetime"),
      defaultValue: z.string().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("email"),
      defaultValue: z.string().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("url"),
      defaultValue: z.string().optional(),
      protocols: z.array(z.string()).optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("slug"),
      defaultValue: z.string().optional(),
      from: z.string().optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("select"),
      defaultValue: z.union([z.string(), z.number(), z.boolean()]).optional(),
      options: z.array(cmsSelectOptionSchema),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("multiSelect"),
      defaultValue: z
        .array(z.union([z.string(), z.number(), z.boolean()]))
        .optional(),
      options: z.array(cmsSelectOptionSchema),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("media"),
      defaultValue: z.string().optional(),
      accept: z.array(z.string()).optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("relationship"),
      defaultValue: z.union([z.string(), z.array(z.string())]).optional(),
      target: z.union([z.string(), z.array(z.string())]),
      collection: z.union([z.string(), z.array(z.string())]).optional(),
      multiple: z.boolean().optional(),
      sameLocale: z.boolean().optional(),
      allowedStatuses: z.array(z.enum(["draft", "published", "scheduled", "archived"])).optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("richText"),
      defaultValue: cmsValueSchema.optional(),
      allowedFeatures: z.array(z.string()).optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("json"),
      defaultValue: cmsValueSchema.optional(),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("array"),
      defaultValue: z.array(cmsValueSchema).optional(),
      of: cmsFieldSchema,
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("object"),
      defaultValue: cmsFieldsSchema.optional(),
      fields: z.record(z.string(), cmsFieldSchema),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("blocks"),
      defaultValue: z.array(cmsValueSchema).optional(),
      blocks: z.array(cmsBlockDefinitionSchema),
    }),
    z.strictObject({
      label: z.string().optional(),
      required: z.literal(false).optional(),
      localized: z.boolean().optional(),
      validation: cmsFieldValidationSchema.optional(),
      type: z.literal("computed"),
    }),
    z.strictObject({
      ...cmsFieldBaseShape,
      type: z.literal("custom"),
      defaultValue: cmsValueSchema.optional(),
      name: z.string(),
    }),
  ]),
);

const cmsBlockDefinitionSchema: z.ZodType<
  CmsPresentationBlock<CmsBlockDefinition>
> = z.lazy(() =>
  z.strictObject({
    type: z.string(),
    label: z.string().optional(),
    fields: z.record(z.string(), cmsFieldSchema),
  }),
);
const cmsCollectionPresentationSchema: z.ZodType<PublicCmsCollectionPresentation> =
  z.strictObject({
    kind: z.enum(["collection", "singleton"]),
    name: z.string().optional(),
    description: z.string().optional(),
    version: z.number().optional(),
    drafts: z.boolean().optional(),
    timestamps: z.boolean().optional(),
    localization: z
      .strictObject({
        locales: z.array(z.string()),
        defaultLocale: z.string().optional(),
      })
      .optional(),
    fields: z.record(z.string(), cmsFieldSchema),
  });

const cmsEntryStatusSchema = z.enum([
  "draft",
  "published",
  "scheduled",
  "archived",
]);
const cmsAuditLogItemSchema = z.strictObject({
  id: z.string(),
  actorId: z.string().nullable(),
  resourceId: z.string(),
  action: z.string(),
  resource: z.enum([
    "contentType",
    "entry",
    "revision",
    "audit",
    "changeEvent",
    "webhook",
    "mediaUsage",
    "upload",
    "asset",
    "folder",
  ]),
  result: z.enum(["success", "denied", "failure"]),
  timestamp: z.string(),
});
const cmsEntryListItemSchema = z.strictObject({
  id: z.string(),
  revision: z.number(),
  slug: z.string(),
  locale: z.string(),
  status: cmsEntryStatusSchema,
  fields: cmsFieldsSchema,
  revisionNumber: z.number(),
  updatedAt: z.string(),
});
const cmsRevisionActionSchema = z.enum([
  "create",
  "save-draft",
  "publish",
  "unpublish",
  "schedule",
  "unschedule",
  "archive",
  "delete",
  "restore",
  "scheduled-publish",
] satisfies CmsContentRevision["action"][]);
const cmsRevisionItemSchema = z.strictObject({
  id: z.string(),
  revisionNumber: z.number(),
  schemaVersion: z.number(),
  slug: z.string(),
  fields: cmsFieldsSchema,
  status: cmsEntryStatusSchema,
  action: cmsRevisionActionSchema,
  actorId: z.string().nullable(),
  changeSummary: z.string().optional(),
  createdAt: z.string(),
});
const cmsBlockValueSchema = z.strictObject({
  type: z.string(),
  fields: cmsFieldsSchema,
});

export const AuditLogViewerDefinition = definePiece({
  type: "audit-log-viewer",
  template: ["dashboard", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    events: z.array(cmsAuditLogItemSchema),
    loading: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    pageSize: z.number().optional(),
    className: z.string().optional(),
  }),
});
export const AuditLogViewerSchema = AuditLogViewerDefinition.schema;
export type AuditLogViewerConfig = z.infer<typeof AuditLogViewerDefinition.props>;

export const BlockEditorDefinition = definePiece({
  type: "block-editor",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    label: SerializableTextContentSchema,
    definitions: z.array(cmsBlockDefinitionSchema),
    value: z.array(cmsBlockValueSchema),
    disabled: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const BlockEditorSchema = BlockEditorDefinition.schema;
export type BlockEditorConfig = z.infer<typeof BlockEditorDefinition.props>;

const cmsNavigationItemSchema = z.strictObject({
  id: z.string(),
  label: SerializableTextContentSchema,
  href: z.string(),
});
const cmsBreadcrumbItemSchema = z.union([
  z.strictObject({
    label: SerializableTextContentSchema,
    href: z.string(),
  }),
  z.strictObject({
    label: SerializableTextContentSchema,
    href: z.never().optional(),
  }),
]);

export const CmsShellDefinition = definePiece({
  type: "cms-shell",
  template: ["dashboard", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    children: SerializableTextContentSchema,
    title: SerializableTextContentSchema,
    description: SerializableTextContentSchema.optional(),
    navigation: z.array(cmsNavigationItemSchema),
    activeNavigationId: z.string().optional(),
    breadcrumbs: z.array(cmsBreadcrumbItemSchema).min(1).optional(),
    className: z.string().optional(),
  }),
});
export const CmsShellSchema = CmsShellDefinition.schema;
export type CmsShellConfig = z.infer<typeof CmsShellDefinition.props>;

const cmsContentListQuerySchema = z.strictObject({
  search: z.string(),
  status: z.union([cmsEntryStatusSchema, z.literal("all")]),
  locale: z.string(),
});
const cmsContentListRemoteSchema = z.strictObject({
  query: cmsContentListQuerySchema,
  hasPreviousPage: z.boolean(),
  hasNextPage: z.boolean(),
  totalCount: z.number().optional(),
});
const cmsContentListActionSchema = z.strictObject({
  id: z.string(),
  label: z.string(),
});
const cmsContentListSelectionSchema = z.strictObject({
  selectedIds: z.array(z.string()),
  actions: z.array(cmsContentListActionSchema).optional(),
});

export const ContentListDefinition = definePiece({
  type: "content-list",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    items: z.array(cmsEntryListItemSchema),
    title: SerializableTextContentSchema.optional(),
    contentTypeName: z.string().optional(),
    locales: z.array(z.string()).optional(),
    loading: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    permissionDenied: z.boolean().optional(),
    remote: cmsContentListRemoteSchema.optional(),
    selection: cmsContentListSelectionSchema.optional(),
    className: z.string().optional(),
  }),
});
export const ContentListSchema = ContentListDefinition.schema;
export type ContentListConfig = z.infer<typeof ContentListDefinition.props>;

export const ContentEditorDefinition = definePiece({
  type: "content-editor",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    contentType: cmsCollectionPresentationSchema,
    value: cmsFieldsSchema,
    validationErrors: z.record(z.string(), z.string()).optional(),
    disabled: z.boolean().optional(),
    saving: z.boolean().optional(),
    dirty: z.boolean().optional(),
    confirmDiscard: z.boolean().optional(),
    warnOnUnload: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const ContentEditorSchema = ContentEditorDefinition.schema;
export type ContentEditorConfig = z.infer<typeof ContentEditorDefinition.props>;

export const EditorialCalendarDefinition = definePiece({
  type: "editorial-calendar",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    items: z.array(
      z.strictObject({
        id: z.string(),
        title: z.string(),
        contentType: z.string(),
        locale: z.string(),
        status: cmsEntryStatusSchema,
        scheduledAt: z.string(),
        timeZone: z.string().optional(),
      }),
    ),
    timeZone: z.string(),
    initialMonth: z.string().optional(),
    loading: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const EditorialCalendarSchema = EditorialCalendarDefinition.schema;
export type EditorialCalendarConfig = z.infer<
  typeof EditorialCalendarDefinition.props
>;

export const LocalizationEditorDefinition = definePiece({
  type: "localization-editor",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    contentType: cmsCollectionPresentationSchema,
    values: z.record(z.string(), cmsFieldsSchema.nullable()),
    activeLocale: z.string().optional(),
    disabled: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const LocalizationEditorSchema = LocalizationEditorDefinition.schema;
export type LocalizationEditorConfig = z.infer<
  typeof LocalizationEditorDefinition.props
>;

export const PublishSchedulerDefinition = definePiece({
  type: "publish-scheduler",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    scheduledAt: z.string().nullable().optional(),
    timeZone: z.string().optional(),
    disabled: z.boolean().optional(),
    scheduling: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const PublishSchedulerSchema = PublishSchedulerDefinition.schema;
export type PublishSchedulerConfig = z.infer<
  typeof PublishSchedulerDefinition.props
>;

const cmsRelationshipFieldSchema = z.strictObject({
  type: z.literal("relationship"),
  target: z.union([z.string(), z.array(z.string())]),
  collection: z.union([z.string(), z.array(z.string())]).optional(),
  multiple: z.boolean().optional(),
  sameLocale: z.boolean().optional(),
  allowedStatuses: z.array(cmsEntryStatusSchema).optional(),
  label: z.string().optional(),
  required: z.boolean().optional(),
  defaultValue: cmsValueSchema.optional(),
  localized: z.boolean().optional(),
  validation: cmsFieldValidationSchema.optional(),
});

export const RelationshipFieldDefinition = definePiece({
  type: "relationship-field",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    label: SerializableTextContentSchema,
    relation: cmsRelationshipFieldSchema,
    options: z.array(
      z.strictObject({
        id: z.string(),
        label: z.string(),
        contentType: z.string(),
        locale: z.string(),
        status: cmsEntryStatusSchema,
      }),
    ),
    value: z.union([z.string(), z.array(z.string()), z.null()]),
    locale: z.string().optional(),
    loading: z.boolean().optional(),
    disabled: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    searchMode: z.enum(["local", "remote"]).optional(),
    className: z.string().optional(),
  }),
});
export const RelationshipFieldSchema = RelationshipFieldDefinition.schema;
export type RelationshipFieldConfig = z.infer<
  typeof RelationshipFieldDefinition.props
>;

export const RevisionHistoryDefinition = definePiece({
  type: "revision-history",
  template: ["content", "dashboard"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    revisions: z.array(cmsRevisionItemSchema),
    currentRevisionNumber: z.number().optional(),
    loading: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    confirmRestore: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const RevisionHistorySchema = RevisionHistoryDefinition.schema;
export type RevisionHistoryConfig = z.infer<
  typeof RevisionHistoryDefinition.props
>;

const cmsWebhookEventSchema = z.enum([
  "content-type:create",
  "content-type:update",
  "entry:create",
  "entry:save-draft",
  "entry:publish",
  "entry:unpublish",
  "entry:schedule",
  "entry:unschedule",
  "entry:archive",
  "entry:delete",
  "entry:restore",
  "entry:scheduled-publish",
] satisfies CmsWebhookEventType[]);

export const WebhookManagementDefinition = definePiece({
  type: "webhook-management",
  template: ["dashboard", "app"] as const satisfies readonly [
    Template,
    ...Template[],
  ],
  props: z.strictObject({
    subscriptions: z.array(
      z.strictObject({
        id: z.string(),
        revision: z.number(),
        endpoint: z.string(),
        events: z.array(cmsWebhookEventSchema),
        enabled: z.boolean(),
        secretConfigured: z.boolean(),
      }),
    ),
    eventTypes: z.array(cmsWebhookEventSchema),
    deliveries: z.array(
      z.strictObject({
        id: z.string(),
        revision: z.number(),
        status: z.enum([
          "pending",
          "delivering",
          "delivered",
          "failed",
          "cancelled",
        ]),
        attempts: z.number(),
        lastStatus: z.number().nullable(),
        lastFailure: z.string().nullable(),
        createdAt: z.string(),
      }),
    ),
    deliverySubscriptionId: z.string().optional(),
    attemptsByDelivery: z
      .record(
        z.string(),
        z.array(
          z.strictObject({
            id: z.string(),
            number: z.number(),
            status: z.number().nullable(),
            failure: z.string().nullable(),
            completedAt: z.string(),
          }),
        ),
      )
      .optional(),
    loading: z.boolean().optional(),
    error: SerializableTextContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const WebhookManagementSchema = WebhookManagementDefinition.schema;
export type WebhookManagementConfig = z.infer<
  typeof WebhookManagementDefinition.props
>;

export const mediaCmsPieceDefinitions = {
  "media-library": MediaLibraryDefinition,
  "asset-picker-dialog": AssetPickerDialogDefinition,
  "asset-details-panel": AssetDetailsPanelDefinition,
  "media-field": MediaFieldDefinition,
  "audit-log-viewer": AuditLogViewerDefinition,
  "block-editor": BlockEditorDefinition,
  "cms-shell": CmsShellDefinition,
  "content-list": ContentListDefinition,
  "content-editor": ContentEditorDefinition,
  "editorial-calendar": EditorialCalendarDefinition,
  "localization-editor": LocalizationEditorDefinition,
  "publish-scheduler": PublishSchedulerDefinition,
  "relationship-field": RelationshipFieldDefinition,
  "revision-history": RevisionHistoryDefinition,
  "webhook-management": WebhookManagementDefinition,
} as const;

export const mediaCmsPieceSchemas = [
  MediaLibrarySchema,
  AssetPickerDialogSchema,
  AssetDetailsPanelSchema,
  MediaFieldSchema,
  AuditLogViewerSchema,
  BlockEditorSchema,
  CmsShellSchema,
  ContentListSchema,
  ContentEditorSchema,
  EditorialCalendarSchema,
  LocalizationEditorSchema,
  PublishSchedulerSchema,
  RelationshipFieldSchema,
  RevisionHistorySchema,
  WebhookManagementSchema,
] as const;
