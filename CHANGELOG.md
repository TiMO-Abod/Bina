# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1](https://github.com/TiMO-Abod/Bina/compare/bina-v2.0.0...bina-v2.0.1) (2026-12-19)


### Bug Fixes

* **brand:** Bina icon, badge links, and release tag resolution ([#75](https://github.com/TiMO-Abod/Bina/issues/75)) ([567f6a5](https://github.com/TiMO-Abod/Bina/commit/567f6a5f8d2a49b6a8021ac592d7369c991b26f6))

## [2.0.0](https://github.com/TiMO-Abod/Bina/compare/bina-v1.0.0...bina-v2.0.0) (2026-12-19)


### ⚠ BREAKING CHANGES

* rename to Bina, relicense Apache-2.0 ([#68](https://github.com/TiMO-Abod/Bina/issues/68))

### Features

* **coverage:** self-hosted coverage badge from release assets ([#38](https://github.com/TiMO-Abod/Bina/issues/38)) ([7634413](https://github.com/TiMO-Abod/Bina/commit/76344133839d0cb3cfc154269e96f63c6f554f29))
* **create-bina:** scaffold the Bina environment ([#71](https://github.com/TiMO-Abod/Bina/issues/71)) ([2d4e713](https://github.com/TiMO-Abod/Bina/commit/2d4e71322a2a3beab659f9d514fe47608866e64a))
* **governance:** activate two-person review with TiMO-ViP ([#62](https://github.com/TiMO-Abod/Bina/issues/62)) ([88347eb](https://github.com/TiMO-Abod/Bina/commit/88347eb470231bbfc514156303ad8f80ab964326))
* **governance:** multi-ecosystem package-manager policy ([#56](https://github.com/TiMO-Abod/Bina/issues/56)) ([061f040](https://github.com/TiMO-Abod/Bina/commit/061f0406313c518e4d9322e39a9ed3035b64cb38))
* **npm:** prepare scoped package with trusted publishing ([#22](https://github.com/TiMO-Abod/Bina/issues/22)) ([369bec6](https://github.com/TiMO-Abod/Bina/commit/369bec650021a3f5ab8a6b7600b35cf0c0caf212))
* **release:** OCI SBOM job runs on dispatch ([#49](https://github.com/TiMO-Abod/Bina/issues/49)) ([9712567](https://github.com/TiMO-Abod/Bina/commit/9712567d7e150151429779a31cc3a2ae6ae5f9b2))
* **release:** publish SBOM + attestations to GHCR ([#41](https://github.com/TiMO-Abod/Bina/issues/41)) ([37f8616](https://github.com/TiMO-Abod/Bina/commit/37f8616ebccc8d2098a4e98a4983ff059c8d158f))
* rename to Bina, relicense Apache-2.0 ([#68](https://github.com/TiMO-Abod/Bina/issues/68)) ([9a3d4ea](https://github.com/TiMO-Abod/Bina/commit/9a3d4ea7a75c68ecaef7c13b6770c8782337a08b))
* **test:** property-based tests and OSV scanning ([#7](https://github.com/TiMO-Abod/Bina/issues/7)) ([aa86895](https://github.com/TiMO-Abod/Bina/commit/aa86895685be534d59a358246fe2bd2c97b44540))


### Bug Fixes

* **biome:** skip CHANGELOG formatting for release-please ([#12](https://github.com/TiMO-Abod/Bina/issues/12)) ([50ad18f](https://github.com/TiMO-Abod/Bina/commit/50ad18f63a7d709a8e31ac0a95ded2b4fb4e1024))
* **ci:** remove codecov upload (self-hosted badge covers it) ([#46](https://github.com/TiMO-Abod/Bina/issues/46)) ([f5fd9ec](https://github.com/TiMO-Abod/Bina/commit/f5fd9ecb71f17c378a895bb93cff141eef37969a))
* **coverage:** authenticate branch push with token url ([#43](https://github.com/TiMO-Abod/Bina/issues/43)) ([9cbafe9](https://github.com/TiMO-Abod/Bina/commit/9cbafe99be78a4ef988c690da4b05d8fd5012909))
* **coverage:** serve badge from raw coverage branch (shields-safe) ([#42](https://github.com/TiMO-Abod/Bina/issues/42)) ([ca10e95](https://github.com/TiMO-Abod/Bina/commit/ca10e9526558b951ead704cf3f735f090f585a1a))
* **create-bina:** biome cleanliness and platform-independent edge tests ([#74](https://github.com/TiMO-Abod/Bina/issues/74)) ([08937c4](https://github.com/TiMO-Abod/Bina/commit/08937c441a3def17a661e5ac09f91b8cef730c14))
* **docs:** exclude CHANGELOG.md from markdownlint ([#14](https://github.com/TiMO-Abod/Bina/issues/14)) ([65de891](https://github.com/TiMO-Abod/Bina/commit/65de891f5263d5fc731402c595c2dd7478e363a0))
* **docs:** replace dead pnpm 12 blog link ([#36](https://github.com/TiMO-Abod/Bina/issues/36)) ([c15699d](https://github.com/TiMO-Abod/Bina/commit/c15699dcc0075b1e3e4c09bf5cff1edd720843dd))
* **governance:** release-tag pinning, shrinkwrap rejection, publishing docs ([#57](https://github.com/TiMO-Abod/Bina/issues/57)) ([4188d25](https://github.com/TiMO-Abod/Bina/commit/4188d2584a262b1208fafcda8b1c9751a77ef226))
* **license:** add LICENSES/MIT.txt for REUSE compliance ([#27](https://github.com/TiMO-Abod/Bina/issues/27)) ([a879656](https://github.com/TiMO-Abod/Bina/commit/a87965656a90dec33af3f36ae61819e2f1b2499c))
* **npm:** scope publish job to releases; dispatch uses next ([#44](https://github.com/TiMO-Abod/Bina/issues/44)) ([e9cf2f5](https://github.com/TiMO-Abod/Bina/commit/e9cf2f50aedd58eb2868271755cfc9c0dd7a0521))
* **package:** main entrypoint + usage docs (stability 0.4.2) ([#59](https://github.com/TiMO-Abod/Bina/issues/59)) ([64073a5](https://github.com/TiMO-Abod/Bina/commit/64073a5c23ac436a1841e00bd13a30cfb32cbdaa))
* **release:** anchor oras checksum grep to tarball filename ([#51](https://github.com/TiMO-Abod/Bina/issues/51)) ([270c7ba](https://github.com/TiMO-Abod/Bina/commit/270c7bac827ef034582900e942ad0a751e18df9a))
* **release:** checkout in OCI job for version resolution ([#50](https://github.com/TiMO-Abod/Bina/issues/50)) ([8dc1fc6](https://github.com/TiMO-Abod/Bina/commit/8dc1fc6c8dc832785de13197cf5b4601cb9abca6))
* **release:** name attestation bundles for signed-releases detection ([#32](https://github.com/TiMO-Abod/Bina/issues/32)) ([739cb63](https://github.com/TiMO-Abod/Bina/commit/739cb63578d22577c4db30d38ffc7be804fee7d7))
* **release:** oras attach requires --artifact-type flag ([#53](https://github.com/TiMO-Abod/Bina/issues/53)) ([d5d60f3](https://github.com/TiMO-Abod/Bina/commit/d5d60f30af0ffdea33946a720d2d9491ff89304f))
* **release:** robust bundle upload and dispatchable npm publish ([#30](https://github.com/TiMO-Abod/Bina/issues/30)) ([36b5605](https://github.com/TiMO-Abod/Bina/commit/36b560546a243949ed167cc54e83640ef4410ab1))
* **release:** save oras tarball with upstream filename ([#52](https://github.com/TiMO-Abod/Bina/issues/52)) ([bae2879](https://github.com/TiMO-Abod/Bina/commit/bae287966ddc36b5ae6b4c91ed93809a5acc2970))
* **release:** upload attestation bundles as release assets ([#26](https://github.com/TiMO-Abod/Bina/issues/26)) ([9e2cf31](https://github.com/TiMO-Abod/Bina/commit/9e2cf31564bdcc5f41c7ffd6b559c0d23fa9e62f))
* **release:** verify oras tarball against upstream checksums ([#47](https://github.com/TiMO-Abod/Bina/issues/47)) ([a0463e3](https://github.com/TiMO-Abod/Bina/commit/a0463e3523638c5f78570fb8d3f8639b2ddca4ea))

## [1.0.0](https://github.com/TiMO-Abod/Bina/compare/v0.4.3...v1.0.0) (2026-12-18)


### ⚠ BREAKING CHANGES

* rename to Bina, relicense Apache-2.0 ([#68](https://github.com/TiMO-Abod/Bina/issues/68))

### Features

* rename to Bina, relicense Apache-2.0 ([#68](https://github.com/TiMO-Abod/Bina/issues/68)) ([9a3d4ea](https://github.com/TiMO-Abod/Bina/commit/9a3d4ea7a75c68ecaef7c13b6770c8782337a08b))

## [0.4.3](https://github.com/TiMO-Abod/T3/compare/v0.4.2...v0.4.3) (2026-12-18)


### Features

* **governance:** activate two-person review with TiMO-ViP ([#62](https://github.com/TiMO-Abod/T3/issues/62)) ([88347eb](https://github.com/TiMO-Abod/T3/commit/88347eb470231bbfc514156303ad8f80ab964326))

## [0.4.2](https://github.com/TiMO-Abod/T3/compare/v0.4.1...v0.4.2) (2026-12-18)


### Bug Fixes

* **package:** main entrypoint + usage docs (stability 0.4.2) ([#59](https://github.com/TiMO-Abod/T3/issues/59)) ([64073a5](https://github.com/TiMO-Abod/T3/commit/64073a5c23ac436a1841e00bd13a30cfb32cbdaa))

## [0.4.1](https://github.com/TiMO-Abod/T3/compare/v0.4.0...v0.4.1) (2026-12-18)


### Bug Fixes

* **governance:** release-tag pinning, shrinkwrap rejection, publishing docs ([#57](https://github.com/TiMO-Abod/T3/issues/57)) ([4188d25](https://github.com/TiMO-Abod/T3/commit/4188d2584a262b1208fafcda8b1c9751a77ef226))

## [0.4.0](https://github.com/TiMO-Abod/T3/compare/v0.3.0...v0.4.0) (2026-12-18)


### Features

* **governance:** multi-ecosystem package-manager policy ([#56](https://github.com/TiMO-Abod/T3/issues/56)) ([061f040](https://github.com/TiMO-Abod/T3/commit/061f0406313c518e4d9322e39a9ed3035b64cb38))
* **release:** OCI SBOM job runs on dispatch ([#49](https://github.com/TiMO-Abod/T3/issues/49)) ([9712567](https://github.com/TiMO-Abod/T3/commit/9712567d7e150151429779a31cc3a2ae6ae5f9b2))


### Bug Fixes

* **release:** anchor oras checksum grep to tarball filename ([#51](https://github.com/TiMO-Abod/T3/issues/51)) ([270c7ba](https://github.com/TiMO-Abod/T3/commit/270c7bac827ef034582900e942ad0a751e18df9a))
* **release:** checkout in OCI job for version resolution ([#50](https://github.com/TiMO-Abod/T3/issues/50)) ([8dc1fc6](https://github.com/TiMO-Abod/T3/commit/8dc1fc6c8dc832785de13197cf5b4601cb9abca6))
* **release:** oras attach requires --artifact-type flag ([#53](https://github.com/TiMO-Abod/T3/issues/53)) ([d5d60f3](https://github.com/TiMO-Abod/T3/commit/d5d60f30af0ffdea33946a720d2d9491ff89304f))
* **release:** save oras tarball with upstream filename ([#52](https://github.com/TiMO-Abod/T3/issues/52)) ([bae2879](https://github.com/TiMO-Abod/T3/commit/bae287966ddc36b5ae6b4c91ed93809a5acc2970))
* **release:** verify oras tarball against upstream checksums ([#47](https://github.com/TiMO-Abod/T3/issues/47)) ([a0463e3](https://github.com/TiMO-Abod/T3/commit/a0463e3523638c5f78570fb8d3f8639b2ddca4ea))

## [0.3.0](https://github.com/TiMO-Abod/T3/compare/v0.2.2...v0.3.0) (2026-12-18)


### Features

* **coverage:** self-hosted coverage badge from release assets ([#38](https://github.com/TiMO-Abod/T3/issues/38)) ([7634413](https://github.com/TiMO-Abod/T3/commit/76344133839d0cb3cfc154269e96f63c6f554f29))
* **release:** publish SBOM + attestations to GHCR ([#41](https://github.com/TiMO-Abod/T3/issues/41)) ([37f8616](https://github.com/TiMO-Abod/T3/commit/37f8616ebccc8d2098a4e98a4983ff059c8d158f))


### Bug Fixes

* **ci:** remove codecov upload (self-hosted badge covers it) ([#46](https://github.com/TiMO-Abod/T3/issues/46)) ([f5fd9ec](https://github.com/TiMO-Abod/T3/commit/f5fd9ecb71f17c378a895bb93cff141eef37969a))
* **coverage:** authenticate branch push with token url ([#43](https://github.com/TiMO-Abod/T3/issues/43)) ([9cbafe9](https://github.com/TiMO-Abod/T3/commit/9cbafe99be78a4ef988c690da4b05d8fd5012909))
* **coverage:** serve badge from raw coverage branch (shields-safe) ([#42](https://github.com/TiMO-Abod/T3/issues/42)) ([ca10e95](https://github.com/TiMO-Abod/T3/commit/ca10e9526558b951ead704cf3f735f090f585a1a))
* **npm:** scope publish job to releases; dispatch uses next ([#44](https://github.com/TiMO-Abod/T3/issues/44)) ([e9cf2f5](https://github.com/TiMO-Abod/T3/commit/e9cf2f50aedd58eb2868271755cfc9c0dd7a0521))

## [0.2.2](https://github.com/TiMO-Abod/T3/compare/v0.2.1...v0.2.2) (2026-12-18)


### Bug Fixes

* **docs:** replace dead pnpm 12 blog link ([#36](https://github.com/TiMO-Abod/T3/issues/36)) ([c15699d](https://github.com/TiMO-Abod/T3/commit/c15699dcc0075b1e3e4c09bf5cff1edd720843dd))
* **release:** name attestation bundles for signed-releases detection ([#32](https://github.com/TiMO-Abod/T3/issues/32)) ([739cb63](https://github.com/TiMO-Abod/T3/commit/739cb63578d22577c4db30d38ffc7be804fee7d7))

## [0.2.1](https://github.com/TiMO-Abod/T3/compare/v0.2.0...v0.2.1) (2026-12-18)


### Bug Fixes

* **release:** robust bundle upload and dispatchable npm publish ([#30](https://github.com/TiMO-Abod/T3/issues/30)) ([36b5605](https://github.com/TiMO-Abod/T3/commit/36b560546a243949ed167cc54e83640ef4410ab1))

## [0.2.0](https://github.com/TiMO-Abod/T3/compare/v0.1.0...v0.2.0) (2026-12-17)


### Features

* **npm:** prepare scoped package with trusted publishing ([#22](https://github.com/TiMO-Abod/T3/issues/22)) ([369bec6](https://github.com/TiMO-Abod/T3/commit/369bec650021a3f5ab8a6b7600b35cf0c0caf212))


### Bug Fixes

* **license:** add LICENSES/MIT.txt for REUSE compliance ([#27](https://github.com/TiMO-Abod/T3/issues/27)) ([a879656](https://github.com/TiMO-Abod/T3/commit/a87965656a90dec33af3f36ae61819e2f1b2499c))
* **release:** upload attestation bundles as release assets ([#26](https://github.com/TiMO-Abod/T3/issues/26)) ([9e2cf31](https://github.com/TiMO-Abod/T3/commit/9e2cf31564bdcc5f41c7ffd6b559c0d23fa9e62f))

## 0.1.0 (2026-12-17)


### Features

* **test:** property-based tests and OSV scanning ([#7](https://github.com/TiMO-Abod/T3/issues/7)) ([aa86895](https://github.com/TiMO-Abod/T3/commit/aa86895685be534d59a358246fe2bd2c97b44540))


### Bug Fixes

* **biome:** skip CHANGELOG formatting for release-please ([#12](https://github.com/TiMO-Abod/T3/issues/12)) ([50ad18f](https://github.com/TiMO-Abod/T3/commit/50ad18f63a7d709a8e31ac0a95ded2b4fb4e1024))
* **docs:** exclude CHANGELOG.md from markdownlint ([#14](https://github.com/TiMO-Abod/T3/issues/14)) ([65de891](https://github.com/TiMO-Abod/T3/commit/65de891f5263d5fc731402c595c2dd7478e363a0))

## [Unreleased]

### Added

- SBOM and attestation bundles pushed as OCI artifacts to GHCR (GitHub Packages
  tab now reflects the project's supply-chain evidence).
- README badge row completed: npm version/downloads, Node engines, OpenSSF Baseline,
  Conventional Commits, Keep a Changelog.
- Node 22 (maintenance LTS) added to the CI matrix; self-hosted coverage badge
  (shields endpoint from release assets); `next` npm channel via manual prerelease dispatch; `SUPPORT.md`,
  discussion templates, `REUSE.toml`-backed licensing and an Allstar config
  (activates once the app is installed).
- Git workflow governance: branch naming (`<type>/<slug>`) enforced in CI,
  worktree/fork guidance, DCO + signing everywhere; repository labels, release
  milestones, and a welcome announcement discussion.
- REUSE badge (API verified: compliant).
- `LICENSES/MIT.txt` added for full REUSE v3.3 compliance.
- Release workflow uploads the Sigstore attestation bundles (`.intoto.jsonl`)
  alongside release assets so OpenSSF Scorecard detects signed releases.
- `SECURITY_INSIGHTS.yml` (OpenSSF Security Insights v1.1.0) and a manual
  dispatch trigger for the Scorecard workflow.
- npm publishing readiness: scoped package `@timo-abod/t3` with exports/types,
  Trusted Publishing (OIDC provenance) job gated by `NPM_PUBLISH`, and
  `REUSE.toml` licensing declaration.
- Release verification instructions (`gh attestation verify`), secrets
  policy, threat model, VEX statement for the katex advisory, and
  collaborator-escalation policy (OpenSSF Baseline L3 evidence).
- Governance and contribution-authorization docs: `docs/GOVERNANCE.md`,
  DCO sign-off requirement in CONTRIBUTING.md.
- OpenSSF Best Practices badge (project 18318).
- Release process: release-please commits are amended and signed locally
  before merging so `required_signatures` passes on release PRs.
- Initial TypeScript workspace: pnpm 12 catalog, Biome 2, TypeScript 7,
  Node.js 26 type stripping and `node:test`.
- CI workflow with SHA-pinned actions and required status checks, plus
  contribution, security, license, and community files.
- pnpm 12 workspace hardening: `catalogMode: strict`, `minimumReleaseAgeStrict`
  (7-day release age aligned with the Dependabot cooldown), explicit
  `allowBuilds` for Lefthook, and `audit.level: high`.
- Documentation quality gates: markdownlint-cli2, cspell, a weekly lychee link
  check, and Lefthook markdownlint for staged Markdown.
- Architecture decision records under `docs/adr/`.
- SSH-signed commits and tags enforced by `required_signatures`.
- release-please runs with a dedicated minimal-scope `RELEASE_PLEASE_TOKEN`
  secret so release PRs trigger the required checks (GITHUB_TOKEN-created PRs
  do not trigger workflows).
- Release automation: release-please release PRs plus an artifact workflow
  that verifies, builds, and attests build provenance and a CycloneDX SBOM on
  published releases.
- Dependabot patch/minor auto-merge policy after all required checks.
- Property-based tests for the Conventional Commits parser with fast-check.
- OSV-Scanner: scheduled full scan with code scanning upload and a PR-mode
  diff scan; `osv-scanner.toml` documents the one ignored advisory.
- VS Code recommendations for Biome, EditorConfig, markdownlint, cspell,
  GitHub Actions and YAML.

### Changed

- Dependabot security updates disabled on purpose; advisories are covered by
  `pnpm audit` (high+), OSV-Scanner and Dependency Review. Re-enable when
  `micromark-extension-math` widens its `katex` range.
- Dependabot ignores `katex`: the advisory fix is not resolvable in range
  and covered by `pnpm audit`.
- `minimumReleaseAge` raised from 3 to 7 days to match the Dependabot
  cooldown; catalog pins moved to the newest mature versions (Biome 2.6.10,
  Knip 6.55.0, Lefthook 2.3.2).
- Coverage thresholds raised to 100% for lines, branches and functions;
  `firstLine` in `src/conventional.ts` was rewritten to avoid an unreachable
  branch.
- Biome 2.6 rule domains (`test`, `types`), EditorConfig integration, and a
  GitHub-annotated reporter for CI.
- CI gates: 100% coverage thresholds, Knip unused-code detection, `pnpm audit`,
  Conventional Commits PR-title validation, `actionlint`, `zizmor`, Dependency
  Review, and OpenSSF Scorecard.
- Local git hooks via Lefthook: staged Biome fixes and commit-message
  validation.
- Documentation: tooling rationale ([docs/TOOLING.md](docs/TOOLING.md)) and
  engineering standards ([docs/STANDARDS.md](docs/STANDARDS.md)).
- `.node-version` pinning Node.js 26 for local tooling.

### Fixed

- Release workflow: rename downloaded attestation bundles to `*.intoto.jsonl`
  so OpenSSF Scorecard detects signed releases.
- Release workflow: robust attestation-bundle upload (bash nullglob; no glob failure) and
  npm publish available via manual dispatch (validates the Trusted Publisher).
- `CHANGELOG.md` is excluded from Biome formatting and markdownlint
  (release-please owns its style; cspell still covers it).
- Biome accessibility finding in `assets/icon.svg` (`<title>` for the icon).

### Security

- Required checks cover workflow linting/security analysis and dependency
  review on `main`; `Protect main` requires linear history, squash-only merges,
  and CodeQL code scanning merge protection; tag ruleset protects `v*` tags.
- CodeQL default setup with the extended query suite; secret scanning, push
  protection, Dependabot alerts/security updates, and private vulnerability
  reporting enabled.
