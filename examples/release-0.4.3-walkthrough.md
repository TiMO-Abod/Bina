# Example walkthrough: release 0.4.3, end to end

The "solved example" of this repository: how a change travels from commit to a
verified npm release, with the real evidence from release 0.4.3. Read this next
to [docs/ARCHITECTURE.md](../ARCHITECTURE.md); every step is reproducible.

## 1. A governed change lands

PR [#57](https://github.com/TiMO-Abod/T3/pull/57) carried three SSH-signed,
DCO-signed commits (`fix(release)`, `fix(governance)`, `docs(governance)`).
All 15 required checks passed, including `Governance / Package managers`
(the enforcement script) and the three CodeQL analyses. The two-person rule
was live: the PR was approved by the other maintainer (TiMO-ViP), and merged
as a single GitHub-signed squash commit (`4188d25`).

## 2. Release automation opens its own PR

release-please turned the `fix:` commits into release PR
[#63](https://github.com/TiMO-Abod/T3/pull/63) (`0.4.2 → 0.4.3`). Its commits
are unsigned bot commits, so the branch was rebased with
`git rebase main --force-rebase` (re-signing every commit via SSH) and pushed
with `--force-with-lease`. The release PR itself was approved by the _other_
maintainer — release publishing is two-person, by ruleset.

## 3. Merge triggers the pipeline

Merging `chore(release): 0.4.3` published the GitHub release
[v0.4.3](https://github.com/TiMO-Abod/T3/releases/tag/v0.4.3) and started
[run 50369097934](https://github.com/TiMO-Abod/T3/actions/runs/50369097934):

- verify (biome, typecheck, tests at 100% coverage, build) → green
- package `dist/`, write coverage summary to the `coverage` branch
- generate the CycloneDX SBOM, attest build + SBOM (Sigstore)
- upload assets: `dist-v0.4.3.zip`, `sbom.cdx.json`,
  `attestations-v0.4.3-0.intoto.jsonl`
- push the SBOM + attestations to GHCR as `t3/sbom:v0.4.3` (oras, pinned,
  checksum-verified)
- npm: `npm stage publish --provenance --access public --tag latest`

## 4. The human gate

The version sat in npmjs "Staged Packages" until an explicit approval
published it with SLSA v1 provenance. Registry verification afterwards:

```bash
npm view @timo-abod/t3 dist-tags      # latest = 0.4.3
npm view @timo-abod/t3@0.4.3 dist.attestations
```

## 5. The package works for a real user

```bash
mkdir t3-usage && cd t3-usage && npm init -y
npm install @timo-abod/t3@0.4.3
node --input-type=module -e "import('@timo-abod/t3').then(m => console.log(m.APP_NAME))"
# T3
```

## Failure modes exercised along the way

- `license-check` flagged dev-only template licenses → per-package purl
  exemptions with documented rationale (dependency-review.yml).
- cspell flagged new changelog words (`oras`) → words added with a fix commit.
- npm dist-tag drift after approving an older staged version → `--tag latest`
  pinned in the stage step; post-approval verification documented in
  STANDARDS.md.

Each incident became a rule — that is the point of the walkthrough: the
repository's governance is built from what actually went wrong.
