<img src="assets/icon.svg" width="64" height="64" alt="">

# Bina

[![CI](https://github.com/TiMO-Abod/Bina/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TiMO-Abod/Bina/actions/workflows/ci.yml)
[![CodeQL](https://github.com/TiMO-Abod/Bina/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/TiMO-Abod/Bina/actions/workflows/github-code-scanning/codeql)
[![OpenSSF Best Practices Gold](https://www.bestpractices.dev/projects/18368/badge)](https://www.bestpractices.dev/en/projects/18368)
[![REUSE status](https://api.reuse.software/badge/github.com/TiMO-Abod/Bina)](https://api.reuse.software/info/github.com/TiMO-Abod/Bina)
[![coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/TiMO-Abod/Bina/coverage/coverage-summary.json&cacheSeconds=3600)](https://github.com/TiMO-Abod/Bina/blob/main/docs/STANDARDS.md)
[![npm version](https://img.shields.io/npm/v/@timo-abod/bina?logo=npm)](https://www.npmjs.com/package/@timo-abod/bina)
[![npm downloads](https://img.shields.io/npm/dm/@timo-abod/bina)](https://www.npmjs.com/package/@timo-abod/bina)
[![pnpm](https://img.shields.io/badge/pnpm-12.29.0-F69220?logo=pnpm)](https://pnpm.io/)
[![node](https://img.shields.io/node/v/%40timo-abod%2Fbina)](https://nodejs.org/)
[![Baseline](https://www.bestpractices.dev/projects/18368/baseline)](https://www.bestpractices.dev/projects/18368)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow)](https://www.conventionalcommits.org/)
[![Keep a Changelog](https://img.shields.io/badge/Keep%20a%20Changelog-1.1.0-purple)](https://keepachangelog.com/en/1.1.0/)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/TiMO-Abod/Bina/badge)](https://scorecard.dev/viewer/?uri=github.com/TiMO-Abod/Bina)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)

Created in [T3 Code](https://t3.codes). Available in
[العربية](README.ar.md) (English is canonical).

Bina is a TypeScript workspace scaffolded with **pnpm 12**, **Biome 2**, and
**Node.js 26** (TypeScript type stripping + built-in test runner). Every change
to `main` goes through a pull request and must pass quality, security, and
dependency checks.

## Contents

[Install](#install-as-a-package) ·
[Requirements](#requirements) ·
[Quick start](#quick-start) ·
[Scripts](#scripts) ·
[Project structure](#project-structure) ·
[Quality and security](#quality-and-security-defaults) ·
[Adopting Bina](#adopting-bina-in-your-environment) ·
[Contributing & Support](#contributing--support)

Deeper reading: [Architecture](docs/ARCHITECTURE.md) ·
[Glossary](docs/GLOSSARY.md) · [Roadmap](ROADMAP.md) ·
[Resources](docs/RESOURCES.md) · [ADRs](docs/adr/) ·
[Design-doc template](docs/templates/design-doc.md) ·
[Release walkthrough](examples/release-0.4.3-walkthrough.md) ·
**Current state and handoff: [HANDOFF.md](HANDOFF.md)**

## Adopting Bina in your environment

Fork or copy the repository, keep the workflows and ruleset, swap `src/` for
your code. Time-boxed path:

| Horizon         | Do                                                                                                                                                                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Short (~1 h)    | Clone, run `pnpm verify`, read the [architecture](docs/ARCHITECTURE.md) and the [glossary](docs/GLOSSARY.md).                                                                                                                                 |
| Medium (~1 day) | Register the Trusted Publisher on npmjs, set `NPM_PUBLISH=true`, configure branch protection, add your second maintainer to `.github/CODEOWNERS` and the ruleset review count.                                                                |
| Long (a week)   | Activate the dormant templates you need (see [STANDARDS.md](docs/STANDARDS.md) "Multi-ecosystem package managers"), run the [release walkthrough](examples/release-0.4.3-walkthrough.md) once end to end, and record your deviations as ADRs. |

## Install as a package

> **Status (2026-12-19):** `1.0.0` is live on npm; `2.0.0` and `create-bina`
> have GitHub releases but their npm publish jobs need Trusted Publisher setup.
> See [HANDOFF.md](HANDOFF.md) for the exact current state and next steps.

```bash
npm install @timo-abod/bina
```

Then import it:

```ts
import { APP_NAME } from "@timo-abod/bina"

console.log(APP_NAME) // "Bina"
```

The package is ESM-only (`type: "module"`) with shipped TypeScript
declarations (`exports["."].types`); Node.js `>=22.18` is required.

Publishing uses npm **Trusted Publishing** (OIDC provenance, no long-lived
tokens) and is gated by the `NPM_PUBLISH` repository variable; see
[docs/STANDARDS.md](docs/STANDARDS.md).

## Requirements

- [Node.js](https://nodejs.org/) `>=22.18` (CI tests Node 22/24/26; `.node-version` pins Node 26)
- [pnpm](https://pnpm.io/) `12.29.0` (pinned through `packageManager`; pnpm
  downloads the exact version automatically)

## Quick start

```bash
pnpm install        # installs dependencies and local Git hooks
pnpm run verify     # Biome, typecheck, Knip, coverage, build
pnpm run audit      # high/critical advisory gate
```

## Scripts

| Script                   | Description                                           |
| ------------------------ | ----------------------------------------------------- |
| `pnpm run verify`        | Full local gate (Biome, types, Knip, coverage, build) |
| `pnpm run check`         | Biome check over the repository                       |
| `pnpm run check:ci`      | Biome check with GitHub annotations                   |
| `pnpm run check:fix`     | Apply safe Biome fixes                                |
| `pnpm run check:unused`  | Knip: unused files, exports and dependencies          |
| `pnpm run lint`          | Biome linter only                                     |
| `pnpm run format`        | Format files in place                                 |
| `pnpm run format:check`  | Check formatting without writing                      |
| `pnpm run typecheck`     | TypeScript check (`tsc --noEmit`)                     |
| `pnpm run test`          | Node.js built-in test runner (`.test.ts` files)       |
| `pnpm run test:coverage` | Tests with 100% line/branch/function thresholds       |
| `pnpm run lint:docs`     | markdownlint-cli2 over Markdown docs                  |
| `pnpm run spellcheck`    | cspell over Markdown docs                             |
| `pnpm run build`         | Emit JavaScript + declarations to `dist/`             |
| `pnpm run audit`         | `pnpm audit` at high severity                         |

## Project structure

```text
.
├─ .github/
│  ├─ workflows/ci.yml              # Biome, types, Knip, coverage, build, audit, actionlint, zizmor
│  ├─ workflows/dependency-review.yml
│  ├─ workflows/scorecard.yml       # OpenSSF Scorecard (push + weekly)
│  ├─ workflows/links.yml           # Weekly lychee link check
│  ├─ workflows/release-please.yml  # Automated release PRs
│  ├─ workflows/release.yml         # Verify + build + SBOM + attestations
│  ├─ workflows/dependabot-auto-merge.yml
│  ├─ workflows/osv-scanner.yml     # OSV.dev advisory scans (schedule + PR)
│  ├─ ISSUE_TEMPLATE/               # Issue forms
│  ├─ dependabot.yml                # Weekly npm + Actions version updates
│  ├─ CODEOWNERS
│  └─ PULL_REQUEST_TEMPLATE.md
├─ docs/
│  ├─ TOOLING.md                    # Tool research, features and comparisons
│  ├─ STANDARDS.md                  # Engineering and security standards
│  └─ adr/                          # Architecture Decision Records
├─ scripts/                         # Type-checked maintenance scripts
├─ src/                             # Application source + tests
├─ .release-please-config.json      # Release PR configuration
├─ .markdownlint-cli2.yaml          # Markdown lint rules
├─ osv-scanner.toml                 # OSV-Scanner advisory ignores
├─ biome.json                       # Linter, formatter, assist
├─ cspell.json                      # Spellcheck words and ignores
├─ knip.json                        # Unused-code configuration
├─ lefthook.yml                     # Local Git hooks
├─ pnpm-workspace.yaml              # Workspace + catalog + supply-chain policy
├─ tsconfig.json                    # Editor/typecheck config
└─ tsconfig.build.json              # Production build config
```

## Quality and security defaults

- **pnpm 12**: strict catalog mode, 7-day release age, `trustPolicy:
  no-downgrade`, explicit build approval, exotic-subdependency blocking, and
  `audit.level: high`. CI installs with a frozen lockfile requirement.
- **Biome 2**: recommended rules plus `test` and `types` domains, EditorConfig
  support, organize imports, and GitHub annotations in CI.
- **Tests**: Node's built-in runner with 100% coverage thresholds and
  fast-check property tests; **Knip**
  catches unused files, exports and dependencies; **Lefthook** enforces checks
  locally.
- **Docs**: markdownlint and cspell gate the documentation; lychee checks
  links weekly. Decisions are recorded as ADRs under [docs/adr](docs/adr/).
- **CI**: SHA-pinned actions, minimal token permissions, `actionlint`, `zizmor`,
  Dependency Review, CodeQL, OSV-Scanner, OpenSSF Scorecard and Dependabot.
- **Releases**: release-please automation with attested artifacts (build
  provenance + CycloneDX SBOM) on every published release.
- **Repository**: squash-only merges, linear history, required checks, CodeQL
  code scanning merge protection, required signed commits, protected `v*`
  tags, secret scanning with push protection, and private vulnerability
  reporting.

### Verify a release

Release assets are attested. Verify integrity and identity from a machine with
the `gh` CLI:

```bash
gh attestation verify dist-<tag>.zip --repo TiMO-Abod/Bina
```

A passing check confirms the asset was built by this repository's release
workflow (the attestation embeds the workflow and the source digest, matching
the published SBOM `sbom.cdx.json`).

See [docs/TOOLING.md](docs/TOOLING.md) for the full tooling rationale and
comparisons, and [docs/STANDARDS.md](docs/STANDARDS.md) for the development
contract.

## Contributing & Support

See [CONTRIBUTING.md](CONTRIBUTING.md) and
[SUPPORT.md](SUPPORT.md). Please report security issues privately as
described in [SECURITY.md](SECURITY.md).

## License

[Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) © TiMO-Abod
