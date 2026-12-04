import { describe, expect, it } from "vitest";

import { createThemeVariables } from "./create-theme-variables";

describe("createThemeVariables", () => {
  it("generates the base font-family aliases", () => {
    const variables = createThemeVariables();

    expect(variables["--puzzle-font-family-body"]).toBe(
      variables["--puzzle-font-body"],
    );

    expect(variables["--puzzle-font-family-heading"]).toBe(
      variables["--puzzle-font-heading"],
    );

    expect(variables["--puzzle-font-family-accent"]).toBe(
      variables["--puzzle-font-accent"],
    );
  });

  it("uses custom font configuration for both variable names", () => {
    const variables = createThemeVariables({
      body: {
        family: "Inter",
      },
    });

    expect(variables["--puzzle-font-family-body"]).toBe(
      variables["--puzzle-font-body"],
    );

    expect(variables["--puzzle-font-family-body"]).toContain('"Inter"');
  });

  it("provides dark-mode shadows for every elevation level", () => {
    const variables = createThemeVariables();
    const elevationLevels = [1, 2, 3, 4, 6, 8, 12, 16, 24];

    for (const level of elevationLevels) {
      const elevation = variables[`--puzzle-elevation-${level}`];

      expect(elevation).toContain("light-dark(");
      expect(elevation).toContain("rgb(255 255 255 /");
    }
  });

  it("supports the button border-radius token and its default", () => {
    const defaultVariables = createThemeVariables();
    const overriddenVariables = createThemeVariables(undefined, {
      button: {
        borderRadius: "9999px",
        gap: "12px",
        paddingX: "16px",
        paddingY: "4px",
      },
    });

    expect(defaultVariables["--puzzle-button-border-radius"]).toBe(
      "var(--puzzle-radius-md, 0.375rem)",
    );
    expect(defaultVariables["--puzzle-button-gap"]).toBe(
      "var(--puzzle-space-2, 0.5rem)",
    );
    expect(defaultVariables["--puzzle-button-padding-x"]).toBe("unset");
    expect(defaultVariables["--puzzle-button-padding-y"]).toBe("0");
    expect(overriddenVariables["--puzzle-button-border-radius"]).toBe(
      "9999px",
    );
    expect(overriddenVariables["--puzzle-button-gap"]).toBe("12px");
    expect(overriddenVariables["--puzzle-button-padding-x"]).toBe("16px");
    expect(overriddenVariables["--puzzle-button-padding-y"]).toBe("4px");
  });

  it("supports card and dialog shape and spacing tokens", () => {
    const defaultVariables = createThemeVariables();
    const overriddenVariables = createThemeVariables(undefined, {
      card: {
        borderRadius: "18px",
        gap: "10px",
        paddingX: "20px",
        paddingY: "8px",
      },
      dialog: {
        borderRadius: "24px",
        gap: "12px",
        paddingX: "28px",
        paddingY: "14px",
      },
    });

    expect(defaultVariables["--puzzle-card-border-radius"]).toBe("unset");
    expect(defaultVariables["--puzzle-card-gap"]).toBe("unset");
    expect(defaultVariables["--puzzle-card-padding-x"]).toBe("unset");
    expect(defaultVariables["--puzzle-card-padding-y"]).toBe("unset");
    expect(defaultVariables["--puzzle-dialog-border-radius"]).toBe(
      "var(--puzzle-radius-lg, 1rem)",
    );
    expect(defaultVariables["--puzzle-dialog-gap"]).toBe("unset");
    expect(defaultVariables["--puzzle-dialog-padding-x"]).toBe("unset");
    expect(defaultVariables["--puzzle-dialog-padding-y"]).toBe("unset");

    expect(overriddenVariables["--puzzle-card-border-radius"]).toBe("18px");
    expect(overriddenVariables["--puzzle-card-gap"]).toBe("10px");
    expect(overriddenVariables["--puzzle-card-padding-x"]).toBe("20px");
    expect(overriddenVariables["--puzzle-card-padding-y"]).toBe("8px");
    expect(overriddenVariables["--puzzle-dialog-border-radius"]).toBe("24px");
    expect(overriddenVariables["--puzzle-dialog-gap"]).toBe("12px");
    expect(overriddenVariables["--puzzle-dialog-padding-x"]).toBe("28px");
    expect(overriddenVariables["--puzzle-dialog-padding-y"]).toBe("14px");
  });

  it("uses typography scale overrides in named roles", () => {
    const variables = createThemeVariables(undefined, {
      typography: {
        fontSize: {
          base: "1.125rem",
        },
      },
    });

    expect(variables["--puzzle-font-size-body1"]).toBe(
      "var(--puzzle-font-size-base)",
    );
    expect(variables["--puzzle-font-size-subtitle1"]).toBe(
      "var(--puzzle-font-size-base)",
    );
  });

  it("supports direct overrides of named typography roles", () => {
    const variables = createThemeVariables(undefined, {
      typography: {
        roles: {
          body1: {
            font: "accent",
            fontSize: "1.25rem",
            fontWeight: "650",
            lineHeight: "1.7",
            letterSpacing: "0.02em",
          },
        },
      },
    });

    expect(variables["--puzzle-font-family-body1"]).toBe(
      variables["--puzzle-font-family-accent"],
    );
    expect(variables["--puzzle-font-size-body1"]).toBe("1.25rem");
    expect(variables["--puzzle-font-weight-body1"]).toBe("650");
    expect(variables["--puzzle-font-line-height-body1"]).toBe("1.7");
    expect(variables["--puzzle-font-letter-spacing-body1"]).toBe("0.02em");
  });

  it("rejects unknown typography roles", () => {
    expect(() =>
      createThemeVariables(undefined, {
        typography: {
          roles: {
            unknown: {
              fontSize: "1rem",
            },
          },
        } as never,
      }),
    ).toThrow("Unknown theme token: tokens.typography.roles.unknown");
  });
});
