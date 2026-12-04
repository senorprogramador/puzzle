import type { ReactNode } from "react";

import type { PieceDefinition, PieceType, Template } from "../zod";

export type PieceLibrarySelection = Readonly<{
  type: PieceType;
  template: Template;
  definition: PieceDefinition;
}>;

export type PiecesLibraryProps = Readonly<{
  initialTemplate?: Template;
  requiredTemplate?: Template;
  sectionsOnly?: boolean;
  onChange?: (selection: PieceLibrarySelection) => void;
  className?: string;
}>;

export type PiecePreviewDefinition = Readonly<{
  type: PieceType;
  name: string;
  description?: string;
  previewProps?: unknown;
  renderPreview: () => ReactNode;
}>;

export type PiecePreviewRegistry = Readonly<{
  [TType in PieceType]: PiecePreviewDefinition & Readonly<{ type: TType }>;
}>;
