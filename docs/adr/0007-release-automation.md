# Release automation with release-please plus attestations

- Status: Accepted
- Date: 2026-12-17

## Context

`package.json` is at 0.0.0 and no release pipeline exists. Conventional
Commits are already enforced, which release-please consumes directly.

## Decision

Adopt release-please: `.github/workflows/release-please.yml` runs on `main`,
keeps an open release PR titled `chore(release): <version>` that bumps
`package.json` and rewrites `CHANGELOG.md`, and on merge creates the `v*` tag
and GitHub release. Config lives in `.release-please-config.json` and
`.release-please-manifest.json`. A second workflow
(`.github/workflows/release.yml`) runs on `release: published`: it verifies
the tagged tree, builds, packages `dist/`, generates a CycloneDX SBOM from
`pnpm-lock.yaml` (anchore/sbom-action), and attests build provenance and the
SBOM through `actions/attest` with `id-token`, `attestations` and
`artifact-metadata` permissions. Artifacts upload to the release and are
verifiable with `gh attestation verify`. If the package is ever published,
use npm Trusted Publishing with provenance instead of a long-lived token.

## Consequences

- Releases become reproducible and verifiable; `chore`/`docs`-only history
  does not produce a release, so the first release waits for a `feat`/`fix`.
- The release PR must pass the existing Conventional Commits title check and
  all required checks.
- Alternatives rejected: semantic-release (publishes directly from `main`,
  harder to review) and Changesets (per-PR authoring overhead for a single
  package).
