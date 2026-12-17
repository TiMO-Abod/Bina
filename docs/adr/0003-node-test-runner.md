# node:test as the test runner with enforced coverage thresholds

- Status: Accepted
- Date: 2026-12-17

## Context

Tests are few and pure; a test framework would add dependencies without
adding capability.

## Decision

Use Node's built-in runner (`node --test`) with `node:assert/strict` and
Node's built-in coverage. `pnpm run test:coverage` enforces 100% line and
function coverage and 100% branch coverage for `src/**/*.ts`, excluding test
files.

## Consequences

- No Vitest/Jest dependency or config surface.
- TypeScript type stripping (Node 26) runs `.ts` tests directly; the runner is
  verified on Node 26 (CI) and Node >=24 locally.
- Unreachable defensive branches are avoided in code so 100% branch coverage
  stays meaningful.
