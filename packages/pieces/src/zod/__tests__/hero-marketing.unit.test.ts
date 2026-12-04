import { describe, expect, it } from "vitest";

import {
  heroPieceDefinitions,
  heroPieceSchemas,
} from "../components/hero.schema";
import {
  marketingPieceDefinitions,
  marketingPieceSchemas,
} from "../components/marketing.schema";

const heroFixtures = [
  { type: "hero", template: ["general"], props: {} },
  { type: "split-hero", template: ["saas"], props: {} },
  { type: "asymmetric-hero", template: ["agency"], props: {} },
  { type: "centered-hero", template: ["campaign"], props: {} },
  { type: "full-screen-hero", template: ["accommodation"], props: {} },
  {
    type: "video-hero",
    template: ["campaign"],
    props: { backgroundVideo: { src: "/intro.mp4" } },
  },
  {
    type: "image-hero",
    template: ["campaign"],
    props: { backgroundImage: "/campaign.jpg" },
  },
  { type: "minimal-hero", template: ["portfolio"], props: {} },
  { type: "agency-hero", template: ["agency"], props: {} },
  { type: "restaurant-hero", template: ["restaurant"], props: {} },
  { type: "dashboard-welcome-hero", template: ["dashboard"], props: {} },
  { type: "campaign-hero", template: ["campaign"], props: {} },
  { type: "coming-soon-hero", template: ["event"], props: {} },
  { type: "search-hero", template: ["store"], props: {} },
] as const;

const marketingFixtures = [
  { type: "announcement-section", template: ["campaign"], props: {} },
  {
    type: "logo-cloud-section",
    template: ["business"],
    props: { logos: [] },
  },
  { type: "features-section", template: ["saas"], props: { items: [] } },
  {
    type: "product-showcase-section",
    template: ["product"],
    props: { items: [] },
  },
  {
    type: "integrations-section",
    template: ["saas"],
    props: { items: [] },
  },
  { type: "use-cases-section", template: ["business"], props: { items: [] } },
  { type: "security-section", template: ["saas"], props: { items: [] } },
  { type: "pricing-section", template: ["saas"], props: { plans: [] } },
  {
    type: "code-showcase-section",
    template: ["app"],
    props: { items: [] },
  },
  { type: "roadmap-section", template: ["product"], props: { items: [] } },
  { type: "benefits-section", template: ["business"], props: { items: [] } },
  { type: "stats-section", template: ["dashboard"], props: { items: [] } },
  {
    type: "testimonials-section",
    template: ["agency"],
    props: { items: [] },
  },
  {
    type: "guest-reviews-section",
    template: ["restaurant"],
    props: { reviews: [] },
  },
  { type: "cta-section", template: ["campaign"], props: {} },
  { type: "faq-section", template: ["content"], props: { items: [] } },
  {
    type: "how-it-works-section",
    template: ["app"],
    props: { steps: [] },
  },
  { type: "waitlist-section", template: ["event"], props: {} },
  {
    type: "comparison-section",
    template: ["product"],
    props: { options: [], features: [] },
  },
] as const;

const assertRoundTrips = (
  schemas: readonly { parse: (value: unknown) => unknown }[],
  fixtures: readonly {
    type: string;
    template: readonly string[];
    props: object;
  }[],
) => {
  expect(schemas).toHaveLength(fixtures.length);

  schemas.forEach((schema, index) => {
    const config = fixtures[index]!;
    const restored = JSON.parse(JSON.stringify(config)) as unknown;
    const parsed = schema.parse(restored) as {
      type: string;
      template: readonly string[];
    };

    expect(parsed).toEqual(config);
    expect(parsed.type).toBe(config.type);
    expect(parsed.template).toEqual(config.template);
  });
};

describe("Hero and marketing Piece schemas", () => {
  it("round-trips the minimal config for each Hero schema tuple entry", () => {
    expect(Object.keys(heroPieceDefinitions)).toEqual(
      heroFixtures.map(({ type }) => type),
    );
    assertRoundTrips(heroPieceSchemas, heroFixtures);
  });

  it("accepts the medium overlay in every Hero schema", () => {
    heroPieceSchemas.forEach((schema, index) => {
      const config = heroFixtures[index]!;
      const withMediumOverlay = {
        ...config,
        props: { ...config.props, overlay: "medium" },
      };

      expect(schema.parse(withMediumOverlay)).toEqual(withMediumOverlay);
    });
  });

  it("round-trips the minimal config for each marketing schema tuple entry", () => {
    expect(Object.keys(marketingPieceDefinitions)).toEqual(
      marketingFixtures.map(({ type }) => type),
    );
    assertRoundTrips(marketingPieceSchemas, marketingFixtures);
  });

  it("rejects runtime callbacks nested in Hero props", () => {
    expect(() =>
      heroPieceDefinitions["video-hero"].schema.parse({
        type: "video-hero",
        template: ["campaign"],
        props: {
          backgroundVideo: {
            src: "/intro.mp4",
            onPlayback: () => undefined,
          },
        },
      }),
    ).toThrow();
  });

  it("rejects runtime callbacks nested in marketing action data", () => {
    expect(() =>
      marketingPieceDefinitions["pricing-section"].schema.parse({
        type: "pricing-section",
        template: ["saas"],
        props: {
          plans: [
            {
              id: "starter",
              name: "Starter",
              cta: {
                label: "Choose plan",
                onClick: () => undefined,
              },
            },
          ],
        },
      }),
    ).toThrow();
  });
});
