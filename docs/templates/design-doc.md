# Design document: <capability name>

Copy this file to `docs/designs/<slug>.md` when designing a new capability that
changes workflows, the ruleset, the release pipeline or the package surface.
Keep it short enough that a maintainer can review it in one sitting.
Decisions that survive go into an ADR (see `docs/adr/0000-template.md`).

## Context and problem

What is the current state, and what problem forces a change? Link the evidence
(failed runs, issues, incidents). State the constraint that makes this hard.

## Goals

- Outcome 1 (verifiable — name the check or command that proves it)
- Outcome 2

## Non-goals

- Explicitly out of scope items, so scope creep has something to point at.

## Estimate

The back-of-envelope step: expected CI wall time (name the checks that will
run), blast radius on `main` protection (which ruleset parameters), rollout
cost and rollback cost. A change you cannot estimate is a change you cannot
review.

## Design

The proposal. Include a Mermaid diagram when flow or components change:

```mermaid
flowchart LR
  A[Before] --> B[After]
```

Name every touched file and workflow. If it touches `main` protection, say
exactly which ruleset parameters change and why the trade-off is acceptable.

## Alternatives considered

| Alternative   | Why not |
| ------------- | ------- |
| Do nothing    |         |
| Alternative 2 |         |

## Rollout plan

Ordered, reversible steps; each step lands through its own PR with required
checks (this repository does not merge without them).

## Verification plan

- Exact commands to run locally (e.g. `pnpm verify`) and what green looks like.
- The CI evidence expected on the implementing PR.
- The post-merge verification (registry checks, badge checks, live behavior).

## Risks and mitigations

| Risk | Mitigation |
| ---- | ---------- |

## Links

- ADRs: `docs/adr/…`
- Issues / incidents
