# RCDS Website Network

This monorepo is the technical foundation for independent public sites for RCDS Bayern and its university groups. One implementation serves all sites: the Astro app builds a separate static site for the selected group, one React/Puck admin app edits content, and one Rust/Axum API will eventually manage it. The shared React components render in both Puck and Astro.

This is a development demo, not the new website or its design. All content comes from local fixtures; the admin and API are not connected.

## Local development

Use Node.js 26 LTS (see [.nvmrc](.nvmrc)), Corepack, and stable Rust (1.85 or newer for edition 2024) with rustfmt and Clippy. With nvm installed, run `nvm install` from the repository root. If Corepack is not already installed, run `npm install --global corepack`.

```sh
corepack enable
pnpm install
```

Run the apps in separate terminals from the repository root:

| Command                        | Local URL                      | Purpose                                                                                      |
| ------------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------- |
| `pnpm dev:website`             | <http://localhost:4321>        | Astro website for the default `bayern` fixture                                               |
| `SITE_ID=tum pnpm dev:website` | <http://localhost:4321>        | Same app for the `tum` fixture; stop the first server before switching                       |
| `pnpm dev:admin`               | <http://localhost:5173>        | One Puck editor with a selector for both fixtures                                            |
| `pnpm dev:api`                 | <http://127.0.0.1:3001/health> | Axum health endpoint returning `{"status":"ok"}`; override the bind address using `API_ADDR` |

To try the integration, choose a fixture in the editor and change the Textblock heading or text. Puck's **Publish** button only exposes the resulting JSON under **Lokales JSON-Ergebnis (nicht veröffentlicht)**. It does not save, deploy, or change the website. To see that edit on the public site, manually replace the chosen fixture page's `content` in [fixtures/sites.ts](fixtures/sites.ts) with the JSON, then build that site.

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
| `services/api/`        | Rust/Axum API scaffold                                         |
| `packages/components/` | Shared React components and Puck configuration                 |
| `packages/contracts/`  | Renderer-independent site and content snapshot types           |
| `fixtures/`            | Development site and page data                                 |
| `docs/`                | [Architecture](docs/architecture.md) and development decisions |
