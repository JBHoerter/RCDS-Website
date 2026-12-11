# Architecture

## Application boundaries

- **Website:** Astro generates a static artifact for one site at a time. It reads only published editorial data at build time in the intended architecture. Static delivery is independent of the API and admin editor.
- **Admin:** One standalone Vite/React app hosts Puck. The development demo switches between two fixture homepages and surfaces the result of Puck edits as JSON. There is no persistence or authorization yet.
- **API:** The separately runnable Axum service currently exposes only `GET /health`. The intended backend stores site data in SQLite and owns authentication, permissions, storage, and publishing. There is no database initialization in the health-only scaffold.
- **Shared packages:** `@rcds/components` owns the demo React component, prop types, default values, and Puck fields. `@rcds/contracts` defines the versioned snapshot envelope without importing Puck. The payload is opaque to the envelope; the consuming frontends type it using Puck. These are compile-time contracts, not runtime validation of untrusted input.

## Multi-site model

A site identifier selects one versioned snapshot. Today, the snapshots live in `fixtures/sites.ts`; both apps import the same development fixture data. Astro's static routes are built only from the selected site's pages and their metadata. The admin app imports both fixtures and switches editor instances. The fixture selector is not an authorization mechanism.

In production, sites are owned and served independently by domain, but share the editor, API, database, and renderer. Sites will have their own pages, branding configuration, domains, navigation, and administrative access. The API must check user-to-site permissions for each operation, including access by global administrators. Adding a site should require adding data rather than writing a frontend variant or running another API instance.

## Components and rendering

Application-owned structures such as navigation, page layouts, headers, and footers are separate from Puck's editable content blocks. The placeholder Astro document only supplies metadata and a main content region.

Puck edits the shared React `TextBlock`; Astro uses the same configuration and Puck's `Render` component at build time without any hydration directive. The built example contains HTML and no client scripts. One React render tree is not implicitly a collection of Astro islands.

Before introducing dynamic content blocks, choose and prove a rendering boundary that the public app owns. A candidate is for Astro to dispatch interactive blocks to explicit islands using the shared React components while handing static content to an unhydrated renderer. Validate support for nested content, ordering, editor parity, and minimum shipped JavaScript before committing to that approach. Do not hydrate the whole Puck tree simply to enable one dynamic block.

## Content and publishing

Today the editor starts with fixture Puck data and its publish callback exposes the edited JSON locally. The public build reads the fixture directly. Calling the API or running the editor is not required to build or serve the public files.

The intended production flow is: edit in Puck → submit structured, versioned JSON to the API → validate and store authorized drafts → publish a consistent site snapshot → rebuild that site from the snapshot → deploy it independently to Cloudflare's static hosting. Public media should be served separately from the API where practical. Sensitive membership and registration data must never enter public snapshots or artifacts.

## Open decisions

- Authentication, permission schema, SQLite tooling, migrations, revisions, and snapshot versioning/validation.
- Production snapshot transport, media storage, build orchestration, Cloudflare deployment, rollback, and domain mapping.
- Exact strategy for dynamic or nested Puck content and editor localization.
- Design tokens, structural layouts, navigation, component catalog, and how branding varies by site.
