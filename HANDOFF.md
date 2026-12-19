# Bina — current state and handoff

> Authoritative snapshot for continuing this repository **in a fresh session**.
> Everything below is verified against GitHub/npm/shields on 2026-12-19.
> English `README.md` is canonical; this file is the operational record.

## 1. Identity and environment

| Item                | Value                                                                                                     |
| ------------------- | --------------------------------------------------------------------------------------------------------- |
| Repository          | `https://github.com/TiMO-Abod/Bina.git` (renamed from T3)                                                 |
| Local checkout      | `C:\Users\GYM\.t3\projects\t3` (directory name is legacy)                                                 |
| Current `main` HEAD | `567f6a5` — `fix(brand): Bina icon, badge links, and release tag resolution (#75)`                        |
| License             | Apache-2.0 (relicense was a breaking change in PR #68)                                                    |
| Packages            | `@timo-abod/bina` (root), `@timo-abod/create-bina` (`packages/create-bina`)                               |
| Node                | `>=22.18`; CI matrix 22 / 24 / 26; `.node-version` pins 26                                                |
| pnpm                | `12.29.0` (via `packageManager`); Biome 2; TypeScript type stripping                                      |
| Contributors        | **TiMO-Abod** (author, signed commits) · **TiMO-ViP** (required approving review)                         |
| Protection          | PR-only `main`, TiMO-ViP approval, required checks, squash + linear history, DCO, SSH-signed commits/tags |

Quick commands (from the checkout root):

```bash
git status -sb; git log --oneline -3
pnpm exec biome check .        # authoritative lint/format exit code (see §7)
pnpm run verify                # Biome + types + Knip + docs + coverage(100%) + build
gh pr checks <n> --repo TiMO-Abod/Bina
gh run list --repo TiMO-Abod/Bina --workflow release.yml --limit 5
```

## 2. What is actually live (registry / GitHub)

| Surface                       | Reality on 2026-12-19                                                                                                                                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| npm `@timo-abod/bina`         | `latest = 1.0.0` only (released 2026-12-18). **2.0.0 is not published** — the release workflow failed with `ENEEDAUTH`.                                                                                                                                            |
| npm `@timo-abod/create-bina`  | **404 — never published.** Trusted Publisher cannot be configured before the first publish.                                                                                                                                                                        |
| GitHub releases               | `bina-v2.0.0` and `create-bina-v1.1.0` created 2026-12-19 06:55Z with signed build provenance, CycloneDX SBOM, attestation bundles and coverage summary uploaded as assets.                                                                                        |
| GHCR `ghcr.io/timo-abod/bina` | Not populated by the two v2 runs: the OCI job tried `gh release download v2.0.0` but the real tag is `bina-v2.0.0` (fixed in PR #75; applies to **future** releases).                                                                                              |
| REUSE                         | `api.reuse.software/badge/github.com/TiMO-Abod/Bina` = **compliant** after registering `github.com/TiMO-Abod/Bina` in the REUSE API UI.                                                                                                                            |
| Best Practices entry          | `bestpractices.dev/projects/18368` (old 18318 = 404). Passing criteria 100%; Silver/Gold/Baseline data entered but level stuck at `passing` because the app overwrites `achieve_silver`. Upstream bug: <https://github.com/ossf/best-practices-badge/issues/3177>. |
| Dependabot                    | 1 open **low** alert (`katex`, via the docs toolchain); non-blocking.                                                                                                                                                                                              |
| Open PR                       | #76 `chore: release main` proposes `bina 2.0.1` — generated automatically from the fix commit in #75. **Do not merge while npm publishing is broken.** Close it if stale; regenerate only when ready to publish.                                                   |

### Badge inventory

| Badge                                                    | Status / meaning                                                                                                                                   |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI / CodeQL / Scorecard / REUSE                          | Green and correct.                                                                                                                                 |
| Coverage                                                 | Self-hosted endpoint from the `coverage` branch (`coverage-summary.json`), not Codecov.                                                            |
| npm version                                              | Shows `v1.0.0` — mirrors the registry honestly until 2.0.0 is published.                                                                           |
| npm downloads                                            | Shields returns `package not found or too new` even though `@timo-abod/bina@1.0.0` exists; an index/caching lag on Shields/npm, not a repo defect. |
| node                                                     | Fixed in #75: URL now `/node/v/%40timo-abod%2Fbina` → renders `>=22.18.0`. (Old URL pointed at `@timo-abod/t3` → `package not found`.)             |
| Best Practices Gold / Baseline                           | Data complete, level stuck upstream (see above).                                                                                                   |
| pnpm / Conventional Commits / Keep a Changelog / License | Static, correct.                                                                                                                                   |

## 3. Work log — every merged change that matters

| PR      | Date (2026-12) | What it did                                                                                                                                                   |
| ------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #64–#67 | 18             | Brand prep, Best Practices Gold enablement, self-explaining repository docs, architecture depth pass.                                                         |
| #68     | 18 21:21       | **Breaking**: rename T3 → Bina, relicense Apache-2.0, package `@timo-abod/bina`.                                                                              |
| #69     | 18 21:26       | Release `v1.0.0` — npm publish + TP exercised and approved.                                                                                                   |
| #70     | 18 22:00       | Best Practices badges repointed 18318 → 18368.                                                                                                                |
| #71     | 19 06:20       | New `@timo-abod/create-bina` scaffolder + 100% coverage gate extended to `packages/*/src/**`.                                                                 |
| #72     | 19             | Stale release PR (cut before #71, red CI) — closed; regenerated as #73.                                                                                       |
| #73     | 19 06:55       | Two-package release: `bina 2.0.0` + `create-bina 1.1.0`. Release workflow built successfully but npm (`ENEEDAUTH`) and OCI (`release not found`) jobs failed. |
| #74     | 19 06:43       | `create-bina` biome cleanliness + platform-independent edge tests (root cause: local Windows `pnpm run check` silently exited 0 on biome errors).             |
| #75     | 19 16:35       | Bina icon, node badge fix, Arabic badge sync, OCI tag resolution from release tag, npm publish directory by release tag. **Current HEAD.**                    |

## 4. Outstanding work — exact manual steps

These require interaction with npmjs (login + UI); they cannot be completed from CI or this repo alone.

1. **Trusted Publisher for `@timo-abod/bina`** — npmjs.com → package → Settings → Trusted Publisher → GitHub Actions: owner `TiMO-Abod`, repo `Bina`, workflow `release.yml`. After saving, re-run the `Publish / npm` job of run `50456938813` (`bina: v2.0.0`) **or** approve its staged version on npmjs. Verify with `npm view @timo-abod/bina dist-tags` (`latest` must equal `2.0.0`; beware stale staged approvals overwriting `latest`).
2. **First publish of `@timo-abod/create-bina`** — it is 404, so TP cannot be configured yet. Publish once manually from `packages/create-bina` with `npm publish --access public` (using a logged-in npm account with publish rights), then add the same Trusted Publisher settings for it. Subsequent releases use the auto path. With the #75 fix, the release workflow chooses `packages/create-bina` as the working directory for `create-bina-*` tags.
3. **OCI to GHCR for the two existing releases** — the old jobs resolved tag `v2.0.0` instead of `bina-v2.0.0` / `create-bina-v1.1.0`; the SBOM and attestation bundles are already attached to the GitHub releases, so this is a publication-to-GHCR gap only. The #75 workflow fix covers future releases; for old ones either re-run the fixed OCI job after checking out the current workflow or push the existing assets manually with `oras`.
4. **Best Practices level** — all data filled; do not keep re-entering it. Follow upstream issue #3177 for recalculation.
5. **Downloads badge** — leave as is; it self-corrects when Shields refreshes npm index data.
6. **PR #76** — close it unless you intend to ship `2.0.1`; a release PR regenerates from Conventional Commits on `main`.

## 5. Design decisions to preserve

- **npm is the only TS distribution channel.** No GitHub Packages/GPR install; GHCR is used only for OCI SBOM/attestations. No Codecov — coverage badge is self-hosted on a `coverage` branch.
- **Every addition goes through PR + required checks + TiMO-ViP review.** No direct pushes to `main`. Historical records ("Created in T3 Code", `t3.codes`, the 0.4.3 walkthrough, old tags) are kept intentionally.
- **Release flow:** merge work → release-please PR → rebase/sign release commit as TiMO-Abod → TiMO-ViP approval → green checks → squash merge → GitHub release → `release.yml` build/attest → staged npm publish (manual approval) + GHCR OCI.
- **Multi-package release** uses `.release-please-config.json` / `.release-please-manifest.json` for `.` and `packages/create-bina`; tags are `bina-vX.Y.Z` and `create-bina-vX.Y.Z`. Workflows must derive the publish directory and the release tag from `github.event.release.tag_name`, never from the root `package.json` version.
- **`create-bina`** scaffolds a pinned Bina release into a project, writes `bina.json` (base tag/commit/tarball SHA-256) and a "Built on Bina" mark; zero runtime dependencies; 100% coverage gate includes `packages/*/src/**` (CLI glue excluded).
- **Windows trap:** `pnpm run check` can exit 0 locally while Biome reports errors; CI uses bash and fails. Trust `pnpm exec biome check .` locally. release-please can emit changelog whitespace that Biome rejects — format it on the release branch before merging.

## 6. File map (where to change what)

| Path                                                            | Purpose                                                                   |
| --------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `README.md` / `README.ar.md`                                    | Public entry points, badges, quick start (English canonical).             |
| `HANDOFF.md`                                                    | This operational snapshot — update when state changes.                    |
| `ROADMAP.md`                                                    | Shipped / now / next / not-doing.                                         |
| `docs/STANDARDS.md`                                             | Engineering contract: branches, coverage, release, npm publishing policy. |
| `docs/GOVERNANCE.md`                                            | Two-maintainer roles, ruleset, enforcement.                               |
| `docs/adr/`                                                     | Architecture Decision Records (0007 release, 0008 signing, …).            |
| `.release-please-config.json` / `.release-please-manifest.json` | Multi-package release configuration and versions.                         |
| `.github/workflows/release.yml`                                 | Build, attest, npm stage publish, OCI SBOM push.                          |
| `.github/workflows/release-please.yml`                          | Automated release PRs on `main`.                                          |
| `.github/workflows/ci.yml`                                      | Node 22/24/26, Biome, types, Knip, docs, coverage, actionlint, zizmor.    |
| `packages/create-bina/`                                         | Scaffolder source, tests and its own changelog.                           |
| `assets/icon.svg`                                               | Bina mark (replaced the old T3 "T").                                      |
| `REUSE.toml`, `LICENSES/`, `NOTICE`                             | Apache-2.0/REUSE compliance.                                              |

## 7. Starting a new environment from Bina

1. Fork or copy the repository; keep the workflows, ruleset, CODEOWNERS and required checks.
2. Rename the package and project identifiers, then re-register the new canonical repo in REUSE (`api.reuse.software`) and bestpractices.dev (a new project entry, not a fork of 18368).
3. Configure Trusted Publisher in npm for **each** package (owner/repo/workflow `release.yml`) and set the `NPM_PUBLISH=true` repository variable. Publish the first version of any new package manually, then enable TP.
4. Add the second maintainer to the ruleset review count and `.github/CODEOWNERS`; enable signed commits, squash-only merges, linear history, protected tags, secret scanning and private vulnerability reporting.
5. Run `pnpm install && pnpm verify && pnpm run audit`; do the [release walkthrough](examples/release-0.4.3-walkthrough.md) end to end once. Record deviations as ADRs.

## 8. Evidence and links

- Releases: <https://github.com/TiMO-Abod/Bina/releases/tag/bina-v2.0.0>, <https://github.com/TiMO-Abod/Bina/releases/tag/create-bina-v1.1.0>
- Failed publish runs: `50456938813` (bina), `50456939850` (create-bina) — both `Publish / npm` failed `ENEEDAUTH`; `Publish / OCI` failed `release not found`.
- REUSE: <https://api.reuse.software/info/github.com/TiMO-Abod/Bina>
- Best Practices: <https://www.bestpractices.dev/en/projects/18368> · upstream bug <https://github.com/ossf/best-practices-badge/issues/3177>
- Scorecard: <https://scorecard.dev/viewer/?uri=github.com/TiMO-Abod/Bina>
- npm: <https://www.npmjs.com/package/@timo-abod/bina>
