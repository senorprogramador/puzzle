# @puzzle-ui/icons

Use Icons for Puzzle's React SVG `Icon` component backed by Iconify. Install
with `npm install @puzzle-ui/icons`; the root exports `Icon`, `IconProps`,
`IconSSRProvider`, and `IconSSRData`. The `@puzzle-ui/icons/server` entry
exports `preloadSSRIcons` and its options type. The optional
`@puzzle-ui/icons/vite` entry exports `puzzleIcons`; the `puzzle-icons` CLI
scans static application usages. Icon sets under repository source are not
separate package entry points.

```tsx
import { Icon, type IconProps } from "@puzzle-ui/icons";
```

Pass the documented Iconify `prefix:name` identifier and verify component
properties against the installed types. For icon-only controls, label the
control and mark decorative icons as hidden from assistive technology. Consider
network availability, Content Security Policy, and the license of the selected
icon collection.

For SSR, call `preloadSSRIcons` from `@puzzle-ui/icons/server` with the full
request's icon-name list, pass the returned data to `IconSSRProvider`, and set
`preloadSSR` on each matching `Icon`. Names are deduplicated and batched per
provider and collection prefix; different prefixes require separate API
requests. Custom providers must be explicitly configured with HTTPS API base
URLs. A `preloadSSR` icon without matching provider data throws rather than
silently rendering an empty placeholder.

Run `puzzle-icons scan src` to print a copyable `preloadSSRIcons` call for
statically detectable names imported from `@puzzle-ui/icons`. Dynamic values
and spread props are reported but cannot be listed automatically.

For Vite apps, install Vite as an optional peer and add `puzzleIcons()` from
`@puzzle-ui/icons/vite` to the Vite config. The plugin scans `src` by default,
fetches static icon data during builds, and exposes it through
`virtual:puzzle-icons/ssr` for `IconSSRProvider`. Dynamic names on icons marked
`preloadSSR` fail the build; other dynamic usages produce warnings. Build-time
preloading requires network access to the configured Iconify APIs.

Do not import set files from internal paths or assume that a collection's
presence grants a license. See the [Icons documentation](https://puzzle-ui.com/docs/icons).
