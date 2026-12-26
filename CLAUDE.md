# CLAUDE.md

Notes for working on **akulav.github.io**, the home page of every project made by Akulav. Plain HTML, CSS and
JavaScript: no framework, no build step, no trackers. GitHub Pages publishes `main` as-is.

## Files

- `index.html` — page structure
- `projects.js` — the data of every project and category; the home page's cards and the project pages are built from it
- `script.js` — renders the home page's cards; background, tilt and typing effects for all pages
- `projects/<repo>/index.html` — **generated** by `node tools/make-pages.js` from `projects.js`; never edit by hand
- `assets/projects/<repo>/` — each project's icon and screenshots (demo data only)
- `style.css` — all styling
- `tools/make-icon.js` — regenerates the site icon
- `.github/workflows/ci.yml` — CI (on push, pull requests and weekly): the shared version check, the scripts parse, the
  project pages match `projects.js`, every `repo:` in `projects.js` must exist as a public `Akulav/<repo>` (renaming or
  making a repo private breaks it), and every local file the pages reference exists.
- `VERSION`, `CHANGELOG.md`, `.github/workflows/release.yml` — releases are the versioned record of the site:
  commit `vX.Y.Z: <summary>`, tag `vX.Y.Z`, push the tag (docs/RELEASING.md). Pages still publishes `main` as is.
- `docs/API.md` — the project data format in `projects.js`

## Run and verify

- Preview: the `site` config in `.claude/launch.json` serves the folder on port 5173 (`npx http-server`).
- After changing `projects.js`: `node tools/make-pages.js`.
- `node --check script.js` and `node tools/make-pages.js --check` before committing.

## Rules

- Some repositories are left out on purpose. Add a project only when the owner asks for it by name.
- **Everything committed to `main` is published.** Never commit scratch files, local tooling output or anything
  private. `graphify-out/` is git-ignored for this reason; keep it that way.
- Project cards are built with `innerHTML` from the hardcoded list in `projects.js`. That is safe only because the data
  is static: never feed fetched or user-provided text into those templates.
- External links use `target="_blank" rel="noopener"`.
- Keep it dependency-free: no CDNs, analytics or web fonts from third parties.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships. It is local only (`graphify-out/` is git-ignored).

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question. Read raw files only for lines the graph or an earlier read already located.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
