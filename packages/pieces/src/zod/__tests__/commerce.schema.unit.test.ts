import { describe, expect, it } from "vitest";

import {
  AvailabilitySearchSectionDefinition,
  ProductGridSectionDefinition,
  commercePieceDefinitions,
  commercePieceSchemas,
} from "../components/commerce.schema";

const minimalProps: Record<string, Record<string, unknown>> = {
  "product-grid-section": { items: [] },
  "gift-voucher-section": { vouchers: [] },
  "categories-section": { items: [] },
  "product-gallery-section": { images: [] },
  "cart-summary-section": { items: [] },
  "product-details-section": {
    product: { id: "product-1", name: "Product" },
  },
  "booking-section": {},
  "availability-search-section": {},
  "rate-plans-section": { plans: [] },
  "stay-summary-section": {
    accommodation: { name: "Stay" },
    checkIn: null,
    checkOut: null,
    guests: { adults: 2, children: 0 },
    total: { amount: 0, currency: "USD" },
  },
  "dietary-information": {},
  "dish-card": {
    dish: {
      id: "dish-1",
      name: "Dish",
      price: { amount: 12, currency: "USD" },
    },
  },
  "restaurant-menu-section": { menus: [] },
  "table-reservation-section": {},
  "commerce-benefits-section": { items: [] },
  "checkout-section": {},
  "payment-method-selector": { methods: [] },
  "availability-calendar": { availability: [] },
  "availability-manager": { resources: [] },
};

const definitions = Object.values(commercePieceDefinitions);

describe("Commerce Piece schemas", () => {
  commercePieceSchemas.forEach((schema, index) => {
    const definition = definitions[index]!;

    it(`round-trips the minimal ${definition.type} config`, () => {
      const config = {
        type: definition.type,
        template: [definition.template[0]],
        props: minimalProps[definition.type],
      };
      const roundTripped = JSON.parse(JSON.stringify(config));
      const parsed = schema.parse(roundTripped);

      expect(parsed).toEqual(config);
      expect(parsed.type).toBe(definition.type);
      expect(parsed.template).toEqual(config.template);
    });
  });

  it("rejects runtime callbacks from the availability search config", () => {
    expect(() =>
      AvailabilitySearchSectionDefinition.schema.parse({
        type: "availability-search-section",
        template: ["accommodation"],
        props: { onSubmit: () => undefined },
      }),
    ).toThrow();
  });

  it("rejects unsupported nested product fields", () => {
    expect(() =>
      ProductGridSectionDefinition.schema.parse({
        type: "product-grid-section",
        template: ["product"],
        props: {
          items: [
            {
              id: "product-1",
              name: "Product",
              price: { amount: 10, currency: "USD" },
              unexpected: true,
            },
          ],
        },
      }),
    ).toThrow();
  });
});
