# Conventional Commits with a custom parser instead of commitlint

- Status: Accepted
- Date: 2026-12-17

## Context

Commit messages and PR titles must follow Conventional Commits because squash
merges use the PR title as the commit subject. commitlint would add a large
dependency tree for rules we do not need yet.

## Decision

Implement the parser in `src/conventional.ts` (tested) and reuse it in the
Lefthook `commit-msg` hook and the CI PR-title check. Types, scope charset,
length limit and Git-generated headers are encoded there.

## Consequences

- One small, typed, tested module instead of 100+ transitive dependencies.
- Richer rule sets (subject-case, type-enum configuration) require parser
  changes; adopt commitlint only if those become necessary.
