# Changelog

All notable changes to `@puzzle-ui/icons` are documented in this file.
Puzzle packages are released in lockstep; versions without package changes are noted as such.

## 0.26.0 - 2026-12-14

- Added server-side rendering support: the `preloadSSR` prop on `Icon` renders preloaded SVG data in the initial HTML.
- Added `IconSSRProvider` and the `IconSSRData` type to the package root to supply preloaded icon data to `Icon`.
- Added the `@puzzle-ui/icons/server` entry with `preloadSSRIcons`. It deduplicates names, batches requests by provider and collection prefix, supports custom HTTPS API providers, and rejects invalid names, missing icons, invalid responses and failed requests.
- Added the `puzzle-icons` CLI. `puzzle-icons scan` finds static `Icon` names and prints a copyable `preloadSSRIcons` call. It reports dynamic names and spread props that it cannot resolve.
- Added the optional `@puzzle-ui/icons/vite` plugin (`puzzleIcons`). It resolves static icon data at build time and exposes it as the `virtual:puzzle-icons/ssr` module. It fails the build on dynamic `preloadSSR` names and warns about other dynamic usages. Vite is an optional peer dependency (v5 to v8).
- Marked the `Icon` module as a client component with `"use client"`.
- Documented SSR preloading, the CLI and the Vite plugin in the README, the site docs and the AI guidance.

## 0.25.0 - 2026-12-05

- No changes; version bumped in lockstep.

## 0.24.0 - 2026-12-04

- No changes; version bumped in lockstep.

## 0.23.0 - 2026-12-04

- No changes; version bumped in lockstep.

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

- No changes; version bumped in lockstep.

## 0.17.0 - 2026-11-22

- No changes; version bumped in lockstep.

## 0.16.0 - 2026-11-21

- No changes; version bumped in lockstep.

## 0.15.0 - 2026-11-21

- No changes; version bumped in lockstep.

## 0.14.0 - 2026-11-20

- No changes; version bumped in lockstep.

## 0.13.0 - 2026-11-20

- Added packaged AI guidance (`ai/` instructions and manifest).

## 0.12.0 - 2026-11-18

- No changes; version bumped in lockstep.

## 0.11.0 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.10.1 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.10.0 - 2026-11-16

- No changes; version bumped in lockstep.

## 0.9.0 - 2026-11-16

- No changes; version bumped in lockstep.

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

- Added the `showLoader` prop to display an animated loading indicator, with reduced-motion support.

### Changed

- `Icon` now defaults unspecified dimensions to `1em` and supports custom SVG children when the loader is not shown.

### Removed

- **Breaking:** Removed the `SSRIcon` export.

## 0.4.0 - 2026-11-09

- No changes; version bumped in lockstep.

## 0.3.0 - 2026-11-08

- No changes; version bumped in lockstep.

## 0.2.0 - 2026-11-08

### Changed

- **Breaking:** Renamed the package from `@puzzle/icons` to `@puzzle-ui/icons`; added conditional ESM/CJS TypeScript export entries.

## 0.1.0 - 2026-10-26

### Added

- Introduced `Icon` and `SSRIcon` React components, plus named icon exports from bundled Iconify collections.
