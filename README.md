# RCDS Website Network

This monorepo is the technical foundation for independent public sites for RCDS Bayern and its university groups. One implementation serves all sites: the Astro app builds a separate static site for the selected group, one React/Puck admin app edits content, and one Rust/Axum API will eventually manage it. The shared React components render in both Puck and Astro.

The admin and public sites use the same local snapshots. The API stores navigation revisions and can supply the published navigation at build time. Page editing and public forms are still in preview. The sites use photos and logos from the existing network and include condensed archive entries. Confirm the domain assignments, legal notices, media rights and continued hosting of the linked PDFs before launch.

## Independent website builds

Run `pnpm build:network` to build and check Bayern and all twelve chapters. Each folder under `dist/` is the document root for its own hostname from [the domain map](sites/domains.ts). For example, serve `dist/rcds-tum.de/` at the root of `rcds-tum.de` with directory indexes enabled. The board page then lives at `/vorstand/`. DNS and server redirects are managed outside the build. Each search page filters the selected site's index in the browser.

## Local development

Use Node.js 26 LTS (see [.nvmrc](.nvmrc)), Corepack, and stable Rust (1.85 or newer for edition 2024) with rustfmt and Clippy. With nvm installed, run `nvm install` from the repository root. If Corepack is not already installed, run `npm install --global corepack`.

```sh
corepack enable
pnpm install
```

Run the apps in separate terminals from the repository root:

| Command                        | Local URL                      | Purpose                                                                                    |
| ------------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------ |
| `pnpm dev:website`             | <http://localhost:4321>        | Astro website for the default `bayern` site                                                |
| `SITE_ID=tum pnpm dev:website` | <http://localhost:4321>        | Same app for the `tum` site; stop the first server before switching                        |
| `pnpm dev:admin`               | <http://localhost:5173>        | Puck editor with a selector for all sites; proxies `/api` to the API                       |
| `pnpm dev:api`                 | <http://127.0.0.1:3001/health> | Axum API; override the bind address using `API_ADDR` and the database using `DATABASE_URL` |

### Navigation

Start the API and the admin. The **Navigation** area shows the site header in its fixed position. Only the tabs can be selected: edit a tab's label, choose its target from the site's pages or the external links configured for the site (`externalLinks` in [sites/index.ts](sites/index.ts)), drag it within the bar, or add a **Tab** block, up to seven. A tab can have a dropdown menu that opens on hover: select the tab to open its menu and drag **Dropdown-Eintrag** blocks into it. Entries have a label and a target from the same list as tabs and can only be moved within their own menu. Every change is saved as a new revision after a short pause; nothing is ever overwritten. **Versionen** lists all revisions of the site's navigation, and **Wiederherstellen** copies an older revision as the newest one. **Publish** marks the current revision as live.

The API stores revisions in SQLite, by default in `rcds.sqlite3` in the working directory (`DATABASE_URL=sqlite://path/to/file.sqlite3` to change it). There is no authentication yet. To build a site with its published navigation, pass the API URL; without it, or before the first publication, the build uses the configured navigation:

```sh
RCDS_API_URL=http://127.0.0.1:3001 pnpm build:network
RCDS_API_URL=http://127.0.0.1:3001 SITE_ID=bayern pnpm build:website
```

An older revision may point to unavailable pages, such as TUM’s former `/team`. The editor opens the saved menu and identifies the affected entry. Choose a new target or remove the entry before publishing. If an already published menu references a missing page, the static build uses the configured menu.

### Page content

Open **Seiten** and choose a page. Drafts stay in memory while switching pages within this area and reset when leaving it or switching sites. Examples include **Hochschulgruppen** for chapter cards, **Landesvorstand** for profiles, **Termine** for the two registration forms, and **Winter-Kongress** for downloads. The TUM board page includes the table of former officeholders.

In page settings, choose **Seite auflisten unter** and add a date and summary. A **Liste** for that collection picks up the entry and links to its page. Pages marked **Termine** are also available in the event form selector. The interactive Puck preview lets you test required fields and confirmation messages locally. The static demo disables submissions.

Puck's **Publish** button exposes the resulting JSON under **Lokales JSON-Ergebnis (nicht veröffentlicht)**. Static builds read the pages defined in [sites/](sites/).

## Build and check

```sh
pnpm build:network
SITE_ID=bayern pnpm build:website && SITE_ID=bayern pnpm test:website
SITE_ID=tum pnpm build:website && SITE_ID=tum pnpm test:website
pnpm build:admin
pnpm typecheck
pnpm format:check
cargo build --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

Single-site builds write to `apps/website/dist/`. Omitting `SITE_ID` selects `bayern`. An unknown ID fails the build. The website tests check domain ownership, page links, local assets and static rendering. For the original component fixtures run `RCDS_DEMO=true SITE_ID=bayern pnpm build:website && SITE_ID=bayern pnpm test:demo` or use `tum` for both commands. The admin bundle is in `apps/admin/dist/`. Use `pnpm format` to format TypeScript, Astro, and Rust.

## Layout

| Path                   | Responsibility                                                       |
| ---------------------- | -------------------------------------------------------------------- |
| `apps/website/`        | Astro static public-site generator                                   |
| `apps/admin/`          | Vite, React, and Puck development editor                             |
| `services/api/`        | Rust/Axum API with SQLite revision storage                           |
| `packages/components/` | Shared React components and Puck configuration                       |
| `packages/contracts/`  | Renderer-independent site and content snapshot types                 |
| `sites/`               | Domain map, shared site configuration, navigation and editable pages |
| `fixtures/`            | Development site, page and navigation data, and media                |
| `docs/`                | [Architecture](docs/architecture.md) and development decisions       |
