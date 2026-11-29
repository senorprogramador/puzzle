import * as z from "zod/v4";
import { describe, expect, it } from "vitest";

import { SerializableContentSchema } from "../shared";
import { definePiece, type PieceEditorProps } from "../types";

const TestPieceDefinition = definePiece({
  type: "test-piece",
  template: ["general", "blog"] as const,
  props: z.strictObject({
    title: z.string(),
  }),
});

type TestPieceConfig = z.infer<typeof TestPieceDefinition.schema>;

const verifyEditorInference = (
  config: TestPieceConfig,
  editor: PieceEditorProps<TestPieceConfig>,
) => {
  const type: "test-piece" = config.type;
  const template: "general" | "blog" | undefined = config.template[0];
  const title: string = config.props.title;
  const editorValue: TestPieceConfig | undefined = editor.value;
  editor.onChange?.(config);

  void [type, template, title, editorValue];
};

const invalidTestPieceConfig: TestPieceConfig = {
  // @ts-expect-error The schema type discriminator is literal.
  type: "not-test-piece",
  template: ["general"],
  props: { title: "Test" },
};

void [verifyEditorInference, invalidTestPieceConfig];

describe("Piece schema foundation", () => {
  it("preserves serializable configs through a JSON round trip", () => {
    const config = {
      type: "test-piece",
      template: ["general"],
      props: { title: "Test" },
    };

    const parsed = TestPieceDefinition.schema.parse(
      JSON.parse(JSON.stringify(config)),
    );

    expect(parsed).toEqual(config);
  });

  it("rejects unsupported props, unknown fields, and templates", () => {
    expect(() =>
      TestPieceDefinition.schema.parse({
        type: "test-piece",
        template: ["general"],
        props: { title: "Test", onClick: () => undefined },
      }),
    ).toThrow();

    expect(() =>
      TestPieceDefinition.schema.parse({
        type: "test-piece",
        template: ["saas"],
        props: { title: "Test" },
      }),
    ).toThrow();
  });

  it("rejects cyclic and non-JSON props before nested schema parsing", () => {
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    const getter = Object.defineProperty({}, "title", {
      enumerable: true,
      get: () => {
        throw new Error("Getter should not be evaluated.");
      },
    });

    for (const props of [
      cyclic,
      { title: new Date() },
      { title: new Map() },
      { title: new Set() },
      { title: new Blob([]) },
      { title: Symbol("not JSON") },
      { title: () => undefined },
      { title: new (class CustomValue {})() },
      {
        title: {
          $$typeof: Symbol.for("react.element"),
          type: "div",
          props: {},
        },
      },
      getter,
      { title: undefined },
      { title: Number.NaN },
    ]) {
      expect(() =>
        TestPieceDefinition.schema.parse({
          type: "test-piece",
          template: ["general"],
          props,
        }),
      ).toThrow();
    }
  });

  it("rejects schema transforms that produce non-JSON values", () => {
    const TransformedPiece = definePiece({
      type: "transformed-piece",
      template: ["general"] as const,
      props: z.strictObject({
        title: z.string().transform(() => new Date()),
      }),
    });

    expect(() =>
      TransformedPiece.schema.parse({
        type: "transformed-piece",
        template: ["general"],
        props: { title: "Test" },
      }),
    ).toThrow();
  });

  it("rejects cyclic content passed directly to the shared content schema", () => {
    const cyclicContent: { type: "paragraph"; children: unknown[] } = {
      type: "paragraph",
      children: [],
    };
    cyclicContent.children.push(cyclicContent);

    expect(SerializableContentSchema.safeParse(cyclicContent).success).toBe(
      false,
    );
    expect(
      SerializableContentSchema.safeParse({
        type: "paragraph",
        children: [{ type: "text", text: "Serializable" }],
      }).success,
    ).toBe(true);
  });
});
