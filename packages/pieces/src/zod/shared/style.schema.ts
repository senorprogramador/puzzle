import * as z from "zod/v4";

const styleValue = z.union([z.string(), z.number()]);

export const SerializableStyleSchema = z.strictObject({
  color: z.string().optional(),
  backgroundColor: z.string().optional(),
  borderColor: z.string().optional(),
  borderRadius: styleValue.optional(),
  padding: styleValue.optional(),
  paddingBlock: styleValue.optional(),
  paddingInline: styleValue.optional(),
  margin: styleValue.optional(),
  marginBlock: styleValue.optional(),
  marginInline: styleValue.optional(),
  width: styleValue.optional(),
  maxWidth: styleValue.optional(),
  minHeight: styleValue.optional(),
  textAlign: z.enum(["left", "center", "right", "justify"]).optional(),
});

export type SerializableStyle = z.infer<typeof SerializableStyleSchema>;
