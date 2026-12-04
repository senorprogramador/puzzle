"use client";

import { useId, useMemo, useState } from "react";

import {
  Card,
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateTitle,
  TextInput,
  ToggleGroup,
} from "@puzzle-ui/ui";

import { piecePreviewRegistry } from "../../library/registry/preview-registry";
import type {
  PieceLibrarySelection,
  PiecePreviewDefinition,
  PiecesLibraryProps,
} from "../../library/types";
import {
  getPieceDefinition,
  getPieceTemplates,
  getPieceTypes,
  TemplateSchema,
  type PieceDefinition,
  type PieceType,
  type Template,
} from "../../zod";

import "./pieces-library.css";

type ActiveTemplate = Template | "all" | null;

type LibraryPiece = Readonly<{
  type: PieceType;
  definition: PieceDefinition;
  templates: readonly Template[];
  preview: PiecePreviewDefinition;
}>;

const libraryPieces: readonly LibraryPiece[] = getPieceTypes().map((type) => ({
  type,
  definition: getPieceDefinition(type),
  templates: getPieceTemplates(type),
  preview: piecePreviewRegistry[type],
}));

const isFullSectionPiece = (type: PieceType) =>
  type === "hero" ||
  type.endsWith("-hero") ||
  type.endsWith("-section");

const templates: readonly Template[] = TemplateSchema.options;

const getTemplateLabel = (template: Template) => {
  if (template === "saas") {
    return "SaaS";
  }

  return template
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const normalizeSearchText = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const getInitialTemplate = (initialTemplate: Template | undefined) => {
  if (initialTemplate === undefined) {
    return "all";
  }

  const parsedTemplate = TemplateSchema.safeParse(initialTemplate);

  return parsedTemplate.success ? parsedTemplate.data : null;
};

const PiecesLibrary = ({
  initialTemplate,
  requiredTemplate,
  sectionsOnly = false,
  onChange,
  className,
}: PiecesLibraryProps) => {
  const id = useId();
  const [activeTemplate, setActiveTemplate] = useState<ActiveTemplate>(() =>
    getInitialTemplate(initialTemplate),
  );
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<PieceType>();
  const normalizedSearch = normalizeSearchText(search);

  const visiblePieces = useMemo(() => {
    if (activeTemplate === null) {
      return [];
    }

    return libraryPieces.filter((piece) => {
      const matchesSections =
        !sectionsOnly || isFullSectionPiece(piece.type);
      const matchesTemplate =
        activeTemplate === "all" || piece.templates.includes(activeTemplate);
      const matchesRequiredTemplate =
        requiredTemplate === undefined ||
        piece.templates.includes(requiredTemplate);
      const matchesSearch =
        normalizedSearch.length === 0 ||
        normalizeSearchText(piece.preview.name).includes(normalizedSearch) ||
        normalizeSearchText(piece.type).includes(normalizedSearch);

      return (
        matchesSections &&
        matchesTemplate &&
        matchesRequiredTemplate &&
        matchesSearch
      );
    });
  }, [activeTemplate, normalizedSearch, requiredTemplate, sectionsOnly]);

  const handleTemplateChange = (value: string | undefined) => {
    if (value === "all") {
      setActiveTemplate("all");
      return;
    }

    const parsedTemplate = TemplateSchema.safeParse(value);

    if (parsedTemplate.success) {
      setActiveTemplate(parsedTemplate.data);
    }
  };

  const selectPiece = (piece: LibraryPiece) => {
    const template =
      requiredTemplate ??
      (activeTemplate === "all" ? piece.templates[0] : activeTemplate);

    if (template === undefined || template === null) {
      return;
    }

    setSelectedType(piece.type);

    const selection: PieceLibrarySelection = {
      type: piece.type,
      template,
      definition: piece.definition,
    };

    onChange?.(selection);
  };

  const templateValue =
    activeTemplate === null ? undefined : activeTemplate;
  const searchId = `${id}-search`;

  return (
    <section
      className={`puzzle-pieces-library ${className ?? ""}`.trim()}
      aria-label="Pieces library"
    >
      <div className="puzzle-pieces-library__filters">
        <label className="puzzle-pieces-library__search-label" htmlFor={searchId}>
          Search pieces
        </label>
        <TextInput
          id={searchId}
          type="search"
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
          placeholder="Search by name or type"
          autoComplete="off"
        />
        <ToggleGroup
          type="single"
          value={templateValue}
          onValueChange={handleTemplateChange}
          size="sm"
          spacing="var(--puzzle-space-2, 0.5rem)"
          required
          aria-label="Filter pieces by template"
          className="puzzle-pieces-library__templates"
        >
          <ToggleGroup.Item value="all">All</ToggleGroup.Item>
          {templates.map((template) => (
            <ToggleGroup.Item key={template} value={template}>
              {getTemplateLabel(template)}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup>
      </div>

      {activeTemplate === null ? (
        <EmptyState
          className="puzzle-pieces-library__empty"
          variant="outlined"
          role="status"
        >
          <EmptyStateHeader>
            <EmptyStateTitle>Unsupported template</EmptyStateTitle>
            <EmptyStateDescription>
              The requested template is not available. Choose All or a
              supported template to browse pieces.
            </EmptyStateDescription>
          </EmptyStateHeader>
        </EmptyState>
      ) : visiblePieces.length === 0 ? (
        <EmptyState
          className="puzzle-pieces-library__empty"
          variant="outlined"
          role="status"
        >
          <EmptyStateHeader>
            <EmptyStateTitle>No pieces found</EmptyStateTitle>
            <EmptyStateDescription>
              {normalizedSearch
                ? "Try another search term or template."
                : "There are no pieces available for this template."}
            </EmptyStateDescription>
          </EmptyStateHeader>
        </EmptyState>
      ) : (
        <ul className="puzzle-pieces-library__grid">
          {visiblePieces.map((piece) => {
            const isSelected = selectedType === piece.type;

            return (
              <li key={piece.type}>
                <Card
                  as="article"
                  size="sm"
                  className="puzzle-pieces-library__card"
                  data-piece-type={piece.type}
                  data-selected={isSelected ? "true" : undefined}
                >
                  <div
                    className="puzzle-pieces-library__preview"
                    data-piece-preview=""
                    inert
                    aria-hidden="true"
                    onClickCapture={(event) => event.stopPropagation()}
                  >
                    <div className="puzzle-pieces-library__preview-content">
                      {piece.preview.renderPreview()}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="puzzle-pieces-library__select"
                    aria-label={`Select ${piece.preview.name} (${piece.type})`}
                    aria-pressed={isSelected}
                    onClick={() => selectPiece(piece)}
                  >
                    <span className="puzzle-pieces-library__name">
                      {piece.preview.name}
                    </span>
                    <span className="puzzle-pieces-library__type">
                      {piece.type}
                    </span>
                    {piece.preview.description ? (
                      <span className="puzzle-pieces-library__description">
                        {piece.preview.description}
                      </span>
                    ) : null}
                  </button>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export { PiecesLibrary };
