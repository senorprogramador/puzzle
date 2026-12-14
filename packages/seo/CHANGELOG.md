# Changelog

All notable changes to `@puzzle-ui/seo` are documented in this file.
Puzzle packages are released in lockstep; versions without package changes are noted as such.

## 0.26.0 - 2026-12-14

- No changes; version bumped in lockstep.

## 0.25.0 - 2026-12-05

- No changes; version bumped in lockstep.

## 0.24.0 - 2026-12-04

- No changes; version bumped in lockstep.

## 0.23.0 - 2026-12-04

- No changes; version bumped in lockstep.

## 0.22.0 - 2026-11-29

- Added the optional `@puzzle-ui/seo/zod` entry point with composable Zod 4 Schema.org schemas for websites and pages, people and organizations, articles, products, restaurants, lodging and B&Bs, hotels, local businesses, and professional and specialty agencies.
- Added reusable Zod sub-object schemas for addresses, coordinates, contact points, opening hours, images, ratings, menus, offers, shipping, return policies and breadcrumbs; objects accept additional Schema.org properties and relationships can be nested nodes or `@id` references.
- Added `zod` ^4.0.0 as an optional peer dependency, needed only when importing `@puzzle-ui/seo/zod`.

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

- Preserved the React provider's `"use client"` directive in ESM and CJS build output.
- Added packaged AI guidance (`ai/` instructions and manifest).

## 0.12.0 - 2026-11-18

- Changed generated Schema.org definitions to be split into smaller chunk modules, and the generator now checks for and removes stale chunks.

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

- Updated package description, docs homepage and keywords to improve discoverability.

## 0.6.0 - 2026-11-14

- No changes; version bumped in lockstep.

## 0.5.1 - 2026-11-14

- Keep React schema component JSON-LD graphs synchronized with client-side registrations, including components rendered after Suspense and changes made without a `SeoProvider` rerender.
- `useSeo().registerNode` must now be called during render; nodes registered in a render replace those from the component's previous render and are removed on unmount.

## 0.5.0 - 2026-11-14

### Added

- Initial release of a framework-independent SEO toolkit with deterministic Schema.org graph construction, merging, reference resolution, validation, and safe JSON-LD serialization.
- Added a generated Schema.org registry, React metadata and structured-data components, server rendering support, and Next.js, TanStack, and React Router adapters.
- Added metadata resolution, server handlers, sitemap and robots.txt generation, URL normalization, and validation utilities.
- Added framework-independent testing utilities: `inspectSeoGraph`, `formatSeoDiagnostics`, `createSeoTestFixture`, `runSeoTest`, and `assertSeoTest`, with related public types and documentation.
