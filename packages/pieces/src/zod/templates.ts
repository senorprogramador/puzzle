import * as z from "zod/v4";

export const TemplateSchema = z.enum([
  "restaurant",
  "accommodation",
  "saas",
  "product",
  "store",
  "agency",
  "business",
  "portfolio",
  "blog",
  "content",
  "dashboard",
  "app",
  "campaign",
  "event",
  "print-shop",
  "general",
]);

export type Template = z.infer<typeof TemplateSchema>;
