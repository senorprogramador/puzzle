# @puzzle-ui/pieces

Use Pieces for composable React page sections. Pieces are presentation
components; the application owns routing, data loading, validation,
authentication, payments, availability, and backend behavior.

Install with `npm install @puzzle-ui/pieces`. Components are named exports from
the package root (`@puzzle-ui/pieces`); family subpaths are not public. Find a
component in the published documentation and confirm its export, props, and
supported variants in the installed types before using it.

Compose a page from purpose-fit sections, UI primitives, and semantic Theme
tokens. Keep layouts fluid and mobile-first; supply meaningful alternative text
and consumer-owned actions, links, copy, and media.

## API maturity

All canonical Piece component APIs and published aliases are Stable, with
backward compatibility intended within a major version. Use only documented
props and variants; breaking API changes require a major release. Stable is an
API compatibility commitment, not a production-readiness guarantee. Supporting
utilities declare their maturity in their reference docs; `PiecesLibrary` is
Beta and may evolve while usage is validated.

For accommodation booking presentation, use `AvailabilitySearchSection`,
`RatePlansSection`, and `StaySummarySection` with application-provided values;
use `HouseRulesSection` for owner-provided policies. These components perform
only local search-form validation and currency/date display. The application
owns availability checks, provider-specific validation, price calculations,
reservations, persistence, navigation, and payment. Use the existing
`BookingSection` instead when its generic booking slots are the simpler fit.

For restaurant menus, compose `RestaurantMenuSection` with the supporting
`DishCard` and `DietaryInformation` components. Provide menu, price, dietary,
and allergen data explicitly; filtering only matches supplied dietary-tag IDs.
Pieces does not infer allergens or provide ordering or payment behavior.

For restaurant pages, use `OpeningHoursSection` for caller-owned weekly,
seasonal, and exception schedules; current status requires an explicit venue
timezone and status instant. Use `TableReservationSection` to present a
reservation request or external provider link. Its validation is local form
validation only: the application owns availability, confirmation, and
reservation persistence. The `Restaurant Experience` docs show the complete
composition.

For resource-level availability editing, use `AvailabilityManager` with
caller-owned resource/day data and minor-unit prices. Keep selection handling,
availability and pricing rules, authorization, and persistence in the
application; use its typed slots to compose the application's bulk editor.

For shared hospitality content, prefer `GuestReviewsSection` over
`TestimonialsSection` only when review dates, sources, or a supplied rating
distribution are needed. Use `LocalGuideSection` for nearby recommendations
with distances and travel times supplied by the application; use
`LocationSection` for the venue itself. `HostProfileSection` composes one host
through `TeamSection`, `ServiceOptionsSection` reuses `ServicesSection`, and
`GiftVoucherSection` reuses `ProductGridSection`. These Pieces do not calculate
ratings, routes, service prices, or checkout.

