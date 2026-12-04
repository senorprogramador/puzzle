import * as z from "zod/v4";

import {
  applicationPieceDefinitions,
  applicationPieceSchemas,
} from "../components/application.schema";
import {
  businessPieceDefinitions,
  businessPieceSchemas,
} from "../components/business.schema";
import {
  commercePieceDefinitions,
  commercePieceSchemas,
} from "../components/commerce.schema";
import {
  contentPieceDefinitions,
  contentPieceSchemas,
} from "../components/content.schema";
import {
  heroPieceDefinitions,
  heroPieceSchemas,
} from "../components/hero.schema";
import {
  marketingPieceDefinitions,
  marketingPieceSchemas,
} from "../components/marketing.schema";
import {
  mediaCmsPieceDefinitions,
  mediaCmsPieceSchemas,
} from "../components/media-cms.schema";
import { TemplateSchema, type Template } from "../templates";
import type { PieceEditorProps } from "../types";

type PieceRegistry = Readonly<
  typeof heroPieceDefinitions &
    typeof marketingPieceDefinitions &
    typeof commercePieceDefinitions &
    typeof businessPieceDefinitions &
    typeof contentPieceDefinitions &
    typeof applicationPieceDefinitions &
    typeof mediaCmsPieceDefinitions
>;

export const pieceRegistry: PieceRegistry = Object.freeze({
  ...heroPieceDefinitions,
  ...marketingPieceDefinitions,
  ...commercePieceDefinitions,
  ...businessPieceDefinitions,
  ...contentPieceDefinitions,
  ...applicationPieceDefinitions,
  ...mediaCmsPieceDefinitions,
});

export type PieceType = keyof typeof pieceRegistry;
type AnyPieceDefinition = (typeof pieceRegistry)[PieceType];

const pieceSchemaOptions = [
  ...heroPieceSchemas,
  ...marketingPieceSchemas,
  ...commercePieceSchemas,
  ...businessPieceSchemas,
  ...contentPieceSchemas,
  ...applicationPieceSchemas,
  ...mediaCmsPieceSchemas,
] as const;

const registryDefinitionCount =
  Object.keys(heroPieceDefinitions).length +
  Object.keys(marketingPieceDefinitions).length +
  Object.keys(commercePieceDefinitions).length +
  Object.keys(businessPieceDefinitions).length +
  Object.keys(contentPieceDefinitions).length +
  Object.keys(applicationPieceDefinitions).length +
  Object.keys(mediaCmsPieceDefinitions).length;

if (Object.keys(pieceRegistry).length !== registryDefinitionCount) {
  throw new Error("Piece registry contains duplicate type identifiers.");
}

if (pieceSchemaOptions.length !== registryDefinitionCount) {
  throw new Error("Piece registry schema options do not match its definitions.");
}

export const PieceSchema = z.discriminatedUnion("type", pieceSchemaOptions);
export type PieceConfig = z.infer<typeof PieceSchema>;
export type PieceEditorPropsFor<TType extends PieceType> = PieceEditorProps<
  Extract<PieceConfig, { type: TType }>
>;

const pieceTypes = Object.freeze(
  Object.keys(pieceRegistry) as PieceType[],
);

const pieceDefinitions = Object.values(pieceRegistry);

const piecesByTemplate = Object.freeze(
  Object.fromEntries(
    TemplateSchema.options.map((template) => [
      template,
      Object.freeze(
        pieceDefinitions.filter((definition) =>
          definition.template.some(
            (supportedTemplate) => supportedTemplate === template,
          ),
        ),
      ),
    ]),
  ) as Record<Template, readonly AnyPieceDefinition[]>,
);

export function getPieceDefinition<TType extends PieceType>(
  type: TType,
): (typeof pieceRegistry)[TType];
export function getPieceDefinition(
  type: string,
): AnyPieceDefinition | undefined;
export function getPieceDefinition(type: string) {
  return isPieceType(type) ? pieceRegistry[type] : undefined;
}

export const getPieceTypes = (): readonly PieceType[] => pieceTypes;

export const getPiecesByTemplate = (
  template: Template,
): readonly AnyPieceDefinition[] => piecesByTemplate[template];

export function getPieceTemplates<TType extends PieceType>(
  type: TType,
): (typeof pieceRegistry)[TType]["template"];
export function getPieceTemplates(type: string): readonly Template[] | undefined;
export function getPieceTemplates(type: string) {
  return getPieceDefinition(type)?.template;
}

export const isPieceType = (value: unknown): value is PieceType =>
  typeof value === "string" &&
  Object.prototype.hasOwnProperty.call(pieceRegistry, value);

export const validatePiece = (value: unknown) => PieceSchema.safeParse(value);
