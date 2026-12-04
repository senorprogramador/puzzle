import { describe, expect, it } from "vitest";

import {
  ActivitySectionDefinition,
  applicationPieceDefinitions,
  applicationPieceSchemas,
  DashboardActivityFeedDefinition,
  EmptyStatePanelDefinition,
  FooterSectionDefinition,
  OnboardingSectionDefinition,
  ProjectMembersDefinition,
  SettingsRowDefinition,
  DashboardNavigationDefinition,
  ConfirmActionDefinition,
} from "../components/application.schema";

type ApplicationPieceType = keyof typeof applicationPieceDefinitions;

const expectedPublicComponents = [
  ["DashboardHeader", "dashboard-header"],
  ["DashboardStatCard", "dashboard-stat-card"],
  ["DashboardStatGroup", "dashboard-stat-group"],
  ["DashboardActivityFeed", "dashboard-activity-feed"],
  ["DashboardProgressCard", "dashboard-progress-card"],
  ["DashboardShell", "dashboard-shell"],
  ["DashboardOverviewSection", "dashboard-overview-section"],
  ["ActivitySection", "activity-section"],
  ["OnboardingSection", "onboarding-section"],
  ["FooterSection", "footer-section"],
  ["DashboardNavigation", "dashboard-navigation"],
  ["DashboardSidebar", "dashboard-sidebar"],
  ["DashboardTopbar", "dashboard-topbar"],
  ["DashboardUserMenu", "dashboard-user-menu"],
  ["DashboardMobileNavigation", "dashboard-mobile-navigation"],
  ["DashboardBreadcrumbs", "dashboard-breadcrumbs"],
  ["SiteHeader", "site-header"],
  ["LocaleSwitcher", "locale-switcher"],
  ["ProjectStatusBadge", "project-status-badge"],
  ["ProjectProgress", "project-progress"],
  ["ProjectMembers", "project-members"],
  ["ProjectCard", "project-card"],
  ["ProjectGrid", "project-grid"],
  ["ProjectList", "project-list"],
  ["ProjectHeader", "project-header"],
  ["MetricComparison", "metric-comparison"],
  ["EmptyStatePanel", "empty-state-panel"],
  ["EmptyStateSection", "empty-state-section"],
  ["SettingsSection", "settings-section"],
  ["SettingsGroup", "settings-group"],
  ["SettingsRow", "settings-row"],
  ["FormActions", "form-actions"],
  ["ProfileHeader", "profile-header"],
  ["SecurityMethodCard", "security-method-card"],
  ["NotificationItem", "notification-item"],
  ["NotificationList", "notification-list"],
  ["ErrorStatePanel", "error-state-panel"],
  ["ConfirmAction", "confirm-action"],
] as const satisfies readonly (readonly [string, ApplicationPieceType])[];

const minimalProps = {
  "dashboard-header": { title: "Dashboard" },
  "dashboard-stat-card": { label: "Active users" },
  "dashboard-stat-group": { children: "Metrics" },
  "dashboard-activity-feed": { items: [] },
  "dashboard-progress-card": { title: "Setup", value: 25 },
  "dashboard-shell": { children: "Dashboard content" },
  "dashboard-overview-section": { title: "Overview" },
  "activity-section": { items: [] },
  "onboarding-section": { title: "Get started", steps: [] },
  "footer-section": {},
  "dashboard-navigation": { items: [] },
  "dashboard-sidebar": { items: [] },
  "dashboard-topbar": {},
  "dashboard-user-menu": { trigger: "Account", children: "Menu" },
  "dashboard-mobile-navigation": { items: [] },
  "dashboard-breadcrumbs": { items: [] },
  "site-header": { logo: "Brand" },
  "locale-switcher": { currentLocale: "en", locales: [] },
  "project-status-badge": { label: "In progress" },
  "project-progress": { label: "Completion", value: 40 },
  "project-members": { members: [] },
  "project-card": { title: "Website refresh" },
  "project-grid": { children: "Project cards" },
  "project-list": { children: "Project rows" },
  "project-header": { title: "Website refresh" },
  "metric-comparison": {
    title: "Revenue",
    primaryLabel: "This month",
    primaryValue: "$12,000",
    comparisonLabel: "Last month",
    comparisonValue: "$10,000",
  },
  "empty-state-panel": { title: "No projects yet" },
  "empty-state-section": { title: "No projects yet" },
  "settings-section": { title: "Settings", children: "Preferences" },
  "settings-group": { children: "Preference controls" },
  "settings-row": { label: "Email updates", control: "Enabled" },
  "form-actions": { children: "Save changes" },
  "profile-header": { name: "Alex Doe" },
  "security-method-card": { title: "Passkey" },
  "notification-item": { title: "New message" },
  "notification-list": { items: [] },
  "error-state-panel": { title: "Unable to load data" },
  "confirm-action": {
    triggerLabel: "Delete",
    title: "Delete project?",
    confirmLabel: "Delete project",
  },
} satisfies Record<ApplicationPieceType, Record<string, unknown>>;

