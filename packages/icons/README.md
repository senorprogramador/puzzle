# @puzzle-ui/icons

React `Icon` component backed by Iconify. Render an icon by passing an Iconify `prefix:name` identifier, and style it with CSS, `currentColor`, or Puzzle theme tokens. Use it when you want a consistent SVG component API without importing individual icon files.

**Documentation: [puzzle-ui.com/docs/icons](https://puzzle-ui.com/docs/icons)**

## Install

```sh
npm install @puzzle-ui/icons
# or: bun add @puzzle-ui/icons
# or: pnpm add @puzzle-ui/icons
# or: yarn add @puzzle-ui/icons
```

Requires React and React DOM `^19.0.0` as peer dependencies. No theme provider is required.

## Usage

```tsx
import { Icon } from "@puzzle-ui/icons";

export const HomeIcon = () => (
  <Icon name="lucide:house" size={24} aria-hidden="true" />
);
```

`Icon` accepts a required `name`, optional pixel `size`, CSS `color`, an optional `showLoader`, an opt-in `preloadSSR`, and standard SVG attributes. By default, it uses `1em` sizing and inherits `currentColor`. For icon-only controls, label the control and mark the icon decorative with `aria-hidden="true"`.

## Exports and runtime

The package root exports `Icon`, `IconProps`, `IconSSRProvider`, and `IconSSRData`. The `@puzzle-ui/icons/server` entry exports `preloadSSRIcons` for server rendering, and `@puzzle-ui/icons/vite` exports the optional Vite plugin. The `puzzle-icons` CLI scans source files for static icon names. The package does not export each icon as a separate component or expose generated collection files as subpaths. ESM, CommonJS, and TypeScript declarations are included. Iconify may load icon data over the network, so consider network availability and your Content Security Policy. Check the relevant icon collection's license before using its artwork.

## Server-rendered icons

Iconify's React component needs icon data before it can include an SVG in server-rendered HTML. Preload the names used by the request, then pass the returned serializable data through `IconSSRProvider` and set `preloadSSR` on those icons:

```tsx
import { Icon, IconSSRProvider } from "@puzzle-ui/icons";
import { preloadSSRIcons } from "@puzzle-ui/icons/server";

const icons = await preloadSSRIcons(["lucide:house", "lucide:search"]);

return (
  <IconSSRProvider icons={icons}>
    <Icon name="lucide:house" preloadSSR aria-hidden="true" />
    <Icon name="lucide:search" preloadSSR aria-hidden="true" />
  </IconSSRProvider>
);
```

Provide the complete icon-name list before rendering; a boolean on an individual `Icon` cannot discover its siblings. The helper deduplicates names and batches requests by provider and collection prefix. Iconify requires separate requests for different prefixes, and long lists may be split to respect its URL length limit. The public Iconify API is used for the default provider. Configure any custom provider with an HTTPS API base URL:

```ts
const icons = await preloadSSRIcons(["@company:brand:logo"], {
  apiProviders: { company: "https://icons.example/api" },
});
```

The helper rejects invalid names, missing icons, invalid responses, and failed requests. `preloadSSR` requires the matching data to be present in the enclosing provider; omitting it preserves the regular client-loading behavior.

## Find and preload application icons

Use the CLI to scan static `<Icon name="...">` usages imported from
`@puzzle-ui/icons` and print a copyable preloader call:

```sh
npx puzzle-icons scan src
```

The scanner recognizes string literals and static template strings. Dynamic
names and spread props are reported to stderr because their values cannot be
resolved safely at build time.

For Vite applications, the plugin scans source files and fetches their static
icon data during the build. It exposes that data as a virtual module:

```ts
// vite.config.ts
import { defineConfig } from "vite";
import { puzzleIcons } from "@puzzle-ui/icons/vite";

export default defineConfig({
  plugins: [puzzleIcons()],
});
```

```tsx
import { Icon, IconSSRProvider } from "@puzzle-ui/icons";
import iconSSRData from "virtual:puzzle-icons/ssr";

export function App() {
  return (
    <IconSSRProvider icons={iconSSRData}>
      <Icon name="lucide:house" preloadSSR aria-hidden="true" />
    </IconSSRProvider>
  );
}
```

The `include` option defaults to `["src"]`. The plugin fails the build if an
icon marked `preloadSSR` has a dynamic name, and warns about other dynamic
usages. Build-time resolution requires network access to the configured
Iconify API providers; use `apiProviders` for custom HTTPS providers.

## Development

```sh
# From the repository root
npm run build --workspace=@puzzle-ui/icons

# From this package directory
bun run lint
bun run typecheck
bun run vitest
```

`prepack` rebuilds the package before packing or publishing. See the root [publishing guide](../../README.md#publishing-packages).

## License

Package code is MIT; see [LICENSE](../../LICENSE), also included at `dist/LICENSE` in published packages. Individual icon collections may carry their own licenses; check the collection's terms before use.
