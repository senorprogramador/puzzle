import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PiecesLibrary } from "../../components/library";
import { piecePreviewRegistry } from "../registry/preview-registry";
import {
  getPieceDefinition,
  getPieceTemplates,
  getPieceTypes,
  TemplateSchema,
  type Template,
} from "../../zod";

const normalize = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const getCardTypes = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>("[data-piece-type]"),
    (card) => card.dataset.pieceType,
  )
    .filter((type): type is string => type !== undefined)
    .sort();

const isFullSectionPieceType = (type: string) =>
  type === "hero" ||
  type.endsWith("-hero") ||
  type.endsWith("-section");

const supportsTemplate = (type: string, template: Template) =>
  getPieceTemplates(type as string)?.includes(template) ?? false;

const getTypesForTemplate = (template: Template) =>
  getPieceTypes().filter((type) => supportsTemplate(type, template));

const getFullSectionTypesForTemplate = (template: Template) =>
  getTypesForTemplate(template).filter(isFullSectionPieceType);

const getTypesForSearch = (query: string) => {
  const normalizedQuery = normalize(query);

  return getPieceTypes()
    .filter(
      (type) =>
        normalize(piecePreviewRegistry[type].name).includes(normalizedQuery) ||
        normalize(type).includes(normalizedQuery),
    )
    .sort();
};

const getTemplateLabel = (template: Template) =>
  template === "saas"
    ? "SaaS"
    : template
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const getFirstSupportedTemplate = () => {
  const template = TemplateSchema.options.find((candidate) =>
    getPieceTypes().some((type) => supportsTemplate(type, candidate)),
  );

  if (template === undefined) {
    throw new Error("The Piece registry must include a supported template.");
  }

  return template;
};

const getFirstTypeForTemplate = (template: Template) => {
  const type = getPieceTypes().find((candidate) =>
    supportsTemplate(candidate, template),
  );

  if (type === undefined) {
    throw new Error(`The ${template} template must include a Piece.`);
  }

  return type;
};

