import * as z from "zod/v4";

import { PieceSchema } from "./piece-registry";
import { TemplateSchema } from "../templates";

export const PageSchema = z
  .strictObject({
    id: z.string().optional(),
    title: z.string(),
    template: TemplateSchema,
    sections: z.array(PieceSchema),
  })
  .superRefine((page, context) => {
    page.sections.forEach((section, index) => {
      if (!section.template.some((template) => template === page.template)) {
        context.addIssue({
          code: "custom",
          message: `Section ${index} does not support the page template "${page.template}".`,
          path: ["sections", index, "template"],
        });
      }
    });
  });

export type PageConfig = z.infer<typeof PageSchema>;

export const validatePage = (value: unknown) => PageSchema.safeParse(value);
