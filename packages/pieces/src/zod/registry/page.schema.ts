import * as z from "zod/v4";

import { PieceSchema } from "./piece-registry";
import { TemplateSchema } from "../templates";

export const PageSchema = z.strictObject({
  id: z.string().optional(),
  title: z.string(),
  template: TemplateSchema,
  sections: z.array(PieceSchema),
});

export type PageConfig = z.infer<typeof PageSchema>;

export const validatePage = (value: unknown) => PageSchema.safeParse(value);
