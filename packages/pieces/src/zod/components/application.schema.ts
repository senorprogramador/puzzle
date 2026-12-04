import * as z from "zod/v4";

import {
  SerializableActionSchema,
  SerializableMediaSchema,
  SerializableTextContentSchema,
} from "../shared";
import { definePiece } from "../types";

const ContentSchema = z.union([SerializableTextContentSchema, z.number()]);
const VisualContentSchema = z.union([ContentSchema, SerializableMediaSchema]);
const ActionsSchema = z.union([
  SerializableActionSchema,
  z.array(SerializableActionSchema),
]);

const DashboardNavigationItemSchema: z.ZodType = z.lazy(() =>
  z.strictObject({
    id: z.string(),
    label: z.string(),
    href: z.string(),
    icon: VisualContentSchema.optional(),
    children: z.array(DashboardNavigationItemSchema).optional(),
  }),
);

const SiteNavigationItemSchema: z.ZodType = z.lazy(() =>
  z.strictObject({
    id: z.string(),
    label: ContentSchema,
    href: z.string().optional(),
    description: ContentSchema.optional(),
    children: z.array(SiteNavigationItemSchema).optional(),
    disabled: z.boolean().optional(),
    external: z.boolean().optional(),
    active: z.boolean().optional(),
  }),
);

const FooterLinkSchema = z.strictObject({
  id: z.string(),
  label: ContentSchema,
  href: z.string(),
});

const FooterNavigationGroupSchema = z.strictObject({
  id: z.string(),
  label: ContentSchema,
  links: z.array(FooterLinkSchema),
});

const FooterSocialLinkSchema = z.strictObject({
  id: z.string(),
  label: ContentSchema,
  href: z.string(),
  icon: VisualContentSchema.optional(),
});

const ProjectMemberSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  avatar: VisualContentSchema.optional(),
});

const NotificationItemPropsSchema = z.strictObject({
  id: z.string().optional(),
  title: ContentSchema,
  description: ContentSchema.optional(),
  timestamp: ContentSchema.optional(),
  dateTime: z.string().optional(),
  href: z.string().optional(),
  unread: z.boolean().optional(),
  dismissLabel: z.string().optional(),
  className: z.string().optional(),
});

const NotificationListItemSchema = z.strictObject({
  id: z.string(),
  title: ContentSchema,
  description: ContentSchema.optional(),
  timestamp: ContentSchema.optional(),
  dateTime: z.string().optional(),
  href: z.string().optional(),
  unread: z.boolean().optional(),
  dismissLabel: z.string().optional(),
  className: z.string().optional(),
});

export const DashboardHeaderDefinition = definePiece({
  type: "dashboard-header",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    eyebrow: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    className: z.string().optional(),
  }),
});
export const DashboardHeaderSchema = DashboardHeaderDefinition.schema;
export type DashboardHeaderConfig = z.infer<typeof DashboardHeaderSchema>;

export const DashboardStatCardDefinition = definePiece({
  type: "dashboard-stat-card",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    label: ContentSchema,
    value: ContentSchema.optional(),
    description: ContentSchema.optional(),
    icon: VisualContentSchema.optional(),
    trend: z
      .strictObject({
        value: ContentSchema,
        label: ContentSchema,
        direction: z.enum(["positive", "negative", "neutral"]).optional(),
      })
      .optional(),
    action: SerializableActionSchema.optional(),
    loading: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardStatCardSchema = DashboardStatCardDefinition.schema;
export type DashboardStatCardConfig = z.infer<typeof DashboardStatCardSchema>;

export const DashboardStatGroupDefinition = definePiece({
  type: "dashboard-stat-group",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    children: ContentSchema,
    label: z.string().optional(),
    columns: z.union([z.literal(2), z.literal(3), z.literal(4)]).optional(),
    className: z.string().optional(),
  }),
});
export const DashboardStatGroupSchema = DashboardStatGroupDefinition.schema;
export type DashboardStatGroupConfig = z.infer<
  typeof DashboardStatGroupSchema
>;

