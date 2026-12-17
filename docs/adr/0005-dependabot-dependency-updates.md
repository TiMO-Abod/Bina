# Dependabot for dependency updates, with a 7-day cooldown

- Status: Accepted
- Date: 2026-12-17

## Context

Dependencies (npm packages and GitHub Actions) need automated updates with a
conventional, reviewable flow.

## Decision

Dependabot runs weekly (Monday 06:00 UTC) for npm and GitHub Actions, groups
updates per ecosystem, uses `chore` commit-message prefixes, and applies
`cooldown.default-days: 7` to version updates (security updates ignore
cooldown).

## Consequences

Security updates are deliberately disabled (repo setting): the only current
advisory (katex, GHSA-238p-pmpm-9mq7) cannot be resolved in range and makes
every security-update run fail with `security_update_not_possible`. Advisory
coverage is provided by `pnpm audit` (high+), OSV-Scanner (schedule + PR diff)
and Dependency Review; re-enable security updates once the upstream range
widens.

- Update PRs wait a week after release, matching `minimumReleaseAge: 10080`.
- Pending verification: whether Dependabot updates versions in
  `pnpm-workspace.yaml` catalogs. If not, migrate version updates to Renovate
  (keep Dependabot security updates only); never run both tools.
