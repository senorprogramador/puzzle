import * as z from "zod/v4";

export const SerializableImageSchema = z.strictObject({
  src: z.string(),
  alt: z.string(),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  caption: z.string().optional(),
});

export const SerializableVideoSchema = z.strictObject({
  src: z.string(),
  poster: z.string().optional(),
  caption: z.string().optional(),
});

export const SerializableMediaSchema = z.discriminatedUnion("type", [
  z.strictObject({
    type: z.literal("image"),
    image: SerializableImageSchema,
  }),
  z.strictObject({
    type: z.literal("video"),
    video: SerializableVideoSchema,
  }),
]);

export type SerializableImage = z.infer<typeof SerializableImageSchema>;
export type SerializableVideo = z.infer<typeof SerializableVideoSchema>;
export type SerializableMedia = z.infer<typeof SerializableMediaSchema>;
