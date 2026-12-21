# API reference

akulav.github.io is a static page with no server, no build step and no requests to other sites. Its only "API" is
the **project data** at the top of `script.js`, which every card on the page is built from, and the **checks** CI runs
on it. This page documents both: what each field does, how and why.

| Interface | Where |
|---|---|
| [Project data](#project-data) | `script.js` (`pinned`, `more`, `LANG_COLORS`) |
| [Checks](#checks) | `.github/workflows/ci.yml` |
| [Releases](#releases) | `.github/workflows/release.yml`, [RELEASING.md](RELEASING.md) |

---

## Project data

### `pinned`: featured projects (large cards)

```js
{
  repo: "lumen",              // GitHub repository under Akulav/; the card links to github.com/Akulav/<repo>
  title: "Lumen",             // card heading
  icon: "✨",                 // emoji shown on the card
  lang: "Rust",               // main language, shown in the footer
  platforms: ALL3,            // free text: "Windows · Linux · macOS" (ALL3), "Self-hosted", …
  accent: "#ff7a3d",          // the card's accent colour (CSS colour)
  release: true,              // optional: adds "Download ↓" linking to releases/latest
  desc: "…",                  // one or two sentences
  features: ["…", "…"],       // short feature list (about five)
}
```

### `more`: other projects (small cards)

```js
{ repo: "tsukimi", title: "Tsukimi", icon: "🌙", lang: "Rust", release: true, desc: "…" }
```

Same meaning as above, without `platforms`, `accent` or `features`. The accent comes from `LANG_COLORS[lang]`
(JavaScript, Python, Rust; anything else gets the default violet).

### Rules

- **`release: true` only for apps that publish a program file per system** (the desktop apps): the button sends
  visitors straight to the latest release's downloads. Web apps and projects whose releases hold only source
  archives leave it out.
- **The data must stay static text.** Cards are built with `innerHTML` from these strings, which is safe only because
  nothing fetched or typed by a visitor ever goes into them.
- External links open with `target="_blank" rel="noopener"`.
- Order in each list is the order on the page.

## Checks

`.github/workflows/ci.yml` runs on every push to `main`, every pull request, weekly on Mondays (a renamed, deleted or
privatised repository is caught even when the site itself didn't change) and before every release:

| Check | Why |
|---|---|
| `bash .github/scripts/version.sh` | `VERSION` equals the newest `CHANGELOG.md` release (the same check in every Akulav repository) |
| `node --check script.js` | The script parses; a syntax error would leave the page without cards |
| Every `repo:` exists as a public `Akulav/<repo>` (`gh api`) | A card must never link to a missing repository |
| Every local `href`/`src` in `index.html` exists | No broken styles, scripts or images |

## Releases

GitHub Pages publishes `main` as it is; releases are the versioned record of the site. Pushing a tag `vX.Y.Z` that
matches `VERSION` publishes a release with the default source archives and `akulav.github.io-X.Y.Z-SHA256SUMS.txt`
(SHA-256 of `akulav.github.io-X.Y.Z.zip` and `.tar.gz`). See [RELEASING.md](RELEASING.md).
