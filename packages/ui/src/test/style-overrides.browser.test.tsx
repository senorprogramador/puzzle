import { cleanup, render, screen } from "@testing-library/react";
import { Theme } from "@puzzle-ui/theme";
import { afterEach, expect, it } from "vitest";
import { userEvent } from "vitest/browser";

import { Button } from "../components/actions/button";
import { Grid } from "../components/layout/grid";
import { Section } from "../components/layout/section";
import { Heading } from "../components/typography/heading";
import { Text } from "../components/typography/text";

const utilities = `
  @layer theme, base, components, utilities;
  @layer utilities {
    .bg-red-500 { background-color: rgb(239 68 68); }
    .hover\\:bg-blue-500:hover { background-color: rgb(59 130 246); }
    .rounded-none { border-radius: 0; }
    .gap-8 { gap: 2rem; }
    .p-8 { padding: 2rem; }
    .text-green-500 { color: rgb(34 197 94); }
    .text-4xl { font-size: 40px; }
  }
`;

afterEach(() => {
  cleanup();
  document.querySelectorAll("[data-test-utilities]").forEach((style) => style.remove());
});

for (const position of ["before", "after"] as const) {
  it(`allows layered utilities to override component styles loaded ${position} them`, async () => {
    const style = document.createElement("style");
    style.dataset.testUtilities = "";
    style.textContent = utilities;
    if (position === "before") document.head.append(style);
    else document.head.prepend(style);

    render(
      <Theme theme="light">
        <Button style={{ transition: "none" }}>Default</Button>
        <Button
          className="bg-red-500 hover:bg-blue-500 rounded-none"
          style={{ transition: "none" }}
        >
          Custom
        </Button>
        <Button href="#custom" className="text-green-500">Custom link</Button>
        <Grid className="gap-8" data-testid="grid" />
        <Section className="p-8" data-testid="section" />
        <Heading level="headline1" className="text-4xl">Custom heading</Heading>
        <Text className="text-4xl">Custom text</Text>
      </Theme>,
    );

    const defaultButton = screen.getByRole("button", { name: "Default" });
    const customButton = screen.getByRole("button", { name: "Custom" });
    expect(getComputedStyle(defaultButton).borderRadius).not.toBe("0px");
    expect(getComputedStyle(customButton).backgroundColor).toBe("rgb(239, 68, 68)");
    expect(getComputedStyle(customButton).borderRadius).toBe("0px");
    expect(getComputedStyle(screen.getByRole("link", { name: "Custom link" })).color)
      .toBe("rgb(34, 197, 94)");
    expect(getComputedStyle(screen.getByTestId("grid")).gap).toBe("32px");
    expect(getComputedStyle(screen.getByTestId("section")).paddingTop).toBe("32px");
    expect(getComputedStyle(screen.getByRole("heading", { name: "Custom heading" })).fontSize)
      .toBe("40px");
    expect(getComputedStyle(screen.getByText("Custom text")).fontSize).toBe("40px");

    await userEvent.hover(customButton);
    expect(getComputedStyle(customButton).backgroundColor).toBe("rgb(59, 130, 246)");
  });
}
