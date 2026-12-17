# Release automation with release-please plus attestations

- Status: Proposed
- Date: 2026-12-17

## Context

`package.json` is at 0.0.0 and no release pipeline exists. Conventional
Commits are already enforced, which release-please consumes directly.

## Decision (proposed)

Adopt release-please: a workflow on `push` to `main` keeps a release PR that
bumps `package.json`, updates `CHANGELOG.md`, and creates the `v*` tag and
GitHub release on merge. A release workflow then runs `pnpm run verify`,
builds, generates an SBOM (Syft/CycloneDX), and attests build provenance and
the SBOM with GitHub artifact attestations. If the package is ever published,
use npm Trusted Publishing with provenance instead of a long-lived token.

## Consequences

- Releases become reproducible and verifiable (`gh attestation verify`).
- The release PR must pass the existing Conventional Commits title check.
- Alternatives (semantic-release, Changesets) were rejected for now:
  semantic-release publishes directly from `main`, Changesets adds per-PR
  authoring overhead not yet justified for a single package.
