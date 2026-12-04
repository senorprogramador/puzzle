import { describe, expect, it } from "vitest";

import {
  PageSchema,
  PieceSchema,
  getPieceDefinition,
  getPieceTemplates,
  getPieceTypes,
  getPiecesByTemplate,
  isPieceType,
  pieceRegistry,
  validatePage,
  validatePiece,
} from "../index";
import { TemplateSchema } from "../templates";

const canonicalPieceTypes = [
  "hero",
  "split-hero",
  "asymmetric-hero",
  "centered-hero",
  "full-screen-hero",
  "video-hero",
  "image-hero",
  "minimal-hero",
  "agency-hero",
  "restaurant-hero",
  "dashboard-welcome-hero",
  "campaign-hero",
  "coming-soon-hero",
  "search-hero",
  "announcement-section",
  "logo-cloud-section",
  "features-section",
  "product-showcase-section",
  "integrations-section",
  "use-cases-section",
  "security-section",
  "pricing-section",
  "code-showcase-section",
  "roadmap-section",
  "benefits-section",
  "stats-section",
  "testimonials-section",
  "guest-reviews-section",
  "cta-section",
  "faq-section",
  "how-it-works-section",
  "waitlist-section",
  "comparison-section",
  "product-grid-section",
  "gift-voucher-section",
  "categories-section",
  "product-gallery-section",
  "cart-summary-section",
  "product-details-section",
  "booking-section",
  "availability-search-section",
  "rate-plans-section",
  "stay-summary-section",
  "dietary-information",
  "dish-card",
  "restaurant-menu-section",
  "table-reservation-section",
  "commerce-benefits-section",
  "checkout-section",
  "payment-method-selector",
  "availability-calendar",
  "availability-manager",
  "about-section",
  "accommodation-details-section",
  "accommodation-overview-section",
  "amenity-list-section",
  "awards-section",
  "careers-section",
  "case-studies-section",
  "contact-form",
  "contact-section",
  "host-profile-section",
  "house-rules-section",
  "location-section",
  "opening-hours-section",
  "partners-section",
  "service-options-section",
  "services-section",
  "team-section",
  "blog-section",
  "changelog-section",
  "content-section",
  "event-section",
  "gallery-section",
  "local-guide-section",
  "resource-section",
  "timeline-section",
  "video-section",
  "dashboard-header",
  "dashboard-stat-card",
  "dashboard-stat-group",
  "dashboard-activity-feed",
  "dashboard-progress-card",
  "dashboard-shell",
  "dashboard-overview-section",
  "activity-section",
  "onboarding-section",
  "footer-section",
  "dashboard-navigation",
  "dashboard-sidebar",
  "dashboard-topbar",
  "dashboard-user-menu",
  "dashboard-mobile-navigation",
  "dashboard-breadcrumbs",
  "site-header",
  "locale-switcher",
  "project-status-badge",
  "project-progress",
  "project-members",
  "project-card",
  "project-grid",
  "project-list",
  "project-header",
  "metric-comparison",
  "empty-state-panel",
  "empty-state-section",
  "settings-section",
  "settings-group",
  "settings-row",
  "form-actions",
  "profile-header",
  "security-method-card",
  "notification-item",
  "notification-list",
  "error-state-panel",
  "confirm-action",
  "media-library",
  "asset-picker-dialog",
  "asset-details-panel",
  "media-field",
  "audit-log-viewer",
  "block-editor",
  "cms-shell",
  "content-list",
  "content-editor",
  "editorial-calendar",
  "localization-editor",
  "publish-scheduler",
  "relationship-field",
  "revision-history",
  "webhook-management",
] as const;

describe("Piece schema registry", () => {
  it("registers every canonical Piece component exactly once", () => {
    expect([...getPieceTypes()].sort()).toEqual([...canonicalPieceTypes].sort());
  });

  it("keeps every registered definition keyed by its unique type", () => {
    const entries = Object.entries(pieceRegistry);

    expect(entries.length).toBeGreaterThan(0);
    expect(new Set(entries.map(([type]) => type)).size).toBe(entries.length);

    for (const [type, definition] of entries) {
      expect(definition.type).toBe(type);
      expect(definition.template.length).toBeGreaterThan(0);
      expect(Object.isFrozen(definition.template)).toBe(true);
      expect(
        definition.template.every((template) =>
          TemplateSchema.safeParse(template).success,
        ),
      ).toBe(true);
    }
  });

  it("looks up definitions and filters by supported template", () => {
    const knownType = getPieceTypes()[0];
    if (knownType === undefined) {
      throw new Error("The Piece registry must not be empty.");
    }

    expect(Object.isFrozen(pieceRegistry)).toBe(true);
    expect(getPieceTypes()).toBe(getPieceTypes());
    expect(Object.isFrozen(getPieceTypes())).toBe(true);
    expect(getPieceDefinition(knownType)).toBe(pieceRegistry[knownType]);
    expect(getPieceDefinition("not-a-piece")).toBeUndefined();
    expect(isPieceType(knownType)).toBe(true);
    expect(isPieceType("not-a-piece")).toBe(false);
    expect(getPieceTemplates(knownType)).toEqual(
      pieceRegistry[knownType].template,
    );

    for (const template of TemplateSchema.options) {
      expect(getPiecesByTemplate(template)).toBe(
        getPiecesByTemplate(template),
      );
      expect(Object.isFrozen(getPiecesByTemplate(template))).toBe(true);
      expect(
        getPiecesByTemplate(template).every((definition) =>
          definition.template.some(
            (supportedTemplate) => supportedTemplate === template,
          ),
        ),
      ).toBe(true);
    }
  });

  it("validates and serializes pages and rejects unknown piece types", () => {
    const page = {
      title: "Empty application page",
      template: "app",
      sections: [],
    };

    expect(PageSchema.parse(JSON.parse(JSON.stringify(page)))).toEqual(page);
    expect(validatePage(page).success).toBe(true);
    expect(
      validatePage({
        ...page,
        sections: [{ type: "not-a-piece", template: ["app"], props: {} }],
      }).success,
    ).toBe(false);
    expect(
      validatePiece({
        type: "not-a-piece",
        template: ["app"],
        props: {},
      }).success,
    ).toBe(false);
    expect(
      PieceSchema.safeParse({
        type: "not-a-piece",
        template: ["app"],
        props: {},
      }).success,
    ).toBe(false);
  });

  it("allows local guide sections on campaign pages", () => {
    const page = {
      title: "Campaign with a local guide",
      template: "campaign",
      sections: [
        {
          type: "local-guide-section",
          template: ["campaign"],
          props: { places: [] },
        },
      ],
    };

    expect(PageSchema.parse(page)).toEqual(page);
  });

  it("allows content sections on campaign pages", () => {
    const page = {
      title: "Campaign with a content section",
      template: "campaign",
      sections: [
        {
          type: "content-section",
          template: ["campaign"],
          props: { columns: ["Campaign introduction"] },
        },
      ],
    };

    expect(PageSchema.parse(page)).toEqual(page);
  });

  it("allows sections from different templates on the same page", () => {
    const page = {
      title: "Campaign with a product grid",
      template: "campaign",
      sections: [
        {
          type: "content-section",
          template: ["campaign"],
          props: { columns: ["Campaign introduction"] },
        },
        {
          type: "product-grid-section",
          template: ["product"],
          props: { items: [] },
        },
      ],
    };

    expect(PageSchema.parse(page)).toEqual(page);
  });
});
