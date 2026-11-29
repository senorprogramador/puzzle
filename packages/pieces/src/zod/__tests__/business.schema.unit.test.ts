import { describe, expect, it } from "vitest";

import {
  businessPieceDefinitions,
  businessPieceSchemas,
} from "../components/business.schema";

const minimalProps: Record<
  keyof typeof businessPieceDefinitions,
  Record<string, unknown>
> = {
  "about-section": {
    story: {
      description: "Our story",
      image: { alt: "The business" },
    },
    stats: [{ id: "years", label: "Years", value: 12 }],
  },
  "accommodation-details-section": {
    accommodation: {
      name: "Garden suite",
      capacity: 2,
      sleepingArrangements: [
        { id: "bed", name: "King bed", description: "One king bed" },
      ],
    },
    facilities: "Private garden",
  },
  "accommodation-overview-section": {
    items: [
      {
        id: "garden-suite",
        name: "Garden suite",
        price: { amount: 180, currency: "EUR" },
        highlights: [{ id: "garden", label: "Private garden" }],
      },
    ],
  },
  "amenity-list-section": {
    categories: [
      {
        id: "comfort",
        name: "Comfort",
        items: [{ id: "wifi", label: "Wi-Fi", icon: "wifi" }],
      },
    ],
  },
  "awards-section": {
    items: [
      {
        id: "award-2025",
        title: "Best stay",
        organization: "Travel Awards",
        year: 2025,
      },
    ],
  },
  "careers-section": {
    positions: [
      {
        id: "designer",
        title: "Product designer",
        description: "Design useful things",
      },
    ],
    benefits: [{ id: "flex", title: "Flexible work" }],
  },
  "case-studies-section": {
    items: [
      {
        id: "redesign",
        title: "A successful redesign",
        beforeAfter: {
          before: { alt: "Before" },
          after: { src: "/after.jpg", alt: "After" },
        },
      },
    ],
  },
  "contact-form": {
    fields: [
      {
        id: "topic",
        name: "topic",
        type: "select",
        label: "Topic",
        options: [{ value: "general", label: "General inquiry" }],
      },
    ],
    value: { topic: "general", subscribe: false },
    consent: { label: "I agree to the privacy policy" },
  },
  "contact-section": {
    details: [{ id: "email", label: "Email", value: "hello@example.com" }],
    departments: [
      {
        id: "sales",
        name: "Sales",
        contacts: [{ id: "alex", name: "Alex", email: "alex@example.com" }],
      },
    ],
  },
  "host-profile-section": {
    host: {
      id: "host",
      name: "Alex",
      role: "Host",
      languages: ["English"],
      contactAction: { label: "Contact Alex", href: "/contact" },
    },
  },
  "house-rules-section": {
    categories: [
      {
        id: "arrival",
        title: "Arrival",
        rules: [{ id: "check-in", label: "Check-in", value: "After 3 pm" }],
      },
    ],
  },
  "location-section": {
    locations: [
      {
        id: "main",
        name: "Main office",
        coordinates: { latitude: 52.37, longitude: 4.9 },
        image: { src: "/office.jpg", alt: "Office exterior" },
      },
    ],
  },
  "opening-hours-section": {
    openingHours: {
      days: [
        {
          day: "monday",
          intervals: [{ opensAt: "09:00", closesAt: "17:00" }],
        },
      ],
      exceptions: [
        {
          id: "holiday",
          label: "Holiday hours",
          startDate: "2025-12-25",
          endDate: "2025-12-25",
          intervals: [],
        },
      ],
    },
  },
  "partners-section": {
    items: [
      {
        id: "puzzle",
        name: "Puzzle",
        image: { src: "/logo.svg", alt: "Puzzle logo" },
      },
    ],
  },
  "service-options-section": {
    services: [
      {
        id: "breakfast",
        title: "Breakfast",
        inclusion: "optional",
        price: "€15 per guest",
      },
    ],
  },
  "services-section": {
    items: [
      {
        id: "consulting",
        title: "Consulting",
        pricing: "From €100",
        action: { label: "Learn more", href: "/services/consulting" },
      },
    ],
  },
  "team-section": {
    departments: [
      {
        id: "design",
        name: "Design",
        members: [{ id: "sam", name: "Sam", role: "Designer" }],
      },
    ],
  },
};

describe("business Piece schemas", () => {
  it("round-trips and validates a minimal config for every family schema", () => {
    const definitions = Object.values(businessPieceDefinitions);

    expect(businessPieceSchemas).toHaveLength(definitions.length);
    expect(businessPieceSchemas).toEqual(definitions.map(({ schema }) => schema));

    businessPieceSchemas.forEach((schema, index) => {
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
      businessPieceDefinitions["about-section"].schema.parse({
        type: "about-section",
        template: ["business"],
        props: { title: () => "Not serializable" },
      }),
    ).toThrow();

    expect(() =>
      businessPieceDefinitions["about-section"].schema.parse({
        type: "about-section",
        template: ["business"],
        props: {
          story: {
            description: [{ type: "component", name: "Button" }],
          },
        },
      }),
    ).toThrow();
  });
});