Do not add fetches, navigation, persistence, or business rules to a Piece. Do
not assume a universal variant or item type, deep-import a family, or infer API
stability from a component name. See the [Pieces documentation](https://puzzle-ui.com/docs/pieces).

## Media management

Choose `MediaLibrary` for browsing and organizing caller-owned assets,
`AssetPickerDialog` for confirmed ID selection, `AssetDetailsPanel` for
metadata/crop/hotspot editing, and `MediaField` for a single form reference.
Import these by name from `@puzzle-ui/pieces`; compose their existing
`@puzzle-ui/ui` TreeView, DataTable, Autocomplete, upload, image-editing, Dialog,
and Drawer primitives rather than creating replacements.

Pass a `MediaLibraryAsset` client projection, never a storage-domain record.
The projection excludes object keys, tenant/audit internals, and processing
errors. Preview URLs are caller-provided temporary authorized image/poster
URLs; selection and form values are asset IDs. Upload, filtering data, access
permissions, metadata persistence, and validation policy remain caller-owned.
Media previews request unoptimized framework-image rendering; hosts still
authorize and control the lifetime of each preview URL.

## CMS authoring

Use the CMS family (`CmsShell`, `ContentList`, `ContentEditor`, `BlockEditor`,
`LocalizationEditor`, `RelationshipField`, `RevisionHistory`,
`PublishScheduler`, `EditorialCalendar`, `AuditLogViewer`, and
`WebhookManagement`) only when the application already owns a CMS client/server
integration. These Pieces accept caller-provided content, status, locale,
revision, and audit data plus callbacks; they never fetch, authorize, schedule,
or persist. `BlockEditor` edits serializable `{ type, fields }` blocks against
caller-provided definitions. Use `ContentEditor.renderField` to compose
application-specific controls such as `MediaField` or `RelationshipField`.
Define CMS schemas and operations in the application/server layer; these Pieces
do not register or persist runtime schemas. Keep access policies, lifecycle
hooks, validators, secrets, and authorization decisions server-side; pass only
presentation-safe schema projections and data to the client. CMS policy,
validation, revision checks, and scheduler execution must still be enforced by
the server. Use the
CMS/Fullstack guides for the verified persistence and lifecycle method
contracts; do not infer server methods from these Pieces' callbacks.
For configured collection clients, `ContentEditor` save/publish callbacks map
to `update`/`publish`; `RevisionHistory` uses `listRevisions` and
`restoreRevision`; `PublishScheduler` uses `schedulePublish`/`unschedule`; and
`LocalizationEditor` uses `listLocaleVariants`/`createTranslation`. These
lifecycle methods are available only when the collection configuration
enables the corresponding feature. `ContentList` and remote
`RelationshipField` search use collection query results that the host
authorizes and projects into the Pieces view types.
Use `CmsShell.breadcrumbs` for caller-owned navigation trails; the final UI
breadcrumb is the current page and has no link.
For server-driven content lists, use `ContentList.remote` with a controlled
query and caller-owned cursor navigation. Reset cursor history on query changes,
fetch authorized pages in the host, and keep server ordering; local filtering
and sorting are disabled in this mode.
Use controlled `ContentList.selection` for cross-page IDs and caller-authorized
bulk actions; return explicit successes and failures for every requested ID.
Enable `ContentEditor.confirmDiscard` and `warnOnUnload` where appropriate;
the host router must separately block client-side navigation while dirty. Include
`onInvalidDraftChange` in that guard: built-in JSON fields keep invalid text
locally and block the component's save/publish callbacks until corrected or
discarded. Custom renderers must track their own invalid drafts.
`BlockEditor` and `LocalizationEditor` also expose `onInvalidDraftChange` for
their built-in JSON editors; hosts must
block save/navigation and avoid externally switching locales while invalid.
For `RevisionHistory` field diffs, include the current revision in `revisions`
and set `currentRevisionNumber`; the comparison does not cover metadata.
`RevisionHistory` can display revisions and forward a caller callback; align
any restore behavior with the verified CMS/Fullstack lifecycle contract.
For server-backed relationship search, set `RelationshipField.searchMode` to
`"remote"` and provide `onSearch`; the host supplies authorized results and
must validate selected IDs again on the server.
Use `WebhookManagement` with sanitized subscription and delivery projections;
the browser client methods include `listWebhookSubscriptions`,
`createWebhookSubscription`, `updateWebhookSubscription`,
`listWebhookDeliveries`, `listWebhookAttempts`, and `retryWebhookDelivery`.
The host owns secret provisioning, authorization, worker scheduling, and
stale-response handling. Never pass secret values or references.
`AuditLogViewer` can display authorized Media audit projections as well as CMS
events; provide a stable ID and an empty resource ID when unavailable.

The CMS authoring family uses public, serializable `@puzzle-ui/cms` types.
Keep that package's service implementations and storage adapters out of client
code; Pieces renders field types and supplied values without calling CMS
services.

## Serializable schema API

The optional `@puzzle-ui/pieces/zod` subpath exports the Zod 4 schema system for
page-editor and content configuration use. Install Zod 4 when using this
subpath; component-only consumers do not need it. `PieceDefinition` metadata
declares a unique `type`, a non-empty list of supported `template` identifiers,
and an explicit strict `props` schema. The registry includes canonical Pieces,
not duplicate compatibility aliases; use `PieceSchema` for the typed
discriminator union and `PageSchema` for page-level validation.

Schema props are a separate serializable contract, not a mirror of every React
prop. Represent content with the structured serializable content nodes,
actions with data descriptors, and media with references. Do not put
`ReactNode`, React elements/components, callbacks, refs, DOM values, files,
server-only data, or arbitrary records in stored configuration. Keep each
component's nested objects strict, assign only templates matching its actual
purpose, and reserve `general` for genuinely reusable components.

Use `getPieceDefinition`, `getPieceTypes`, `getPiecesByTemplate`, and
`getPieceTemplates` to discover definitions. `validatePiece` and `validatePage`
return safe-parse results. `PieceEditorProps<TValue>` and
`PieceEditorPropsFor<TType>` are runtime-only controlled-editor contracts;
never add their callbacks to a Zod schema or serialized page.

When adding a canonical component, add its definition and schema to its
family-owned `src/zod/components/` module, include it in that family's
definitions record and schema tuple, and update the central registry,
completeness tests, and serializable examples. Keep aliases out of the
discriminated union unless they represent a genuinely distinct configuration.

## Mandatory Piece synchronization

Whenever a Piece is created, modified, or removed, review and update its
serializable Zod schema in the same change. A Piece's schema must describe its
actual serializable configuration—not every runtime React prop. When props or
their optionality, nullability, defaults, types, enum values, validation, or
serializable configuration change, update the corresponding schema and every
affected shared schema. Keep callbacks, React nodes, refs, DOM elements, files,
and component references out of persisted schemas unless an explicit
serializable representation exists. Never leave a schema describing an
outdated component contract.

Every canonical Piece must have a public component export, a Zod definition
and central registry entry, correct supported-template metadata, and exactly
one preview definition in `src/library/registry/preview-registry.ts`. When
adding a Piece, update all of these in the same change; when renaming or
removing one, update every reference and its tests. Do not register
backward-compatible aliases as additional canonical Pieces.

Whenever a Piece's visual API or behavior changes, review its preview props,
static preview content, custom renderer, and reusable media fixtures. A
preview must render the real exported Piece component with deterministic,
safe sample content; it must not require external network access, a backend,
router, authentication, or application state, and it must not trigger real
mutations, uploads, navigation, reservations, or payments. Do not use preview
props as persisted configuration defaults.

For every new or modified Piece, verify the component and runtime prop types,
serializable Zod schema, central registry entry, supported templates, preview
definition, focused tests, TypeScript declarations, and package builds. Update
user-facing documentation and AI guidance whenever public Piece contracts,
schemas, templates, or library behavior change. The optional
`@puzzle-ui/pieces/library` subpath consumes the existing Zod registry; never
make Zod a required runtime dependency of the package root. Its
`sectionsOnly` prop limits results to `hero`, `*-hero`, and `*-section` types;
the default `false` includes all canonical Pieces.
