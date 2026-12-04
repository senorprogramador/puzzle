import * as z from "zod/v4";

export const SerializableActionSchema = z.strictObject({
  label: z.string(),
  href: z.string().optional(),
  target: z.enum(["_self", "_blank"]).optional(),
  rel: z.string().optional(),
  variant: z
    .enum(["primary", "secondary", "tertiary", "outline", "ghost"])
    .optional(),
});

export type SerializableAction = z.infer<typeof SerializableActionSchema>;
