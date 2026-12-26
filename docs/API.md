# API reference

akulav.github.io is a static page with no server, no build step and no requests to other sites. Its only "API" is
the **project data** in `projects.js`, which every card and project page is built from, and the **checks** CI runs
on it. This page documents both: what each field does, how and why.

| Interface | Where |
|---|---|
| [Project data](#project-data) | `projects.js` (`categories`, `projects`) |
| [Project pages](#project-pages) | `tools/make-pages.js` → `projects/<repo>/index.html` |
| [Checks](#checks) | `.github/workflows/ci.yml` |
| [Releases](#releases) | `.github/workflows/release.yml`, [RELEASING.md](RELEASING.md) |

---

## Project data

### `categories`

```js
{ id: "files", title: "Files & disks", desc: "…" }   // id: the link on the home page (/#files)
```

### `projects`

```js
{
  repo: "seepass",            // GitHub repository under Akulav/, and the page's address: /projects/seepass/
  title: "SeePass",
  icon: "icon.svg",           // optional: file in assets/projects/<repo>/, "icon.png" when left out
  category: "privacy",        // a category id
  featured: true,             // optional: also a large card under Featured work (needs `features`)
  lang: "Rust",               // main language
  platforms: DESKTOP,         // free text: "Windows · Linux" (DESKTOP), "Self-hosted", …
  accent: "#5b7cff",          // the card's and page's accent colour
  release: true,              // optional: adds "Download ↓" linking to releases/latest
  tagline: "…",               // one short sentence: small card and top of the page
  desc: "…",                  // one or two sentences: large card and page
  features: ["…"],            // featured projects only: about five short labels
  shots: [{ file: "a.png", w: 1000, h: 660, alt: "…", caption: "…" }], // optional: in assets/projects/<repo>/
  sections: [{ title: "…", items: ["…"] }],                            // "What it does" (four)
  steps: ["…"],               // "Getting started"
  note: "…",                  // optional: a limit or credit worth knowing
  data: "…",                  // where the user's data is kept
}
```

### Rules

- **`release: true` only for apps that publish a program file per system** (the desktop apps): the button sends
  visitors straight to the latest release's downloads. Web apps and projects whose releases hold only source
  archives leave it out.
- **The data must stay static text.** Cards are built with `innerHTML` from these strings, which is safe only because
  nothing fetched or typed by a visitor ever goes into them.
- External links open with `target="_blank" rel="noopener"`.
- Order in the lists is the order on the page.
- Screenshots are public: only demo data in them.

## Project pages

`node tools/make-pages.js` writes one plain HTML page per project, `projects/<repo>/index.html`, and removes the pages
of projects that are gone from the data. The pages are committed, so GitHub Pages still publishes `main` as it is.
Run it after every change to `projects.js`; don't edit the pages by hand. `--check` changes nothing and fails when a
page is out of date.

## Checks

`.github/workflows/ci.yml` runs on every push to `main`, every pull request, weekly on Mondays (a renamed, deleted or
privatised repository is caught even when the site itself didn't change) and before every release:

| Check | Why |
|---|---|
| `bash .github/scripts/version.sh` | `VERSION` equals the newest `CHANGELOG.md` release (the same check in every Akulav repository) |
| `node --check` on every script | A syntax error would leave the page without cards |
| `node tools/make-pages.js --check` | The committed pages match `projects.js` |
| Every `repo:` exists as a public `Akulav/<repo>` (`gh api`) | A card must never link to a missing repository |
| Every local `href`/`src` in `index.html` and the project pages exists | No broken links, styles, scripts or images |

## Releases

GitHub Pages publishes `main` as it is; releases are the versioned record of the site. Pushing a tag `vX.Y.Z` that
matches `VERSION` publishes a release with the default source archives and `akulav.github.io-X.Y.Z-SHA256SUMS.txt`
(SHA-256 of `akulav.github.io-X.Y.Z.zip` and `.tar.gz`). See [RELEASING.md](RELEASING.md).
