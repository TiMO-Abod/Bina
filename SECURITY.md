# Security Policy

## Supported versions

Only the latest commit on `main` receives security fixes.

## Reporting a vulnerability

**Do not open a public issue for security problems.**

Report vulnerabilities privately through GitHub's private vulnerability reporting:

1. Go to the repository's **Security** tab.
2. Click **Report a vulnerability** (or open
   <https://github.com/TiMO-Abod/T3/security/advisories/new>).
3. Include reproduction steps, affected versions/commit, and impact.

You can expect an initial acknowledgement within a few days. Please give the
maintainer a reasonable window to release a fix before disclosing publicly.

## Repository hardening already in place

- Secret scanning and push protection enabled
- Dependabot alerts and Dependabot security updates enabled
- CodeQL default setup (extended query suite) for JavaScript/TypeScript and Actions
- Private vulnerability reporting enabled
- `main` protected by ruleset `Protect main`:
  - pull request required (no direct pushes)
  - required status checks: `Node / TypeScript`, `Analyze (javascript-typescript)`, `Analyze (actions)`
  - branch deletion and force pushes blocked
- Actions: default `GITHUB_TOKEN` permissions are read-only and every action
  must be pinned to a full commit SHA (`sha_pinning_required`)
- pnpm supply-chain policies (`minimumReleaseAge`, `trustPolicy: no-downgrade`,
  `blockExoticSubdeps`, `strictDepBuilds`)
