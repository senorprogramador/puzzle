import * as z from "zod/v4";

import {
  isSerializableJsonValue,
  withSerializableJsonInput,
} from "./serializability";
import { TemplateSchema, type Template } from "./templates";

export type NonEmptyReadonlyArray<T> = readonly [T, ...T[]];

export type PieceDefinitionInput<
  TType extends string = string,
  TTemplate extends NonEmptyReadonlyArray<Template> =
    NonEmptyReadonlyArray<Template>,
  TProps extends z.ZodObject = z.ZodObject,
> = Readonly<{
  type: TType;
  template: TTemplate;
  props: TProps;
}>;

export type PieceDefinition<
  TType extends string = string,
  TTemplate extends NonEmptyReadonlyArray<Template> =
    NonEmptyReadonlyArray<Template>,
  TProps extends z.ZodObject = z.ZodObject,
> = PieceDefinitionInput<TType, TTemplate, TProps> &
  Readonly<{
    schema: z.ZodType;
  }>;

export type PieceEditorProps<TValue> = Readonly<{
  value?: TValue;
  onChange?: (value: TValue) => void;
}>;

export const definePiece = <
  const TType extends string,
  const TTemplate extends NonEmptyReadonlyArray<Template>,
  TProps extends z.ZodObject,
>(
  definition: PieceDefinitionInput<TType, TTemplate, TProps>,
) => {
  const templates = Object.freeze(definition.template);
  // Zod's generic strict() widens its output type but preserves the declared shape at runtime.
  const props = definition.props.strict() as unknown as z.ZodType<
    z.output<TProps>
  >;
  const serializableProps = withSerializableJsonInput(
    props,
    "Piece props must contain JSON-serializable values only.",
  );
  const templateSchema = z
    .array(TemplateSchema)
    .min(1)
    .refine(
      (value): value is TTemplate[number][] =>
        value.every((template) =>
          templates.some((supportedTemplate) => supportedTemplate === template),
        ),
      "Template must be supported by this Piece.",
    )
    .superRefine((value, context) => {
      if (new Set(value).size !== value.length) {
        context.addIssue({
          code: "custom",
          message: "Template values must not contain duplicates.",
        });
      }
    });

  const schema = z.strictObject({
    type: z.literal(definition.type),
    template: templateSchema,
    props: serializableProps,
  }).superRefine((value, context) => {
    if (!isSerializableJsonValue(value)) {
      context.addIssue({
        code: "custom",
        message: "Piece configurations must contain JSON-serializable values only.",
      });
    }
  });

  return Object.freeze({
    ...definition,
    template: templates,
    schema,
  });
};
