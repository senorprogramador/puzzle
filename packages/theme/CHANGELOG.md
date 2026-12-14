# Changelog

All notable changes to `@puzzle-ui/theme` are documented in this file.
Puzzle packages are released in lockstep; versions without package changes are noted as such.

## 0.26.0 - 2026-12-14

- No changes; version bumped in lockstep.

## 0.25.0 - 2026-12-05

- No changes; version bumped in lockstep.

## 0.24.0 - 2026-12-04

- Added `button`, `card` and `dialog` theme tokens (`borderRadius`, `gap`, `paddingX`, `paddingY`), emitted as `--puzzle-button-*`, `--puzzle-card-*` and `--puzzle-dialog-*` CSS variables.
- Button radius now defaults to `radius.md` (`0.375rem`), Dialog radius defaults to `radius.lg`, and unset Card and Dialog spacing keeps the existing size- and section-specific values.

## 0.23.0 - 2026-12-04

- Moved global document defaults and typography utility classes into the `components` cascade layer (`theme, base, components, utilities`), so UI component styles and Tailwind utilities can override them. Reduced-motion safeguards stay outside the layer.

## 0.22.0 - 2026-11-29

- No changes; version bumped in lockstep.

## 0.21.0 - 2026-11-25

- No changes; version bumped in lockstep.

## 0.20.0 - 2026-11-25

- No changes; version bumped in lockstep.

## 0.19.1 - 2026-11-24

- No changes; version bumped in lockstep.

## 0.19.0 - 2026-11-24

- No changes; version bumped in lockstep.

## 0.18.0 - 2026-11-23

- Adjusted shared theme CSS for the updated component styling.

## 0.17.0 - 2026-11-22

- No changes; version bumped in lockstep.

## 0.16.0 - 2026-11-21

- No changes; version bumped in lockstep.

## 0.15.0 - 2026-11-21

- No changes; version bumped in lockstep.

## 0.14.0 - 2026-11-20

- Added the `GOOGLE_FONT_FAMILIES` catalog and `GoogleFontFamily` type as public exports for font pickers and tooling.
- Exported `COLOR_THEMES` (built-in color theme presets) and `DEFAULT_COLOR_SCHEME` (default light and dark colors) so tools can preview themes without duplicating palettes.
- Added `THEME_TOKEN_REGISTRY` with read-only metadata (group, input kind, default, generated CSS variable) for every non-color token and typography-role value, plus `ThemeTokenGroup`, `ThemeTokenInputKind` and `ThemeTokenRegistryEntry` types.

## 0.13.0 - 2026-11-20

- Exported the `ColorThemes` type.
- Added packaged AI guidance (`ai/` instructions and manifest).

## 0.12.0 - 2026-11-18

- Changed default elevation shadow tokens to use `light-dark()` so shadows stay visible in dark mode with subtle light-toned highlights instead of heavy black shadows.

## 0.11.0 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.10.1 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.10.0 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.9.0 - 2026-11-16

- Added `createFontRouteRules` in `@puzzle-ui/theme/nitro`, which creates Nitro route rules that cache versioned fonts for a year as immutable and the generated stylesheet and preload fonts for a day with background revalidation.
- `downloadGoogleFonts` now accepts WOFF2 fonts that Google Fonts serves from `fonts.gstatic.com/l/font?kit=…` URLs, which fixes intermittent `fonts:download` failures.

## 0.8.0 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.7.0 - 2026-11-15

- No changes; version bumped in lockstep.

## 0.6.2 - 2026-11-15

- No changes; version bumped in lockstep.

## 0.6.1 - 2026-11-15

- No changes; version bumped in lockstep.

## 0.6.0 - 2026-11-14

- No changes; version bumped in lockstep.

## 0.5.1 - 2026-11-14

- No changes; version bumped in lockstep.

## 0.5.0 - 2026-11-14

### Added

- Added `puzzle-theme fonts download` to download configured Google Fonts and generate locally hosted font assets and stylesheets.
- Added local font loading to `Theme` and `GoogleFont`, with `fontSource`, `fontBasePath`, and `fontPreload` options; `FontConfig` now supports variable-font `weightRange`.

## 0.4.0 - 2026-11-09

- No changes; version bumped in lockstep.

## 0.3.0 - 2026-11-08

- No changes; version bumped in lockstep.

## 0.2.0 - 2026-11-08

### Added

- Added locally scoped themes through `ThemeScope` and theme component integrations through `ThemeComponents`.
- Expanded theme tokens with light/dark color schemes and configurable typography, spacing, layout, motion, and other design values; added responsive breakpoints.

## 0.1.0 - 2026-10-26

### Added

- Introduced the `Theme` provider, `GoogleFont`, configurable font definitions, typography presets, and token-driven CSS variables.
