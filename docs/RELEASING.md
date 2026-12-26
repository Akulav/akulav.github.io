# Versions and releases

akulav.github.io follows the same versioning and release convention as every Akulav web app (AkulavBox, AutoNode, Workshop, GirlfriendAI, e-Management ANSC, Michelle, University Archive, akulav.github.io).

## Versions

- **[Semantic versioning](https://semver.org/)**: `MAJOR.MINOR.PATCH`. Breaking change (data, configuration or API that no longer works as before) → major; new feature → minor; fix → patch.
- **One version file**, the source of truth: `VERSION`. Nothing else carries it: GitHub Pages publishes `main` as it is, and releases are the versioned record of the site.
- **`CHANGELOG.md`** in the [Keep a Changelog](https://keepachangelog.com/) layout. Work in progress goes under `## [Unreleased]`; a release turns it into `## [X.Y.Z] - YYYY-MM-DD`, with `### Added`, `### Changed`, `### Fixed`, `### Removed` or `### Security` subsections. The newest release is always at the top.
- **The release commit** is titled `vX.Y.Z: <what changed, in a few words>` and tagged **`vX.Y.Z`**.

## Releasing

1. Bump the version file and move the `[Unreleased]` notes under a new `## [X.Y.Z] - YYYY-MM-DD` heading.
2. Check locally: `bash .github/scripts/version.sh` prints the version, or says what disagrees.
3. Commit as `vX.Y.Z: …`, tag `vX.Y.Z`, push the commit and the tag.

Pushing the tag runs [`.github/workflows/release.yml`](../.github/workflows/release.yml):

1. the CI checks run again ([`ci.yml`](../.github/workflows/ci.yml), called as a reusable workflow);
2. `version.sh vX.Y.Z` checks that the tag equals the version file and that `CHANGELOG.md` has that version's section, and prints the section;
3. `gh release create` publishes the GitHub Release with that section as its notes. GitHub attaches **Source code (zip)** and **Source code (tar.gz)** itself;
4. the two archives are downloaded exactly as the release page serves them and their SHA-256 checksums are uploaded as **`<repo>-X.Y.Z-SHA256SUMS.txt`**.

Nothing is built: GitHub Pages serves the files as they are.

## Checking a download

```bash
sha256sum -c akulav.github.io-X.Y.Z-SHA256SUMS.txt --ignore-missing
```

(On Windows: `Get-FileHash akulav.github.io-X.Y.Z.zip -Algorithm SHA256` and compare with the line in the file.)

## CI

[`ci.yml`](../.github/workflows/ci.yml) runs on every push to `main` and every pull request, with two jobs:

- **Version**: the same in every repository, `bash .github/scripts/version.sh`.
- **Checks**: this project's own: the scripts parse, the project pages match `projects.js`, every project exists as a public `Akulav/<repo>`, and every local file the pages reference exists. It also runs weekly, so a renamed or deleted repository is caught even when the site didn't change.
