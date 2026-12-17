# CodeQL default setup instead of an advanced workflow

- Status: Accepted
- Date: 2026-12-17

## Context

Code scanning is required. The default setup needs no workflow file, while the
advanced workflow is required for custom query packs and adds maintenance.

## Decision

Use GitHub's CodeQL default setup with the extended query suite for
JavaScript/TypeScript and Actions. The `Protect main` ruleset adds code
scanning merge protection (error-level alerts and high/critical security
alerts block merges).

## Consequences

- Scorecard's SAST check scores 6/10 because it cannot see a workflow file;
  accepted until custom queries are needed (then supersede with an advanced
  workflow and update required checks).
- Analysis names remain `Analyze (javascript-typescript)` and
  `Analyze (actions)`, which are the required checks.
