# Changelog

All notable changes to akulav.github.io are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the site uses [Semantic Versioning](https://semver.org/).
GitHub Pages publishes `main` as it is; each pushed `vX.Y.Z` tag becomes a GitHub release with this file's section as
its notes ([docs/RELEASING.md](docs/RELEASING.md)).

## [Unreleased]

### Added

- A page for every project, `/projects/<repo>/`: what it does, how to start, where its data is kept, screenshots
  where there are some, and related projects. Written by `tools/make-pages.js` from `projects.js`.
- All 13 projects on the home page in five categories, with their real icons.
- Fast Apps.
- CI checks that the project pages are up to date and that their local links work.

### Changed

- Cards open the project's page instead of GitHub.
- The project data moved from `script.js` to `projects.js`.
- AkulavBox is described as it is now: a Rust server with Trove and Tick.
- The desktop apps are listed for Windows and Linux: their macOS builds have stopped.
- README: section links, Documentation and Credits, like in every Akulav repository.

## [1.0.0] - 2026-12-21

The first versioned release of the site.

### Added

- `VERSION`, this changelog and releases: the convention shared by every Akulav repository. Each release has the
  source archives and `akulav.github.io-X.Y.Z-SHA256SUMS.txt`.
- [docs/API.md](docs/API.md): the project data format in `script.js` and what CI checks.
- CI runs on pull requests too and checks the version file against this changelog.

### Changed

- The check workflow is now `ci.yml` (still weekly).
- Hyve's card lists Windows and Linux (macOS support ended in Hyve 0.13.0).
- FleetView's card describes the self-hosted web console and no longer shows a Download button: its releases hold
  only source.