describe("PiecesLibrary", () => {
  it("renders every canonical entry when no template is selected", () => {
    const { container } = render(<PiecesLibrary />);

    expect(getCardTypes(container)).toEqual([...getPieceTypes()].sort());
    expect(getCardTypes(container)).toHaveLength(131);
  });

  it("limits results to complete section Pieces when sectionsOnly is enabled", () => {
    const { container } = render(<PiecesLibrary sectionsOnly />);
    const visibleTypes = getCardTypes(container);
    const fullSectionTypes = getPieceTypes()
      .filter(isFullSectionPieceType)
      .sort();

    expect(visibleTypes).toEqual(fullSectionTypes);
    expect(visibleTypes).toContain("hero");
    expect(visibleTypes).toContain("split-hero");
    expect(visibleTypes).toContain("features-section");
    expect(visibleTypes).not.toContain("project-status-badge");
    expect(visibleTypes).not.toContain("dashboard-shell");
    expect(visibleTypes).not.toContain("site-header");
  });

  it("only offers sections compatible with the required page template", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <PiecesLibrary
        initialTemplate="campaign"
        requiredTemplate="campaign"
        sectionsOnly
      />,
    );

    expect(getCardTypes(container)).toEqual(
      getFullSectionTypesForTemplate("campaign").sort(),
    );
    expect(getCardTypes(container)).toContain("content-section");

    await user.click(screen.getByRole("button", { name: "Content" }));

    expect(getCardTypes(container)).toEqual(
      getFullSectionTypesForTemplate("campaign")
        .filter((type) => supportsTemplate(type, "content"))
        .sort(),
    );
    expect(getCardTypes(container)).toContain("content-section");
  });

  it("selects compatible content sections using the required page template", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <PiecesLibrary
        initialTemplate="campaign"
        requiredTemplate="campaign"
        sectionsOnly
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Content" }));
    await user.click(
      screen.getByRole("button", {
        name: "Select Content section (content-section)",
      }),
    );

    expect(onChange).toHaveBeenCalledWith({
      type: "content-section",
      template: "campaign",
      definition: getPieceDefinition("content-section"),
    });
  });

  it("applies its initial template and switches back to All", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const { container } = render(<PiecesLibrary initialTemplate={template} />);

    expect(getCardTypes(container)).toEqual(getTypesForTemplate(template).sort());
    expect(
      screen.getByRole("button", { name: getTemplateLabel(template) }),
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "All" }));

    expect(getCardTypes(container)).toEqual([...getPieceTypes()].sort());
  });

  it("searches display names and Piece types case-insensitively after trimming", async () => {
    const user = userEvent.setup();
    const { container } = render(<PiecesLibrary />);
    const search = screen.getByRole("searchbox", { name: "Search pieces" });
    const type = getPieceTypes()[0];

    if (type === undefined) {
      throw new Error("The Piece registry must not be empty.");
    }

    const nameQuery = `  ${piecePreviewRegistry[type].name.toUpperCase()}  `;
    await user.type(search, nameQuery);
    expect(getCardTypes(container)).toEqual(getTypesForSearch(nameQuery));
    expect(getCardTypes(container)).toContain(type);

    const typeQuery = `  ${type.toUpperCase()}  `;
    await user.clear(search);
    await user.type(search, typeQuery);
    expect(getCardTypes(container)).toEqual(getTypesForSearch(typeQuery));
    expect(getCardTypes(container)).toContain(type);
  });

  it("combines template and search filters and restores template results when search clears", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const type = getFirstTypeForTemplate(template);
    const { container } = render(<PiecesLibrary initialTemplate={template} />);
    const search = screen.getByRole("searchbox", { name: "Search pieces" });
    const query = ` ${type.toUpperCase()} `;

    await user.type(search, query);

    const expectedFilteredTypes = getTypesForTemplate(template).filter(
      (candidate) => getTypesForSearch(query).includes(candidate),
    );
    expect(getCardTypes(container)).toEqual(expectedFilteredTypes.sort());
    expect(getCardTypes(container)).toContain(type);

    await user.clear(search);

    expect(getCardTypes(container)).toEqual(getTypesForTemplate(template).sort());
  });

  it("announces empty search results", async () => {
    const user = userEvent.setup();
    render(<PiecesLibrary />);

    await user.type(
      screen.getByRole("searchbox", { name: "Search pieces" }),
      "zzqvnotarealpiece",
    );

    expect(screen.getByRole("status")).toHaveTextContent("No pieces found");
    expect(
      screen.queryByRole("button", { name: /^Select / }),
    ).not.toBeInTheDocument();
  });

  it("safely handles a runtime-invalid initial template and recovers with All", async () => {
    const user = userEvent.setup();
    const invalidTemplate = "not-a-supported-template" as Template;
    const { container } = render(
      <PiecesLibrary initialTemplate={invalidTemplate} />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Unsupported template");
    expect(getCardTypes(container)).toEqual([]);

    await user.click(screen.getByRole("button", { name: "All" }));

    expect(getCardTypes(container)).toEqual([...getPieceTypes()].sort());
  });

  it("reports one selection with its canonical type, template, and definition", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const type = getFirstTypeForTemplate(template);
    const onChange = vi.fn();
    render(<PiecesLibrary initialTemplate={template} onChange={onChange} />);

    await user.click(
      screen.getByRole("button", {
        name: `Select ${piecePreviewRegistry[type].name} (${type})`,
      }),
    );

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      type,
      template,
      definition: getPieceDefinition(type),
    });
  });

  it("does not report changes from filtering, search, or preview clicks", async () => {
    const user = userEvent.setup();
    const template = getFirstSupportedTemplate();
    const otherTemplate = TemplateSchema.options.find(
      (candidate) => candidate !== template,
    );

    if (otherTemplate === undefined) {
      throw new Error("The template registry must include multiple templates.");
    }

    const type = getFirstTypeForTemplate(template);
    const onChange = vi.fn();
    const { container } = render(
      <PiecesLibrary initialTemplate={template} onChange={onChange} />,
    );
    const search = screen.getByRole("searchbox", { name: "Search pieces" });

    await user.click(
      screen.getByRole("button", { name: getTemplateLabel(otherTemplate) }),
    );
    await user.click(
      screen.getByRole("button", { name: getTemplateLabel(template) }),
    );
    await user.type(search, type);

    const preview = container.querySelector<HTMLElement>(
      `[data-piece-type="${type}"] [data-piece-preview]`,
    );
    expect(preview).not.toBeNull();
    fireEvent.click(preview!);

    expect(onChange).not.toHaveBeenCalled();
  });
});
