<div align="center">

<img src="assets/icon.png" alt="akulav" width="128" height="128">

# akulav.github.io

**The home page of every project made by Akulav.**

No frameworks. No build step. No trackers. Plain HTML, CSS and JavaScript, published straight from `main`.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fakulav.github.io&style=for-the-badge&label=akulav.github.io&color=7c5cff)](https://akulav.github.io)
[![Version](https://img.shields.io/github/v/release/Akulav/akulav.github.io?style=for-the-badge&label=version&color=8b5cf6)](CHANGELOG.md)
[![Commits](https://img.shields.io/github/last-commit/Akulav/akulav.github.io/main?style=for-the-badge&label=updated)](https://github.com/Akulav/akulav.github.io/commits/main)
[![Build](https://img.shields.io/github/actions/workflow/status/Akulav/akulav.github.io/ci.yml?branch=main&style=for-the-badge&label=build)](https://github.com/Akulav/akulav.github.io/actions/workflows/ci.yml)

![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-source--available-5c6270?style=flat-square)

[What's on it](#-whats-on-it) · [Run it locally](#-run-it-locally) · [Docs](#-documentation)

### [🌐 Open the site](https://akulav.github.io)

<sub>Every version is a <a href="https://github.com/Akulav/akulav.github.io/releases">GitHub Release</a> with its source archives (.zip, .tar.gz) and their SHA-256 checksums.</sub>

</div>

---

## ✨ What's on it

<table>
<tr>
<td width="50%" valign="top">

### ★ Featured work
Lumen, AkulavBox, AutoNode, Fast Apps, Hyve and Akulav Launcher, each with
its features, platforms and, for the desktop apps, a **Download** button.

</td>
<td width="50%" valign="top">

### 🧰 All projects
All 13, by category, each with its own page: AI & developer tools (Lumen, Akulav Tracker), self-hosted (AkulavBox,
AutoNode, FleetView), files & disks (Fast Apps, Fast File Recovery, Fast Disk Eraser), privacy & security (SeePass,
IPTrail), games & media (Hyve, Akulav Launcher, Tsukimi).

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📦 How they ship
The rules every desktop app follows: one file per system that installs and updates itself, everything kept in the
folder you choose, SHA-256-verified updates, no telemetry.

</td>
<td width="50%" valign="top">

### 🎨 The page itself
An aurora background, a star constellation that reacts to the cursor, tilt-and-spotlight cards and a typing tagline.
Respects `prefers-reduced-motion`.

</td>
</tr>
</table>

## 🚀 Run it locally

```bash
npx http-server -p 5173 -c-1
```

Then open `http://localhost:5173`. Any static file server works.

Everything is served from this repository: no CDNs, no trackers, and the fonts (Space Grotesk, JetBrains Mono; SIL OFL 1.1,
licenses in `assets/fonts`) are self-hosted.

<details>
<summary><b>🛠️ For maintainers: adding a project and publishing</b></summary>

### Adding or changing a project

Everything is data in [`projects.js`](projects.js), described field by field in [docs/API.md](docs/API.md):

1. Add the project with its category, and its icon as `assets/projects/<repo>/icon.png`.
2. Run `node tools/make-pages.js` to write its page in `projects/<repo>/`.
3. Commit both.

### Publishing

GitHub Pages publishes `main` as is. The [CI workflow](.github/workflows/ci.yml) runs on every push, every pull request
and weekly: the shared version check, the scripts parse, the project pages are up to date, every linked repository
exists and every file the pages reference is present. Releases are the versioned record of the site: date the changelog section, bump `VERSION`,
commit `vX.Y.Z: …`, tag `vX.Y.Z` and push the tag ([docs/RELEASING.md](docs/RELEASING.md)). The data format is in
[docs/API.md](docs/API.md).

### Icon

`node tools/make-icon.js` redraws `assets/icon.svg` and `assets/icon.png` (no dependencies).

</details>

## 📚 Documentation

- [docs/API.md](docs/API.md): the project data in `projects.js`, field by field, and what CI checks
- [docs/RELEASING.md](docs/RELEASING.md): versions, the changelog, and how a tag becomes a GitHub Release with checksums
- [CLAUDE.md](CLAUDE.md): notes for AI coding assistants working on this repo
- [CHANGELOG.md](CHANGELOG.md): release history

## 🙏 Credits

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), bundled in `assets/fonts` under the SIL Open Font License 1.1

---

<div align="center">

**Made with ❤️ by [Akulav](https://github.com/Akulav)**

<sub>© 2026 Akulav. Source-available under the <a href="LICENSE">Akulav Source-Available License</a>.</sub>

</div>
