# Architecture

T3 is a governed TypeScript workspace that ships a hardened release pipeline. This
document is the high-level design (the "how the system fits together"); individual
decisions live in [docs/adr/](adr/) and the rules that enforce them in
[docs/STANDARDS.md](STANDARDS.md).

## What T3 is

A base repository any environment can adopt: it binds contribution quality,
supply-chain security, and release automation into one reproducible workflow,
and proves every claim with CI evidence.

## Contribution flow

```mermaid
flowchart LR
  A[Contributor
signed + DCO commits] --> B[Pull request]
  B --> C{Required checks
9 contexts}
  C -->|pass| D{Approving review
required, ruleset}
  D -->|approved| E[Squash merge
GitHub-signed]
  E --> F[main]
  F --> G[release-please]
  G --> H[Release PR
re-signed locally]
  H --> D
```

- Every commit: SSH-signed and `Signed-off-by` (DCO). The ruleset rejects the rest.
- Two-person review: `required_approving_review_count: 1` enforced on every PR,
  including release PRs (the release author needs the other maintainer).
- Squash-only merges keep `main` linear; GitHub web-flow signs the merge commit.

## Release pipeline

```mermaid
flowchart LR
  R[GitHub release tag] --> V[Verify
biome, typecheck, tests 100%, build]
  V --> P[Package dist]
  P --> S[SBOM
CycloneDX from pnpm-lock]
  P --> A1[Attest build provenance]
  S --> A2[Attest SBOM]
  A1 --> U[Upload release assets
.intoto.jsonl, sbom.cdx.json]
  U --> N[npm: stage publish
OIDC, --tag latest]
  U --> O[GHCR: oras push
sbom + attestations]
  N --> W[npmjs approval
governance gate]
```

- Publishing uses **Trusted Publishing (OIDC)**: no long-lived `NPM_TOKEN` exists.
- Every npm version is **staged** first and published only after an explicit
  approval on npmjs.com — the human gate.
- `dist-tag latest` is pinned explicitly; the `next` channel serves prereleases
  and never touches `latest`.
- Artifacts are mirrored to GHCR (`t3/sbom` OCI artifacts), so distribution does
  not depend on a single registry.

## Supply-chain controls

```mermaid
flowchart LR
  D[Dependency change] --> L[Lockfile
committed]
  L --> AG[minimumReleaseAge 7d
blockExoticSubdeps
strictDepBuilds]
  AG --> AU[pnpm audit
OSV-Scanner
Dependency Review]
  AU --> SB[SBOM + VEX notes
ship with every release]
```

Details and rationale: [docs/STANDARDS.md](STANDARDS.md)
"Dependencies and supply chain".

## Components

| Path                           | Role                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `src/`                         | The published package (Conventional Commits parser). 100% coverage, property-based tests.         |
| `scripts/`                     | PR/branch/commit validators run in CI and lefthook.                                               |
| `.github/workflows/`           | `ci.yml` (checks), `release.yml` (artifacts + publish), `release-please.yml`, security workflows. |
| `.github/CODEOWNERS` + ruleset | Ownership and merge enforcement (two-person review).                                              |
| `templates/{python,rust,go}`   | Dormant, pre-governed ecosystem templates; copying one activates its policy (checker in CI).      |
| `docs/adr/`                    | Architecture decision records (0000–0008).                                                        |
| `docs/STANDARDS.md`            | The engineering contract: commits, dependencies, Actions security, releases, npm.                 |
| `docs/GOVERNANCE.md`           | Roles, responsibilities, second-maintainer activation.                                            |
| `docs/TOOLING.md`              | Tool selection rationale and comparisons.                                                         |

## Key decisions

See [docs/adr/](adr/): pnpm 12 workspace + supply-chain policies (0001),
Biome 2 as the single tool (0002), Node test runner (0003), the Conventional
Commits parser (0004), Dependabot strategy (0005), CodeQL default setup (0006),
release automation (0007), signed commits and tags (0008).

## Adopting T3 in another environment

The repository is the template: fork or copy it, keep the workflows and ruleset,
then swap `src/` for your code. [CONTRIBUTING.md](../CONTRIBUTING.md) documents
the workflow; the checker (`scripts/check-package-managers.ts`) and the
[glossary](GLOSSARY.md) bring new contributors up to speed. The examples
walkthrough shows a complete release, step by step, with real evidence.
