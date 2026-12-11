# Instructions for coding agents

- Prioritize editorial usability. Non-technical administrators should be able to edit and publish without learning HTML, Git, or deployment tools.
- Keep public websites static-first. Ordinary pages must continue to work when the backend or editor is offline. Reserve runtime requests and client JavaScript for features that actually need them.
- Keep one shared implementation, component library, admin application, and backend. Sites vary through their own data and configuration, not forks or separate backend installations. Enforce future site permissions at the API boundary.
- Design editable content components for Puck. Use the same React implementation in the editor and on the public site. Keep structural elements, such as headers and layouts, under application control.
- Make visual decisions incrementally with the project owner. Do not silently replace established design decisions or treat development fixtures as a design specification.
- Implement independently of the legacy site. Do not copy its source code, CSS, or templates. Reuse editorial content or media only when the necessary rights are established.
- Do not implement functionality, provisioning, or visual design prematurely. Follow the scope of the current task.
- Use English for source code and technical documentation. German is the default language for public sites and the editorial interface.
- See [README.md](README.md) for development commands and [docs/architecture.md](docs/architecture.md) for application boundaries and open decisions.
