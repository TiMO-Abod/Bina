# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial TypeScript workspace: pnpm 12 catalog, Biome 2, TypeScript 7,
  Node.js 26 type stripping and `node:test`.
- CI workflow with SHA-pinned actions and required status checks, plus
  contribution, security, license, and community files.
- pnpm 12 workspace hardening: `catalogMode: strict`, `minimumReleaseAgeStrict`,
  explicit `allowBuilds` for Lefthook, and `audit.level: high`.
- Biome 2.6 rule domains (`test`, `types`), EditorConfig integration, and a
  GitHub-annotated reporter for CI.
- CI gates: coverage thresholds, Knip unused-code detection, `pnpm audit`,
  Conventional Commits PR-title validation, `actionlint`, `zizmor`, Dependency
  Review, and OpenSSF Scorecard.
- Local git hooks via Lefthook: staged Biome fixes and commit-message
  validation.
- Documentation: tooling rationale ([docs/TOOLING.md](docs/TOOLING.md)) and
  engineering standards ([docs/STANDARDS.md](docs/STANDARDS.md)).
- `.node-version` pinning Node.js 26 for local tooling.

### Fixed

- Biome accessibility finding in `assets/icon.svg` (`<title>` for the icon).

### Security

- Required checks cover workflow linting/security analysis and dependency
  review on `main`; `Protect main` requires linear history, squash-only merges,
  and CodeQL code scanning merge protection; tag ruleset protects `v*` tags.
- CodeQL default setup with the extended query suite; secret scanning, push
  protection, Dependabot alerts/security updates, and private vulnerability
  reporting enabled.
