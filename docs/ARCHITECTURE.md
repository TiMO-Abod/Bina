# Architecture

Bina is a governed TypeScript workspace that ships a hardened release pipeline.
Treat this document like a system-design doc for that pipeline: it is a small
distributed system, so it gets the same treatment — numbers first, trade-offs
as tables, failure modes named, consistency patterns made explicit. Individual
decisions live in [docs/adr/](adr/); enforcement rules in
[docs/STANDARDS.md](STANDARDS.md).

## Numbers first (measured, not aspirational)

| Quantity                              | Measured value                                                    | Source                           |
| ------------------------------------- | ----------------------------------------------------------------- | -------------------------------- |
| Full required-checks matrix on `main` | **~34 s** wall time (all jobs parallel)                           | `ci.yml` run on main, 2026-12-18 |
| Slowest CI job (pull_request)         | CodeQL `Analyze (javascript-typescript)` ~50–60 s                 | CI runs                          |
| Fastest CI jobs                       | Governance / OSV ~7–13 s                                          | CI runs                          |
| Release pipeline (tag → published)    | Build/attest 29 s + npm 14 s + GHCR 14 s, **~1–2 min end to end** | release run 50369097934          |
| Release asset payload                 | ~1.6 MB total (attestations 654 KB, SBOM 475 KB, dist 3.2 KB)     | v0.4.3 assets                    |
| Published package                     | 9 files, 16.8 KB unpacked                                         | npm registry                     |
| Review capacity                       | 2 maintainers; every PR needs exactly 1 cross-review              | ruleset                          |
| Historical throughput                 | 65 merged PRs, 7 releases in ~2 days of history                   | main log                         |

The design implication: the pipeline is latency-cheap, so the governance can
afford to be strict — blocking on 10 checks and a cross-review costs minutes,
not hours. Optimization effort should go into review throughput, not CI speed.

## Availability: three independent delivery surfaces

Delivered artifacts exist in three places; unavailability requires all three
to fail together:

| Surface          | What it serves                        | Failure impact                                   |
| ---------------- | ------------------------------------- | ------------------------------------------------ |
| GitHub releases  | dist + SBOM + attestations (zip form) | Source of truth; nothing else fails              |
| npm registry     | `@timo-abod/bina` installs            | Consumers cannot install; GHCR still serves SBOM |
| GHCR (`t3/sbom`) | SBOM + attestations as OCI            | SBOM unavailable; installs unaffected            |

Using the nines framing from availability engineering: the _publishing_
dependency is npm's uptime, while the _evidence_ dependency (attestations)
survives npm outages because it lives in releases and GHCR. Registry outage →
graceful degradation (installs fail, evidence does not). The reverse is not
true, which is why attestations are also mirrored — evidence matters more.

## Consistency patterns, mapped

The primer's consistency patterns describe this pipeline exactly:

- **`main` = strong consistency.** Squash-only, linear history, signed; the
  ruleset makes interleaved writes impossible.
- **Release branches = eventual consistency.** release-please reconciles
  `main` → release PR after every merge; convergence is guaranteed by the bot
  re-running on each push.
- **npm/GHCR = read replicas with a write gate.** A version becomes public
  only after the staged-publishing approval — a deliberate write barrier that
  trades availability (minutes) for correctness (no accidental publishes).
- **Local clones = eventual.** `git pull --ff-only` is the sync protocol;
  the signed-history rule makes divergence detectable.

## Trade-offs

Every major decision as a trade-off table (what was chosen, what was given up).

### Squash-only merges

| Pros                                                      | Cons                                                                       |
| --------------------------------------------------------- | -------------------------------------------------------------------------- |
| Linear history: revert = revert one PR                    | Loses individual commit granularity                                        |
| Merge commit is GitHub-signed (satisfies signatures rule) | Local branch commits never touch `main` (bus-factor evidence lives in PRs) |
| Rollback and changelog both map 1:1 to PRs                | Multi-commit PRs need squashed review context                              |

### Staged publishing vs direct `npm publish`

| Pros (chosen: staged)                                  | Cons                                             |
| ------------------------------------------------------ | ------------------------------------------------ |
| Human gate before anything reaches the registry        | Requires an interactive approval per release     |
| OIDC still provides provenance at stage time           | Two-step process can drift (see dist-tag lesson) |
| A bad build can be discarded with zero registry impact | Adds latency between tag and installability      |

### OIDC Trusted Publishing vs long-lived `NPM_TOKEN`

| Pros (chosen: OIDC)                                      | Cons                                                                                                      |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| No secret to leak, rotate or scope                       | Requires the npmjs Trusted Publisher config to match the workflow filename exactly (learned the hard way) |
| Token lives for minutes; blast radius = one workflow run | Any workflow-filename change breaks publishing until reconfigured                                         |
| Provenance is generated automatically                    | Not portable off GitHub Actions                                                                           |

### Ruleset vs classic branch protection

| Pros (chosen: ruleset)                                         | Cons                                                            |
| -------------------------------------------------------------- | --------------------------------------------------------------- |
| Signed-commits and code-scanning rules branch protection lacks | Harder to discover; settings live in the API/UI rules tab       |
| Enforced for admins unless bypassed explicitly                 | Bypass actors are easy to add wrongly (learned with Dependabot) |
| Multiple rulesets compose per target                           | Bulk edits need the API                                         |

### Single tool (Biome) vs ESLint + Prettier

