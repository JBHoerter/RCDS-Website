# RCDS Website Network

This monorepo is the technical foundation for independent public sites for RCDS Bayern and its university groups. One implementation serves all sites: the Astro app builds a separate static site for the selected group, one React/Puck admin app edits content, and one Rust/Axum API will eventually manage it. The shared React components render in both Puck and Astro.

This is a development demo. Page content comes from local fixtures. The site header (logo, navigation tabs and a search placeholder) is the first agreed design element. Its navigation is edited in the admin, stored as revisions by the API, and can be built into the website from the published revision.

## Local development

Use Node.js 26 LTS (see [.nvmrc](.nvmrc)), Corepack, and stable Rust (1.85 or newer for edition 2024) with rustfmt and Clippy. With nvm installed, run `nvm install` from the repository root. If Corepack is not already installed, run `npm install --global corepack`.

```sh
corepack enable
pnpm install
```

Run the apps in separate terminals from the repository root:

| Command                        | Local URL                      | Purpose                                                                                    |
| ------------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------ |
| `pnpm dev:website`             | <http://localhost:4321>        | Astro website for the default `bayern` fixture                                             |
| `SITE_ID=tum pnpm dev:website` | <http://localhost:4321>        | Same app for the `tum` fixture; stop the first server before switching                     |
| `pnpm dev:admin`               | <http://localhost:5173>        | Puck editor with a selector for both fixtures; proxies `/api` to the API                   |
| `pnpm dev:api`                 | <http://127.0.0.1:3001/health> | Axum API; override the bind address using `API_ADDR` and the database using `DATABASE_URL` |

### Navigation

Start the API and the admin. The **Navigation** area shows the site header in its fixed position. Only the tabs can be selected: edit a tab's label, choose its target from the site's pages or the external links configured for the site (`externalLinks` in [fixtures/sites.ts](fixtures/sites.ts)), drag it within the bar, or add a **Tab** block, up to seven. A tab can have a dropdown menu that opens on hover: select the tab to open its menu and drag **Dropdown-Eintrag** blocks into it. Entries have a label and a target from the same list as tabs and can only be moved within their own menu. Every change is saved as a new revision after a short pause; nothing is ever overwritten. **Versionen** lists all revisions of the site's navigation, and **Wiederherstellen** copies an older revision as the newest one. **Publish** marks the current revision as live.

The API stores revisions in SQLite, by default in `rcds.sqlite3` in the working directory (`DATABASE_URL=sqlite://path/to/file.sqlite3` to change it). There is no authentication yet. To build a site with its published navigation, pass the API URL; without it, or before the first publication, the build uses the fixture navigation:

```sh
RCDS_API_URL=http://127.0.0.1:3001 SITE_ID=bayern pnpm build:website
```

### Page content

Open **Seiten** and choose a page. Drafts stay in memory while switching pages within this area and reset when leaving it or switching sites. The Bayern fixture includes examples of all seven blocks.

| Example page                                  | Blocks                                                                              |
| --------------------------------------------- | ----------------------------------------------------------------------------------- |
| Über den RCDS                                 | **Text** with rich text and a table, **Bilder** with a scrollable photo strip       |
| Verband                                       | **Linkkarten** with images and site-specific destinations                           |
| Landesvorstand                                | **Personen** with roles, shared directory entries and biographies                   |
| Hochschulforum                                | **Downloads** with a sample PDF                                                     |
| Presse, Termine                               | **Liste** from page settings, two independent **Formular** registrations on Termine |
| Kontakt, Werde Mitglied, Fördermitgliedschaft | Other **Formular** presets                                                          |

In page settings, choose **Seite auflisten unter** and add a date and summary. A **Liste** for that collection picks up the entry and links to its page. Pages marked **Termine** are also available in the event form selector. The interactive Puck preview lets you test required fields and confirmation messages locally. The static demo disables submissions.

Puck's **Publish** button exposes the resulting JSON under **Lokales JSON-Ergebnis (nicht veröffentlicht)**. To see that edit on the public site, manually replace the chosen fixture page's `content` in [fixtures/sites.ts](fixtures/sites.ts) with the JSON, then build that site.

## Build and check

```sh
SITE_ID=bayern pnpm build:website && SITE_ID=bayern pnpm test:website
SITE_ID=tum pnpm build:website && SITE_ID=tum pnpm test:website
pnpm build:admin
pnpm typecheck
pnpm format:check
cargo build --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

Website builds write to `apps/website/dist/`. Each build replaces that output; copy it to a separate location before building another site if you need both artifacts. Omitting `SITE_ID` selects `bayern`; an unknown ID fails the build. The website test checks the latest build for the selected site's content and the absence of client scripts and hydration markup. If you changed demo headings to try the editing flow, restore the fixture before running these tests. The admin bundle is in `apps/admin/dist/`. Use `pnpm format` to format TypeScript, Astro, and Rust.

## Layout

| Path                   | Responsibility                                                 |
| ---------------------- | -------------------------------------------------------------- |
| `apps/website/`        | Astro static public-site generator                             |
| `apps/admin/`          | Vite, React, and Puck development editor                       |
| `services/api/`        | Rust/Axum API with SQLite revision storage                     |
| `packages/components/` | Shared React components and Puck configuration                 |
| `packages/contracts/`  | Renderer-independent site and content snapshot types           |
| `fixtures/`            | Development site, page and navigation data, and media          |
| `docs/`                | [Architecture](docs/architecture.md) and development decisions |