export const DashboardActivityFeedDefinition = definePiece({
  type: "dashboard-activity-feed",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(
      z.strictObject({
        id: z.string(),
        description: ContentSchema,
        timestamp: ContentSchema,
        dateTime: z.string().optional(),
        avatar: VisualContentSchema.optional(),
        href: z.string().optional(),
      }),
    ),
    title: ContentSchema.optional(),
    emptyState: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const DashboardActivityFeedSchema =
  DashboardActivityFeedDefinition.schema;
export type DashboardActivityFeedConfig = z.infer<
  typeof DashboardActivityFeedSchema
>;

export const DashboardProgressCardDefinition = definePiece({
  type: "dashboard-progress-card",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    value: z.number(),
    status: ContentSchema.optional(),
    action: SerializableActionSchema.optional(),
    className: z.string().optional(),
  }),
});
export const DashboardProgressCardSchema =
  DashboardProgressCardDefinition.schema;
export type DashboardProgressCardConfig = z.infer<
  typeof DashboardProgressCardSchema
>;

export const DashboardShellDefinition = definePiece({
  type: "dashboard-shell",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    children: ContentSchema,
    sidebar: ContentSchema.optional(),
    topbar: ContentSchema.optional(),
    sidebarLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardShellSchema = DashboardShellDefinition.schema;
export type DashboardShellConfig = z.infer<typeof DashboardShellSchema>;

export const DashboardOverviewSectionDefinition = definePiece({
  type: "dashboard-overview-section",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    eyebrow: ContentSchema.optional(),
    variant: z
      .enum([
        "grid",
        "cards",
        "metrics",
        "split",
        "compact",
        "analytics",
        "welcome",
        "activity",
        "full-width",
        "executive",
      ])
      .optional(),
    summary: ContentSchema.optional(),
    metrics: ContentSchema.optional(),
    charts: ContentSchema.optional(),
    dateRange: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    children: ContentSchema.optional(),
    loading: z.boolean().optional(),
    error: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const DashboardOverviewSectionSchema =
  DashboardOverviewSectionDefinition.schema;
export type DashboardOverviewSectionConfig = z.infer<
  typeof DashboardOverviewSectionSchema
>;

export const ActivitySectionDefinition = definePiece({
  type: "activity-section",
  template: ["dashboard", "app", "business"] as const,
  props: z.strictObject({
    items: z.array(
      z.strictObject({
        id: z.string(),
        actor: ContentSchema.optional(),
        action: ContentSchema.optional(),
        timestamp: ContentSchema,
        dateTime: z.string().optional(),
        icon: VisualContentSchema.optional(),
        description: ContentSchema.optional(),
        metadata: ContentSchema.optional(),
        group: z.string().optional(),
        groupLabel: ContentSchema.optional(),
        category: z.string().optional(),
        href: z.string().optional(),
      }),
    ),
    title: ContentSchema.optional(),
    emptyState: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    variant: z
      .enum([
        "timeline",
        "list",
        "feed",
        "grouped",
        "cards",
        "compact",
        "avatars",
        "audit",
        "split",
        "horizontal",
      ])
      .optional(),
    className: z.string().optional(),
  }),
});
export const ActivitySectionSchema = ActivitySectionDefinition.schema;
export type ActivitySectionConfig = z.infer<typeof ActivitySectionSchema>;

export const OnboardingSectionDefinition = definePiece({
  type: "onboarding-section",
  template: ["app", "saas", "business"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    steps: z.array(
      z.strictObject({
        id: z.string(),
        title: ContentSchema,
        description: ContentSchema.optional(),
        completed: z.boolean().optional(),
        disabled: z.boolean().optional(),
        media: VisualContentSchema.optional(),
        action: SerializableActionSchema.optional(),
      }),
    ),
    currentStep: z.string().optional(),
    variant: z
      .enum([
        "steps",
        "checklist",
        "progress",
        "wizard",
        "cards",
        "split",
        "welcome",
        "centered",
        "horizontal",
        "vertical",
        "compact",
      ])
      .optional(),
    actions: ActionsSchema.optional(),
    children: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const OnboardingSectionSchema = OnboardingSectionDefinition.schema;
export type OnboardingSectionConfig = z.infer<
  typeof OnboardingSectionSchema
>;

export const FooterSectionDefinition = definePiece({
  type: "footer-section",
  template: ["general", "business", "portfolio", "blog", "store"] as const,
  props: z.strictObject({
    variant: z
      .enum([
        "multi-column",
        "minimal",
        "centered",
        "large",
        "newsletter",
        "social",
        "mega",
        "editorial",
        "dark",
        "split",
        "cta",
        "portfolio",
        "ecommerce",
        "legal",
      ])
      .optional(),
    logo: VisualContentSchema.optional(),
    description: ContentSchema.optional(),
    navigationGroups: z.array(FooterNavigationGroupSchema).optional(),
    socialLinks: z.array(FooterSocialLinkSchema).optional(),
    legalLinks: z.array(FooterLinkSchema).optional(),
    newsletter: ContentSchema.optional(),
    copyright: ContentSchema.optional(),
    children: ContentSchema.optional(),
    navigationLabel: z.string().optional(),
    socialLabel: z.string().optional(),
    legalLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const FooterSectionSchema = FooterSectionDefinition.schema;
export type FooterSectionConfig = z.infer<typeof FooterSectionSchema>;

export const DashboardNavigationDefinition = definePiece({
  type: "dashboard-navigation",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(DashboardNavigationItemSchema),
    pathname: z.string().optional(),
    orientation: z.enum(["horizontal", "vertical"]).optional(),
    collapsed: z.boolean().optional(),
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardNavigationSchema =
  DashboardNavigationDefinition.schema;
export type DashboardNavigationConfig = z.infer<
  typeof DashboardNavigationSchema
>;

export const DashboardSidebarDefinition = definePiece({
  type: "dashboard-sidebar",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(DashboardNavigationItemSchema),
    pathname: z.string().optional(),
    label: z.string().optional(),
    collapsed: z.boolean().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardSidebarSchema = DashboardSidebarDefinition.schema;
export type DashboardSidebarConfig = z.infer<typeof DashboardSidebarSchema>;

export const DashboardTopbarDefinition = definePiece({
  type: "dashboard-topbar",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    children: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    className: z.string().optional(),
  }),
});
export const DashboardTopbarSchema = DashboardTopbarDefinition.schema;
export type DashboardTopbarConfig = z.infer<typeof DashboardTopbarSchema>;

export const DashboardUserMenuDefinition = definePiece({
  type: "dashboard-user-menu",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    trigger: ContentSchema,
    children: ContentSchema,
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardUserMenuSchema = DashboardUserMenuDefinition.schema;
export type DashboardUserMenuConfig = z.infer<typeof DashboardUserMenuSchema>;

export const DashboardMobileNavigationDefinition = definePiece({
  type: "dashboard-mobile-navigation",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(DashboardNavigationItemSchema),
    pathname: z.string().optional(),
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardMobileNavigationSchema =
  DashboardMobileNavigationDefinition.schema;
export type DashboardMobileNavigationConfig = z.infer<
  typeof DashboardMobileNavigationSchema
>;

export const DashboardBreadcrumbsDefinition = definePiece({
  type: "dashboard-breadcrumbs",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(
      z.strictObject({
        id: z.string(),
        label: ContentSchema,
        href: z.string().optional(),
      }),
    ),
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DashboardBreadcrumbsSchema =
  DashboardBreadcrumbsDefinition.schema;
export type DashboardBreadcrumbsConfig = z.infer<
  typeof DashboardBreadcrumbsSchema
>;

export const SiteHeaderDefinition = definePiece({
  type: "site-header",
  template: ["general", "business", "saas", "store", "portfolio"] as const,
  props: z.strictObject({
    logo: VisualContentSchema,
    items: z.array(SiteNavigationItemSchema).optional(),
    primaryAction: SerializableActionSchema.optional(),
    secondaryActions: z.array(SerializableActionSchema).optional(),
    localeSwitcher: ContentSchema.optional(),
    utilityNavigation: ContentSchema.optional(),
    variant: z
      .enum(["default", "transparent", "overlay", "minimal", "centered"])
      .optional(),
    sticky: z.boolean().optional(),
    scrolled: z.boolean().optional(),
    mobileMenuTrigger: SerializableActionSchema.optional(),
    mobileMenuLabel: z.string().optional(),
    mobileMenuTitle: ContentSchema.optional(),
    closeLabel: z.string().optional(),
    navigationLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const SiteHeaderSchema = SiteHeaderDefinition.schema;
export type SiteHeaderConfig = z.infer<typeof SiteHeaderSchema>;

export const LocaleSwitcherDefinition = definePiece({
  type: "locale-switcher",
  template: ["general", "business", "saas", "store", "content"] as const,
  props: z.strictObject({
    currentLocale: z.string(),
    locales: z.array(
      z.strictObject({
        id: z.string(),
        locale: z.string(),
        label: z.string(),
        href: z.string(),
        icon: VisualContentSchema.optional(),
      }),
    ),
    presentation: z.enum(["dropdown", "inline", "compact"]).optional(),
    label: ContentSchema.optional(),
    ariaLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const LocaleSwitcherSchema = LocaleSwitcherDefinition.schema;
export type LocaleSwitcherConfig = z.infer<typeof LocaleSwitcherSchema>;

export const ProjectStatusBadgeDefinition = definePiece({
  type: "project-status-badge",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    label: ContentSchema,
    tone: z.enum(["default", "info", "success", "warning", "danger"]).optional(),
    className: z.string().optional(),
  }),
});
export const ProjectStatusBadgeSchema =
  ProjectStatusBadgeDefinition.schema;
export type ProjectStatusBadgeConfig = z.infer<
  typeof ProjectStatusBadgeSchema
>;

export const ProjectProgressDefinition = definePiece({
  type: "project-progress",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    label: ContentSchema,
    value: z.number(),
    className: z.string().optional(),
  }),
});
export const ProjectProgressSchema = ProjectProgressDefinition.schema;
export type ProjectProgressConfig = z.infer<typeof ProjectProgressSchema>;

export const ProjectMembersDefinition = definePiece({
  type: "project-members",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    members: z.array(ProjectMemberSchema),
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const ProjectMembersSchema = ProjectMembersDefinition.schema;
export type ProjectMembersConfig = z.infer<typeof ProjectMembersSchema>;

export const ProjectCardDefinition = definePiece({
  type: "project-card",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    status: ContentSchema.optional(),
    progress: z.number().optional(),
    members: z.array(ProjectMemberSchema).optional(),
    href: z.string().optional(),
    actions: z.array(SerializableActionSchema).optional(),
    className: z.string().optional(),
  }),
});
export const ProjectCardSchema = ProjectCardDefinition.schema;
export type ProjectCardConfig = z.infer<typeof ProjectCardSchema>;

export const ProjectGridDefinition = definePiece({
  type: "project-grid",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    children: ContentSchema,
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const ProjectGridSchema = ProjectGridDefinition.schema;
export type ProjectGridConfig = z.infer<typeof ProjectGridSchema>;

export const ProjectListDefinition = definePiece({
  type: "project-list",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    children: ContentSchema,
    label: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const ProjectListSchema = ProjectListDefinition.schema;
export type ProjectListConfig = z.infer<typeof ProjectListSchema>;

export const ProjectHeaderDefinition = definePiece({
  type: "project-header",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    status: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    meta: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const ProjectHeaderSchema = ProjectHeaderDefinition.schema;
export type ProjectHeaderConfig = z.infer<typeof ProjectHeaderSchema>;

export const MetricComparisonDefinition = definePiece({
  type: "metric-comparison",
  template: ["dashboard", "business", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    primaryLabel: ContentSchema,
    primaryValue: ContentSchema,
    comparisonLabel: ContentSchema,
    comparisonValue: ContentSchema,
    description: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const MetricComparisonSchema = MetricComparisonDefinition.schema;
export type MetricComparisonConfig = z.infer<typeof MetricComparisonSchema>;

export const EmptyStatePanelDefinition = definePiece({
  type: "empty-state-panel",
  template: ["general", "dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    illustration: VisualContentSchema.optional(),
    illustrationLabel: z.string().optional(),
    icon: VisualContentSchema.optional(),
    action: SerializableActionSchema.optional(),
    primaryAction: SerializableActionSchema.optional(),
    secondaryAction: SerializableActionSchema.optional(),
    errorDetails: ContentSchema.optional(),
    children: ContentSchema.optional(),
    variant: z
      .enum([
        "centered",
        "illustration",
        "minimal",
        "card",
        "split",
        "search",
        "error",
        "success",
        "onboarding",
        "full-page",
        "compact",
        "action",
      ])
      .optional(),
    status: z.enum(["status", "alert", "off"]).optional(),
    className: z.string().optional(),
  }),
});
export const EmptyStatePanelSchema = EmptyStatePanelDefinition.schema;
export type EmptyStatePanelConfig = z.infer<typeof EmptyStatePanelSchema>;

export const EmptyStateSectionDefinition = definePiece({
  type: "empty-state-section",
  template: ["general", "dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    illustration: VisualContentSchema.optional(),
    illustrationLabel: z.string().optional(),
    icon: VisualContentSchema.optional(),
    action: SerializableActionSchema.optional(),
    primaryAction: SerializableActionSchema.optional(),
    secondaryAction: SerializableActionSchema.optional(),
    errorDetails: ContentSchema.optional(),
    children: ContentSchema.optional(),
    variant: z
      .enum([
        "centered",
        "illustration",
        "minimal",
        "card",
        "split",
        "search",
        "error",
        "success",
        "onboarding",
        "full-page",
        "compact",
        "action",
      ])
      .optional(),
    status: z.enum(["status", "alert", "off"]).optional(),
    className: z.string().optional(),
  }),
});
export const EmptyStateSectionSchema = EmptyStateSectionDefinition.schema;
export type EmptyStateSectionConfig = z.infer<typeof EmptyStateSectionSchema>;

export const SettingsSectionDefinition = definePiece({
  type: "settings-section",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    actions: ActionsSchema.optional(),
    navigation: ContentSchema.optional(),
    navigationLabel: z.string().optional(),
    variant: z
      .enum([
        "list",
        "grouped",
        "cards",
        "split",
        "sidebar",
        "tabs",
        "accordion",
        "profile",
        "preferences",
        "security",
        "notifications",
        "compact",
      ])
      .optional(),
    children: ContentSchema,
    className: z.string().optional(),
  }),
});
export const SettingsSectionSchema = SettingsSectionDefinition.schema;
export type SettingsSectionConfig = z.infer<typeof SettingsSectionSchema>;

export const SettingsGroupDefinition = definePiece({
  type: "settings-group",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    title: ContentSchema.optional(),
    children: ContentSchema,
    className: z.string().optional(),
  }),
});
export const SettingsGroupSchema = SettingsGroupDefinition.schema;
export type SettingsGroupConfig = z.infer<typeof SettingsGroupSchema>;

export const SettingsRowDefinition = definePiece({
  type: "settings-row",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    label: ContentSchema,
    description: ContentSchema.optional(),
    error: ContentSchema.optional(),
    htmlFor: z.string().optional(),
    control: ContentSchema,
    className: z.string().optional(),
  }),
});
export const SettingsRowSchema = SettingsRowDefinition.schema;
export type SettingsRowConfig = z.infer<typeof SettingsRowSchema>;

export const FormActionsDefinition = definePiece({
  type: "form-actions",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    children: ContentSchema,
    className: z.string().optional(),
  }),
});
export const FormActionsSchema = FormActionsDefinition.schema;
export type FormActionsConfig = z.infer<typeof FormActionsSchema>;

export const ProfileHeaderDefinition = definePiece({
  type: "profile-header",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    name: ContentSchema,
    email: ContentSchema.optional(),
    avatar: VisualContentSchema.optional(),
    actions: ActionsSchema.optional(),
    className: z.string().optional(),
  }),
});
export const ProfileHeaderSchema = ProfileHeaderDefinition.schema;
export type ProfileHeaderConfig = z.infer<typeof ProfileHeaderSchema>;

export const SecurityMethodCardDefinition = definePiece({
  type: "security-method-card",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    status: ContentSchema.optional(),
    icon: VisualContentSchema.optional(),
    action: SerializableActionSchema.optional(),
    className: z.string().optional(),
  }),
});
export const SecurityMethodCardSchema =
  SecurityMethodCardDefinition.schema;
export type SecurityMethodCardConfig = z.infer<
  typeof SecurityMethodCardSchema
>;

export const NotificationItemDefinition = definePiece({
  type: "notification-item",
  template: ["dashboard", "app"] as const,
  props: NotificationItemPropsSchema,
});
export const NotificationItemSchema = NotificationItemDefinition.schema;
export type NotificationItemConfig = z.infer<typeof NotificationItemSchema>;

export const NotificationListDefinition = definePiece({
  type: "notification-list",
  template: ["dashboard", "app"] as const,
  props: z.strictObject({
    items: z.array(NotificationListItemSchema),
    label: z.string().optional(),
    emptyState: ContentSchema.optional(),
    className: z.string().optional(),
  }),
});
export const NotificationListSchema = NotificationListDefinition.schema;
export type NotificationListConfig = z.infer<typeof NotificationListSchema>;

export const ErrorStatePanelDefinition = definePiece({
  type: "error-state-panel",
  template: ["general", "dashboard", "app"] as const,
  props: z.strictObject({
    title: ContentSchema,
    description: ContentSchema.optional(),
    action: SerializableActionSchema.optional(),
    className: z.string().optional(),
  }),
});
export const ErrorStatePanelSchema = ErrorStatePanelDefinition.schema;
export type ErrorStatePanelConfig = z.infer<typeof ErrorStatePanelSchema>;

export const ConfirmActionDefinition = definePiece({
  type: "confirm-action",
  template: ["dashboard", "app", "saas"] as const,
  props: z.strictObject({
    triggerLabel: z.string(),
    title: z.string(),
    description: z.string().optional(),
    confirmLabel: z.string(),
    cancelLabel: z.string().optional(),
    confirmVariant: z
      .enum([
        "primary",
        "secondary",
        "outline",
        "ghost",
        "danger",
        "link",
        "toggle",
        "toggle-active",
      ])
      .optional(),
    className: z.string().optional(),
  }),
});
export const ConfirmActionSchema = ConfirmActionDefinition.schema;
export type ConfirmActionConfig = z.infer<typeof ConfirmActionSchema>;

export const applicationPieceDefinitions = {
  "dashboard-header": DashboardHeaderDefinition,
  "dashboard-stat-card": DashboardStatCardDefinition,
  "dashboard-stat-group": DashboardStatGroupDefinition,
  "dashboard-activity-feed": DashboardActivityFeedDefinition,
  "dashboard-progress-card": DashboardProgressCardDefinition,
  "dashboard-shell": DashboardShellDefinition,
  "dashboard-overview-section": DashboardOverviewSectionDefinition,
  "activity-section": ActivitySectionDefinition,
  "onboarding-section": OnboardingSectionDefinition,
  "footer-section": FooterSectionDefinition,
  "dashboard-navigation": DashboardNavigationDefinition,
  "dashboard-sidebar": DashboardSidebarDefinition,
  "dashboard-topbar": DashboardTopbarDefinition,
  "dashboard-user-menu": DashboardUserMenuDefinition,
  "dashboard-mobile-navigation": DashboardMobileNavigationDefinition,
  "dashboard-breadcrumbs": DashboardBreadcrumbsDefinition,
  "site-header": SiteHeaderDefinition,
  "locale-switcher": LocaleSwitcherDefinition,
  "project-status-badge": ProjectStatusBadgeDefinition,
  "project-progress": ProjectProgressDefinition,
  "project-members": ProjectMembersDefinition,
  "project-card": ProjectCardDefinition,
  "project-grid": ProjectGridDefinition,
  "project-list": ProjectListDefinition,
  "project-header": ProjectHeaderDefinition,
  "metric-comparison": MetricComparisonDefinition,
  "empty-state-panel": EmptyStatePanelDefinition,
  "empty-state-section": EmptyStateSectionDefinition,
  "settings-section": SettingsSectionDefinition,
  "settings-group": SettingsGroupDefinition,
  "settings-row": SettingsRowDefinition,
  "form-actions": FormActionsDefinition,
  "profile-header": ProfileHeaderDefinition,
  "security-method-card": SecurityMethodCardDefinition,
  "notification-item": NotificationItemDefinition,
  "notification-list": NotificationListDefinition,
  "error-state-panel": ErrorStatePanelDefinition,
  "confirm-action": ConfirmActionDefinition,
} as const;

export const applicationPieceSchemas = [
  DashboardHeaderSchema,
  DashboardStatCardSchema,
  DashboardStatGroupSchema,
  DashboardActivityFeedSchema,
  DashboardProgressCardSchema,
  DashboardShellSchema,
  DashboardOverviewSectionSchema,
  ActivitySectionSchema,
  OnboardingSectionSchema,
  FooterSectionSchema,
  DashboardNavigationSchema,
  DashboardSidebarSchema,
  DashboardTopbarSchema,
  DashboardUserMenuSchema,
  DashboardMobileNavigationSchema,
  DashboardBreadcrumbsSchema,
  SiteHeaderSchema,
  LocaleSwitcherSchema,
  ProjectStatusBadgeSchema,
  ProjectProgressSchema,
  ProjectMembersSchema,
  ProjectCardSchema,
  ProjectGridSchema,
  ProjectListSchema,
  ProjectHeaderSchema,
  MetricComparisonSchema,
  EmptyStatePanelSchema,
  EmptyStateSectionSchema,
  SettingsSectionSchema,
  SettingsGroupSchema,
  SettingsRowSchema,
  FormActionsSchema,
  ProfileHeaderSchema,
  SecurityMethodCardSchema,
  NotificationItemSchema,
  NotificationListSchema,
  ErrorStatePanelSchema,
  ConfirmActionSchema,
] as const;
