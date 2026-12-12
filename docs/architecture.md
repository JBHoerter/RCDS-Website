# Architecture

## Application boundaries

- **Website:** Astro generates a static artifact for one site at a time. It reads only published editorial data at build time in the intended architecture. Static delivery is independent of the API and admin editor.
- **Admin:** One standalone Vite/React app hosts Puck. **Navigation** saves every change as a revision through the API. **Seiten** edits site pages in memory and exposes the result as JSON. There is no authorization yet.
- **API:** The separately runnable Axum service exposes `GET /health` and an append-only revision store per site and document in SQLite, using `sqlx` with embedded migrations. The intended backend also owns authentication, permissions, media storage, and build orchestration.
- **Shared packages:** `@rcds/components` owns the React page blocks and site header, prop types, default values, and Puck configurations. `@rcds/contracts` defines the versioned snapshot envelope without importing Puck. The payload is opaque to the envelope; the consuming frontends type it using Puck. These are compile-time contracts, not runtime validation of untrusted input.

## Multi-site model

A site identifier selects one versioned snapshot. Both apps import the snapshots in `sites/index.ts`. Astro builds only the selected site's routes. The network build runs one static build per entry in `sites/domains.ts`, with a separate document root and canonical URLs for each domain. The admin switches editor instances per site. The selector provides no authorization.

In production, sites are owned and served independently by domain, but share the editor, API, database, and renderer. Sites will have their own pages, branding configuration, domains, navigation, and administrative access. The API must check user-to-site permissions for each operation, including access by global administrators. Adding a site should require adding data rather than writing a frontend variant or running another API instance.

## Components and rendering

Application-owned structures such as navigation, page layouts, headers, and footers are separate from Puck's editable content blocks.

The header is rendered by a separate Puck configuration, `navigationConfig`. Its root renders the fixed `SiteHeader` (logo, bar and search form) and one slot, `tabs`, that only accepts `NavTab` components. Because the root is not a component, Puck cannot select, move or delete the header; the only drop zone is the tab slot, so tabs cannot leave the bar. Each `NavTab` has its own slot, `items`, that only accepts `NavDropdownItem` components and renders the tab's dropdown menu; an empty slot renders no menu. The public site opens the menu on hover or keyboard focus with CSS only. In the editor, a tab's menu stays open while the tab or one of its entries is selected, and every menu opens during a drag so entries can be dropped into empty menus. In the editor the non-tab parts of the header are inert. Tab targets are a select field whose options come from Puck metadata: the site's pages plus the site's `externalLinks`; editors cannot enter free URLs. The header's colours and logo geometry come from the site's `branding` as CSS custom properties. Astro renders the same configuration with the current pathname, which marks the tab or dropdown entry for the current page with `aria-current="page"` and a tab or entry whose target is above the current page with `aria-current="true"`; a tab with a marked entry shows the active marker too; hover and the active marker are CSS only. The mobile menu uses a CSS toggle. The application-owned `/suche/` page includes the selected site’s index and a small inline filter. Without scripting it lists all pages.

Puck and Astro share the page configuration and React components. The site provides images, files, reusable people and link destinations. Collection lists and event selectors use the current site's page metadata. The editor converts older plain-text blocks to escaped rich text when opened. Astro renders both formats at build time using Puck's `Render` component without hydration.

Forms store only the preset and editorial settings in the page. In the interactive admin preview, the browser validates local inputs and React displays the configured confirmation for that form. The public demo renders disabled fieldsets until submission handling is available in the API.

Before introducing dynamic content blocks, choose and prove a rendering boundary that the public app owns. A candidate is for Astro to dispatch interactive blocks to explicit islands using the shared React components while handing static content to an unhydrated renderer. Validate support for nested content, ordering, editor parity, and minimum shipped JavaScript before committing to that approach. Do not hydrate the whole Puck tree simply to enable one dynamic block.

## Content and publishing

Navigation is one document per site (`/sites/{site}/documents/navigation`). The editor saves each state about a second after the last change as a new immutable revision; identical consecutive states are not duplicated, and database triggers reject updates and deletes of revisions. Rolling back creates a new revision copied from an older one, so the history stays complete. A publication points at one revision, and the latest publication is live. When `RCDS_API_URL` is set, the website build fetches the published navigation; otherwise it uses the configured navigation. Page content still comes from local snapshots and the page editor's publish callback only exposes the edited JSON locally. Calling the API or running the editor is not required to build or serve the public files.

The intended production flow is: edit in Puck → submit structured, versioned JSON to the API → validate and store authorized drafts → publish a consistent site snapshot → rebuild that site from the snapshot → deploy it independently to Cloudflare's static hosting. Public media should be served separately from the API where practical. Sensitive membership and registration data must never enter public snapshots or artifacts.

## Open decisions

- Authentication, permission schema, and snapshot versioning/validation, including server-side validation of revision payloads.
- Production snapshot transport, media storage, build orchestration, Cloudflare deployment, rollback, and domain mapping.
- Exact strategy for dynamic or nested Puck content and editor localization.
- Design tokens, structural layouts, footer, mobile navigation, functional search, and component catalog.