describe("application Piece schemas", () => {
  it("round-trips a valid minimal config through every schema in the tuple", () => {
    const definitions = Object.values(applicationPieceDefinitions);

    expect(applicationPieceSchemas).toHaveLength(definitions.length);
    applicationPieceSchemas.forEach((schema, index) => {
      const definition = definitions[index];
      expect(definition).toBeDefined();
      if (!definition) {
        throw new Error(`Missing definition at schema index ${index}`);
      }

      expect(schema).toBe(definition.schema);
      const config = {
        type: definition.type,
        template: [definition.template[0]],
        props: minimalProps[definition.type],
      };
      const parsed = schema.parse(JSON.parse(JSON.stringify(config)));

      expect(parsed).toMatchObject({
        type: definition.type,
        template: [definition.template[0]],
      });
      expect(parsed).toEqual(config);
    });
  });

  it("rejects runtime-only values and invalid nested fields across source families", () => {
    const invalidConfigs = [
      [
        DashboardActivityFeedDefinition,
        {
          items: [
            {
              id: "event",
              description: "Updated project",
              timestamp: "Today",
              onDismiss: () => undefined,
            },
          ],
        },
      ],
      [
        ActivitySectionDefinition,
        {
          items: [
            {
              id: "event",
              timestamp: "Today",
              metadata: new Date(),
            },
          ],
        },
      ],
      [
        OnboardingSectionDefinition,
        { title: "Setup", steps: [], onStepChange: () => undefined },
      ],
      [
        FooterSectionDefinition,
        {
          navigationGroups: [
            {
              id: "main",
              label: "Main",
              links: [{ id: "home", label: "Home", href: "/", onClick: () => undefined }],
            },
          ],
        },
      ],
      [
        DashboardNavigationDefinition,
        {
          items: [
            { id: "home", label: "Home", href: "/", onNavigate: () => undefined },
          ],
        },
      ],
      [
        ProjectMembersDefinition,
        {
          members: [
            { id: "member", name: "Alex", onSelect: () => undefined },
          ],
        },
      ],
      [
        EmptyStatePanelDefinition,
        { title: "Nothing here", action: () => undefined },
      ],
      [SettingsRowDefinition, { label: "Email", control: () => undefined }],
      [
        ConfirmActionDefinition,
        {
          triggerLabel: "Delete",
          title: "Delete item?",
          confirmLabel: "Delete",
          onConfirm: () => undefined,
        },
      ],
    ] as const;

    for (const [definition, props] of invalidConfigs) {
      expect(() =>
        definition.schema.parse({
          type: definition.type,
          template: [definition.template[0]],
          props,
        }),
      ).toThrow();
    }
  });

  it("keeps the assigned family inventory canonical and complete", () => {
    expect(Object.keys(applicationPieceDefinitions)).toEqual(
      expectedPublicComponents.map(([, type]) => type),
    );
    expect(Object.keys(minimalProps)).toEqual(
      expectedPublicComponents.map(([, type]) => type),
    );
    expect(applicationPieceSchemas).toHaveLength(38);
    expect(Object.keys(minimalProps)).toHaveLength(38);
  });
});