| Pros (chosen: Biome)                               | Cons                                                       |
| -------------------------------------------------- | ---------------------------------------------------------- |
| One config, one dependency, one cache; CI job ~2 s | Smaller plugin ecosystem; custom rules are limited         |
| Consistent formatting decisions, no plugin drift   | Team must accept Biome's opinions (documented in ADR 0002) |

### Node built-in test runner vs Jest/Vitest

| Pros (chosen: node --test)                                  | Cons                                                |
| ----------------------------------------------------------- | --------------------------------------------------- |
| Zero extra dependencies; coverage in core                   | Fewer reporters/plugins; snapshot testing is manual |
| Coverage thresholds enforced by CLI flags in `package.json` | Ecosystem tooling (UI, watch modes) is thinner      |

### Dormant templates vs always-on ecosystems

| Pros (chosen: dormant)                              | Cons                                                |
| --------------------------------------------------- | --------------------------------------------------- |
| Zero CI cost for ecosystems nobody uses yet         | Activation requires a deliberate copy + first build |
| Governance ships with the template (checker + docs) | Templates can drift from tooling until activated    |

### SBOM format: CycloneDX

| Pros (chosen)                                                          | Cons                                    |
| ---------------------------------------------------------------------- | --------------------------------------- |
| First-class pnpm support (`@cyclonedx/cyclonedx-npm`), VEX notes embed | SPDX weaker for component relationships |
| Readable by Scorecard/Dependency-Review ecosystems                     | —                                       |

## Failure modes and single points of failure

| Component fails                                         | Immediate effect                                     | Detection                                 | Mitigation                                        | Residual risk                                            |
| ------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- | ------------------------------------------------- | -------------------------------------------------------- |
| GitHub Actions unavailable                              | No CI → merges blocked by ruleset                    | Red checks / merge blocked                | None needed; block-on-red is the design           | Whole repo frozen (accepted: correctness > availability) |
| npmjs outage or a Trusted Publisher configuration error | Stage publish fails at release                       | Red `Publish / npm` job                   | Fix config; re-run release workflow               | Releases delayed, nothing lost                           |
| GHCR outage                                             | SBOM OCI push fails                                  | Red `Publish / OCI` job                   | Re-run; SBOM still in release assets              | Evidence path degraded only                              |
| release-please bot failure                              | No release PR opened                                 | Missing release PR after `fix/feat` merge | Open manually or re-run workflow                  | Release delay                                            |
| Loss of one maintainer (bus factor 2)                   | Reviews still possible; **no self-merge**            | —                                         | Two maintainers by ruleset; add third when active | Accepted                                                 |
| npm token/registry compromise                           | Attacker cannot publish (no token exists; OIDC-only) | —                                         | Staged publishing + provenance                    | Attack surface = npmjs account 2FA                       |
| Security key loss (release signer)                      | Cannot sign release-branch commits                   | Signing failure at commit                 | Second maintainer's key can re-sign               | Key backup discipline                                    |
| Dependabot drift                                        | Old actions/dependencies                             | Weekly run output                         | Scheduled scans + `pnpm audit`                    | —                                                        |

## Component deep-dive: the workflows

| Workflow                                 | Trigger                      | Permissions                                                    | Security model                                                  | Failure behavior                                               |
| ---------------------------------------- | ---------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------- |
| `ci.yml`                                 | push/PR to main              | `contents: read`                                               | Pinned SHAs, no secrets, concurrency cancel                     | Red = merge blocked by ruleset                                 |
| `release.yml`                            | release published / dispatch | per-job least privilege (`id-token: write`, `packages: write`) | OIDC only; oras pinned+checksum-verified                        | Per-job independent; publish skipped unless `NPM_PUBLISH=true` |
| `release-please.yml`                     | push to main                 | minimal                                                        | Bot PRs are re-signed by humans before merge                    | See failure table                                              |
| `dependency-review.yml`                  | PR                           | `contents: read`                                               | License allowlist + severity gate                               | Red = merge blocked                                            |
| `osv-scanner.yml`                        | PR diff + schedule           | read-only                                                      | VEX-style ignores only with documented rationale                | Red = merge blocked                                            |
| `scorecard.yml`                          | schedule + branch protection | read-only                                                      | Publishes score to the badge                                    | Non-blocking                                                   |
| `links.yml`, `dependabot-auto-merge.yml` | schedule/PR                  | minimal                                                        | Auto-merge only for patch/minor **after** an approval (ruleset) | Non-blocking                                                   |

The permission posture: `permissions: {}` at workflow level, then per-job
minimum. No workflow holds a long-lived secret; `GITHUB_TOKEN` + OIDC only.

## How to approach a change (the Bina framework)

The primer's interview framework, applied to a governance repository:

1. **Scope** — name the problem with evidence (failed run, incident, badge
   criterion). Define what will NOT change.
2. **Estimate** — which checks will run, expected CI wall time, blast radius
   on `main` protection, rollback cost.
3. **Design** — touched files, one Mermaid diagram if flow changes, and the
   ruleset parameters it touches (see [docs/templates/design-doc.md](templates/design-doc.md)).
4. **Trade-offs** — write the table; if you cannot state the cons, you have
   not understood the change.
5. **Rollout** — ordered, reversible PRs; each lands green and reviewed.
6. **Verify** — exact commands + expected evidence, then post-merge checks
   (registry, badges, live behavior). The examples walkthrough is the model.

## Key decisions

See [docs/adr/](adr/): pnpm 12 workspace + supply-chain policies (0001), Biome 2
as the single tool (0002), Node test runner (0003), the Conventional Commits
parser (0004), Dependabot strategy (0005), CodeQL default setup (0006), release
automation (0007), signed commits and tags (0008).
