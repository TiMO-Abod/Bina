# pnpm 12 workspace as the package manager

- Status: Accepted
- Date: 2026-12-17

## Context

Bina needs strict dependency discipline: one source of truth for versions,
supply-chain policies, and a workspace ready for future packages.

## Decision

Use pnpm 12 (Rust rewrite) with a root `pnpm-workspace.yaml` holding the
catalog, `catalogMode: strict`, `minimumReleaseAge` (7 days, strict),
`trustPolicy: no-downgrade`, `strictDepBuilds` + explicit `allowBuilds`,
`blockExoticSubdeps`, and `audit.level: high`. CI installs with
`require-lockfile: true`.

## Consequences

- New dependencies are added to the catalog automatically and must use
  `"catalog:"` in manifests.
- Freshly published versions are blocked for 7 days; emergency fixes need a
  reviewed `minimumReleaseAgeExclude` entry linked to an issue.
- npm, Yarn Berry and Bun were rejected in favor of pnpm's policy surface
  (see docs/TOOLING.md for the comparison).
