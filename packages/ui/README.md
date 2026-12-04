# @puzzle-ui/ui — React UI component library

Composable, token-driven React components with TypeScript APIs for building
forms, responsive layouts, navigation, and overlays with Puzzle. Browse live
component examples, props, and accessibility guidance in the documentation.

**Documentation:** [https://puzzle-ui.com/docs/ui](https://puzzle-ui.com/docs/ui)

Component API maturity is listed on each component's documentation page.
[Button](https://puzzle-ui.com/docs/ui/actions/button),
[Button Group](https://puzzle-ui.com/docs/ui/actions/button-group), and
[Toggle Group](https://puzzle-ui.com/docs/ui/actions/toggle-group), including
`ToggleGroup.Item`, have Stable public APIs with component/browser coverage
and backward-compatibility intent within a major version.
`SectionHeader` is Beta while its shared section API is exercised by upcoming
Pieces families.
Paper, Skeleton, Label, Background, Breadcrumbs, Sidebar, and Backdrop also have
Stable public APIs with within-major backward-compatibility intent. Review
documented accessibility and framework details when integrating components.

`@puzzle-ui/ui` provides composable, router-independent React components:
actions, data display, editors, forms, layout, navigation, overlays,
typography, and utilities. Components use semantic HTML and native browser
behavior first, and all styling comes from the CSS custom properties supplied
by [`@puzzle-ui/theme`](https://puzzle-ui.com/docs/theme), so one `Theme`
provider styles your whole application.

## Install

```bash
npm install @puzzle-ui/ui @puzzle-ui/theme
# or
bun add @puzzle-ui/ui @puzzle-ui/theme
# or
pnpm add @puzzle-ui/ui @puzzle-ui/theme
# or
yarn add @puzzle-ui/ui @puzzle-ui/theme
```

React and React DOM 19 are peer dependencies and should already be installed
in your application.

`ZodSchemaForm` is available from the optional `@puzzle-ui/ui/zod` entry point.
Install Zod 4 in applications that use it; importing the package root does not
load or require Zod.

To start a new project with Puzzle preconfigured, run
[`npx @puzzle-ui/create`](https://puzzle-ui.com/docs/create).

## Usage

Wrap your application in `Theme` and import components from `@puzzle-ui/ui`:

```tsx
import { Theme } from "@puzzle-ui/theme";
import { Button, Stack, Text } from "@puzzle-ui/ui";

export const App = () => (
  <Theme>
    <Stack direction="col" gap="sm">
      <Text>Build your interface with Puzzle.</Text>
      <Button>Get started</Button>
    </Stack>
  </Theme>
);
```

## Styling with Tailwind CSS

UI component styles use the `components` cascade layer, so Tailwind CSS
utilities passed through a component's `className` can override them, including
state variants such as `hover:bg-blue-500`:

```tsx
<Button className="rounded-none bg-red-500 hover:bg-blue-500">Save</Button>
```

Tailwind's standard layer order (`theme, base, components, utilities`) must be
established before other stylesheets declare these layers. If importing
Tailwind's individual layers or defining your own layer order, declare that
order first. Unlayered application styles also take precedence over UI styles.
Utilities affect the element receiving `className`; component props that set
inline styles still take precedence over stylesheet utilities.

## Component categories

| Category     | Components                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Actions      | Button, ButtonGroup, ToggleGroup                                                                              |
| Data display | Alert, Avatar, Badge, Card, EmptyState, Image, Paper, Progress, Rating, Skeleton                              |
| Editors      | TextEditor, TextEditorToolbar, TextRenderer                                                                   |
| Forms        | Autocomplete, Checkbox, ColorPicker, DatePicker, FieldArray, FileUpload, ImageUpload, VideoUpload, FormField, ZodSchemaForm, inputs, Radio, Select, Slider, Switch |
| Layout       | AppBar, AspectRatio, Container, Grid, GridItem, PageLayout, ResizablePanels, ScrollArea, Section, SectionHeader, Separator, Sidebar, Stack |
| Navigation   | Accordion, Breadcrumbs, Carousel, Link, Pagination, SortableTree, Tabs, TreeView                              |
| Overlays     | Command, ContextMenu, Dialog, Drawer, DropdownMenu, Notification, Popover, Tooltip                            |
| Typography   | Heading, Text                                                                                                 |
| Utilities    | Portal, Preview, ScrollLock, Transition                                                                       |

`TextEditor` stores rich text in a serializable `TextDocument` and includes
semantic nested lists, checklists, icon lists, block formatting, and an
accessible command toolbar. See the [TextEditor guide](https://puzzle-ui.com/docs/ui/editors/text-editor)
for the document schema, renderer, and transaction helpers.

Browse every component with live examples, props, and accessibility guidance
in the [component documentation](https://puzzle-ui.com/docs/ui).

Dialog headings accept React nodes and are associated with the dialog through
an accessible heading relationship. Use a heading element when a dialog title
needs richer markup.

## Framework integration

Components do not depend on a router or framework. Use the `components`
prop of `Theme` to provide your framework's link and image components; see
[Component Overrides](https://puzzle-ui.com/docs/theme/components).

## Related packages

- [`@puzzle-ui/theme`](https://puzzle-ui.com/docs/theme) — design tokens and the `Theme` provider.
- [`@puzzle-ui/icons`](https://puzzle-ui.com/docs/icons) — icon components.
- [`@puzzle-ui/hooks`](https://puzzle-ui.com/docs/hooks) — reusable React hooks.
- [`@puzzle-ui/media`](https://puzzle-ui.com/docs/media) — provider-neutral media contracts and SSR-safe browser image/video preparation helpers used by ImageUpload and VideoUpload.
