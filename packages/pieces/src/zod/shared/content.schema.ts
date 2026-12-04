import * as z from "zod/v4";

import { withSerializableJsonInput } from "../serializability";

export type SerializableContentNode =
  | { type: "text"; text: string }
  | {
      type: "paragraph";
      children: SerializableContentNode[];
    }
  | {
      type: "heading";
      level: 1 | 2 | 3 | 4 | 5 | 6;
      children: SerializableContentNode[];
    }
  | {
      type: "link";
      href: string;
      children: SerializableContentNode[];
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "list";
      ordered?: boolean;
      items: SerializableContentNode[][];
    };

const SerializableContentNodeSchema: z.ZodType<SerializableContentNode> =
  z.lazy(() =>
    z.discriminatedUnion("type", [
      z.strictObject({
        type: z.literal("text"),
        text: z.string(),
      }),
      z.strictObject({
        type: z.literal("paragraph"),
        children: z.array(SerializableContentNodeSchema),
      }),
      z.strictObject({
        type: z.literal("heading"),
        level: z.union([
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
        ]),
        children: z.array(SerializableContentNodeSchema),
      }),
      z.strictObject({
        type: z.literal("link"),
        href: z.string(),
        children: z.array(SerializableContentNodeSchema),
      }),
      z.strictObject({
        type: z.literal("image"),
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
      }),
      z.strictObject({
        type: z.literal("list"),
        ordered: z.boolean().optional(),
        items: z.array(z.array(SerializableContentNodeSchema)),
      }),
    ]),
  );

export const SerializableContentSchema = withSerializableJsonInput(
  SerializableContentNodeSchema,
  "Serializable content must contain JSON-serializable values only.",
);

export const SerializableTextContentSchema = z.union([
  z.string(),
  z.array(SerializableContentSchema),
]);

export type SerializableTextContent = z.infer<
  typeof SerializableTextContentSchema
>;
