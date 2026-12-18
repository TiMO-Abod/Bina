# Engineering standards

This document is the contract for how Bina is developed, reviewed, secured and
released. It complements [docs/TOOLING.md](TOOLING.md), which records the
tooling research and comparisons. When a standard changes, update this file in
the same pull request.

## Summary

| Area            | Standard                                                    | Enforced by                                 |
| --------------- | ----------------------------------------------------------- | ------------------------------------------- |
| Commits         | Conventional Commits 1.0.0, SSH-signed                      | signing key + `required_signatures` rule    |
| Versioning      | Semantic Versioning 2.0.0                                   | release checklist + protected `v*` tags     |
| Changelog       | Keep a Changelog 1.1.0                                      | `CHANGELOG.md` review in release PRs        |
| Docs quality    | markdownlint + cspell over Markdown                         | `pnpm run lint:docs` / `spellcheck` in CI   |
| Code style      | Biome 2 (formatter, linter, organize imports)               | `pnpm run check` / `check:ci` in CI         |
| Type safety     | TypeScript strict + extra strictness flags                  | `pnpm run typecheck`                        |
| Tests           | `node:test`, 100% line/branch/function coverage             | `pnpm run test:coverage`                    |
| Dead code       | Knip for unused files, exports and dependencies             | `pnpm run check:unused`                     |
| Dependencies    | pnpm 12 catalog, release-age and trust policies, audit high | `pnpm-workspace.yaml` + `pnpm run audit`    |
| Workflows       | SHA-pinned actions, least privilege, static analysis        | `actionlint`, `zizmor`, repository settings |
| Vulnerabilities | CodeQL, Dependency Review, Dependabot, secret scanning      | GitHub + CI required checks                 |
| Releases        | `vMAJOR.MINOR.PATCH` signed tag from protected `main`       | tag ruleset + release notes                 |
| Decisions       | Architecture Decision Records                               | `docs/adr/` review in change PRs            |

## Commits and pull requests

- **Conventional Commits 1.0.0** headers: `<type>(<scope>)!: <description>`.
  Allowed types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`,
  `refactor`, `revert`, `style`, `test`. Scope is optional and lowercase.
- The PR title is validated in CI because squash merging uses
  `squash_merge_commit_title=PR_TITLE`. The local `commit-msg` hook validates
  commit messages with the same parser (`src/conventional.ts`).
- Keep PRs focused and small. Describe the behavior change, verification and
  trade-offs in the PR template.
- Commits and tags must be **SSH-signed**: a dedicated ed25519 signing key is
  registered on the GitHub account and `commit.gpgsign`/`tag.gpgsign` are
  enabled; the ruleset enforces `required_signatures`.
- `main` is protected by the **Protect main** ruleset: no direct pushes, no
  force pushes or deletion, linear history required, squash merges only,
  signed commits required, and code scanning merge protection (CodeQL blocks
  error-level alerts and security alerts of high/critical severity).
- Required checks on `main`:
  - `Node / TypeScript (22)`, `(24)` and `(26)` — the full gate (Biome,
    typecheck, docs lint + spellcheck, Knip, coverage, build, audit, PR
    title) on Node maintenance LTS, LTS and current
  - `Actions / actionlint`
  - `Actions / zizmor`
  - `Security / Dependency review`
  - `Analyze (javascript-typescript)` and `Analyze (actions)` (CodeQL)
- A pull request may be merged with zero approving reviews because the
  maintainer cannot approve their own PR; stale approvals are dismissed on new
  pushes and all review threads must be resolved. Auto-merge is available once
  checks pass.

## Git workflow

- **Branches**: `<type>/<slug>` using the Conventional Commit types (e.g.
  `feat/add-login`, `fix/parser-otp`); `release-please--*` branches are
  exempt. Enforced by a CI check on every pull request.
- **Commits**: atomic and small; every commit is SSH-signed
  (`commit.gpgsign`) and carries a DCO `Signed-off-by` trailer
  (`git commit -s`); messages follow Conventional Commits (enforced by the
  Lefthook `commit-msg` hook and the CI PR-title check).
- **Worktrees**: parallel work uses `git worktree` lanes (T3 Code worktrees
  share one object store); each lane works on its own `<type>/<slug>` branch
  and stays independent until it becomes a pull request.
- **Forks**: outside contributors fork the repository (forking is enabled),
  follow the same DCO + signing + naming rules, and open pull requests; pull
  request titles are validated like commits because they become squash
  commit subjects.
- **Pull requests**: small and focused; must pass all required checks;
  review threads must be resolved; auto-merge completes once requirements
  are met.
- **Merges**: squash-only via ruleset, linear history, the squash commit is
  signed by GitHub's web-flow key, and the head branch is deleted on merge.
- **Issues, labels, milestones and discussions**: work is tracked with the
  area/status/type labels, the milestone for the next release
  (v0.3.0/v1.0.0), and release announcements live in Discussions
  (Announcements).

## Code and tests

- **Support channels**: questions in Discussions `Q&A`, ideas in `Ideas`,
  security privately via SECURITY.md (see [SUPPORT.md](../SUPPORT.md)).

- Runtime source lives in `src/`; tests are `src/**/*.test.ts` and run with
  Node's built-in test runner.
- Coverage must stay at **100%** for lines, branches and functions. Avoid
  unreachable defensive branches; the CI command fails below the thresholds.
- Parsers and other pure logic get **property-based tests** with fast-check
  (`src/*.property.test.ts`); example-based tests cover the rest.
- Strict TypeScript flags are enabled in `tsconfig.json`, including
  `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `erasableSyntaxOnly`, `verbatimModuleSyntax` and `allowImportingTsExtensions`.
- Biome is the only formatter/linter. Do not add ESLint, Prettier or duplicate
  formatting rules. Use `pnpm run check:fix` before pushing.
- Keep functions small and explicit; prefer `node:` built-ins over new
  dependencies. Add a dependency only when it replaces more code than it adds.
- New scripts belong in `scripts/` and are type-checked; production build input
  stays in `src/` (`tsconfig.build.json`).

## Dependencies and supply chain

- All versions live in the pnpm **catalog** in `pnpm-workspace.yaml`; package
  manifests reference `"catalog:"`. `catalogMode: strict` makes `pnpm add` add
  new dependencies to the catalog and rejects versions outside it.
- `minimumReleaseAge: 10080` (7 days, matching the Dependabot cooldown) with
  `minimumReleaseAgeStrict: true` blocks
  packages published too recently. `trustPolicy: no-downgrade` rejects weaker
  provenance than a previously trusted version. `strictDepBuilds` and
  `blockExoticSubdeps` block unreviewed install scripts and non-registry
  sources. Build scripts must be approved explicitly in `allowBuilds`.
- `pnpm-lock.yaml` is committed. CI installs with `require-lockfile: true`,
  which fails when the lockfile is missing or out of date.
- `pnpm audit` runs in CI and fails on high or critical advisories
  (`audit.level: high`). Ignore a specific advisory only with a reviewed
  `audit.ignore` entry (GHSA ID) and a linked issue.
- Dependency Review runs on every PR and fails on high/critical vulnerabilities
  in runtime, development or unknown scopes. Licenses are restricted to a
  permissive allowlist: `0BSD`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`,
  `BlueOak-1.0.0`, `CC0-1.0`, `ISC`, `MIT`, `Unlicense`. Adding a dependency
  under another license requires an explicit policy change. Dev-only tooling
  of the dormant Python template is exempted per package with documented
  rationale (`allow-dependencies-licenses`: `pkg:pypi/pathspec` MPL-2.0,
  `pkg:pypi/typing-extensions` Python-2.0.1); the allowlist itself stays
  unchanged.
- Dependabot checks npm and GitHub Actions weekly (Monday, 06:00 UTC), groups
  updates, and applies a 7-day cooldown (`default-days: 7`) so new releases age
  before a version-update PR is opened.
- Dependabot **security updates are disabled on purpose**: they cannot resolve
  the only current advisory (katex) and would fail their run weekly. New
  advisories are covered by `pnpm audit` (high+), OSV-Scanner (scheduled full
  scan + PR diff scan) and Dependency Review on every PR. Re-enable them when
  `micromark-extension-math` widens its `katex` range.
- `osv-scanner.toml` ignores the katex advisory (GHSA-238p-pmpm-9mq7) and
  `dependabot.yml` ignores it too as belt-and-braces; any other ignore entry
  needs the same documented rationale. That ignore statement acts as the
  project's VEX record: it asserts the component advisory does not affect the
  project (dev-only, unresolvable in range) and ships alongside the CycloneDX
  SBOM in every release.
- Dependabot patch/minor PRs are enabled for auto-merge
  (`.github/workflows/dependabot-auto-merge.yml`) and squash-merge once every
  required check passes AND a maintainer approves (the ruleset requires one
  approving review since two-person activation); grouped updates and
  major bumps stay manual. Renovate is a supported alternative if pnpm catalog support in
  Dependabot is insufficient; do not run both.

## Multi-ecosystem package managers

Bina is a TypeScript project, but `templates/` makes further ecosystems
available as dormant templates: a template is inert until copied into the
repository, and copying it activates both the ecosystem and its policy. The
policy is enforced in CI by `scripts/check-package-managers.ts` (job
`Governance / Package managers`), which fails the build when a mandated file
is missing or a rival manager's manifest appears:

| Ecosystem               | Mandated manager | Forbidden rivals                       | Lockfile       |
| ----------------------- | ---------------- | -------------------------------------- | -------------- |
| TypeScript / JavaScript | pnpm             | npm (`package-lock.json`), Yarn, Bun   | pnpm-lock.yaml |
| Python                  | uv               | pip, pipenv, poetry, legacy `setup.py` | uv.lock        |
| Rust                    | cargo            | third-party module managers            | Cargo.lock     |
| Go                      | go modules       | third-party module managers            | go.sum         |

Each manager is governed by its own characteristics:

- **pnpm** resolves and installs with content-addressable storage and enforces
  the supply-chain policies listed under "Dependencies and supply chain";
  publishing goes through Trusted Publishing (OIDC) with the staged-release
  gate described in "Publishing to npm".
- **uv** pins the interpreter in `.python-version`, keeps `uv.lock` with
  SHA-256 verification, disallows pre-releases, and is audited with
  `pip-audit` against an export of the lock
  (`uv export --format requirements-txt | pip-audit`).
- **cargo** pins the toolchain in `rust-toolchain.toml`; builds run with
  `--locked`, and `cargo audit` (RustSec) plus `cargo deny` gate any publish.
- **go** verifies module checksums from `go.sum` on every build, is scanned
  with `govulncheck ./...`, and may use `replace` directives only with a
  reviewed justification in the PR.

Activation rules:

- The lockfile is committed and updated atomically with any manifest change:
  `pnpm install --lockfile-only`, `uv lock`, `go get`; `Cargo.lock` appears on
  the first build and is committed from then on.
- Resolution is reproducible: `pnpm install --frozen-lockfile`, `uv sync
  --frozen`, `cargo build --locked`, `go mod verify`.

Template verification performed before merging: `uv lock`, `uv sync --frozen`
and `uv run pytest` pass in `templates/python`; `go mod verify` passes in
`templates/go`; the checker passes on the repository root and fails (exit 1)
on fixtures with a rival npm, pip, go-replace or lockless rust manifest.

## GitHub Actions security

- Every `uses:` reference is pinned to a full commit SHA with a version comment;
  the repository setting `sha_pinning_required` enforces this.
- Workflows start from `permissions: {}` and grant the minimum per job. They use
  `persist-credentials: false`, explicit `timeout-minutes`, and a concurrency
  group.
- Untrusted values (for example a PR title) are passed through `env`, never
  interpolated directly into `run` scripts.
- `actionlint` validates workflow syntax and expressions; `zizmor` audits for
  injection, credential persistence, excessive permissions, unpinned actions
  and Dependabot cooldown. Both are required checks; `zizmor` uploads SARIF to
  code scanning.
- CodeQL default setup runs the extended query suite for JavaScript/TypeScript
  and Actions; the ruleset blocks merges while CodeQL reports error-level or
  high/critical security alerts. Secret scanning with push protection,
  Dependabot alerts and security updates, private vulnerability reporting and
  OpenSSF Scorecard are enabled (Scorecard publishes results and SARIF, which
  appears as its own code scanning tool).
- Do not add a new third-party action without checking its maintenance,
  permissions and SHA-pinned release. Prefer official `actions/*` and
  well-maintained tools.
- **Secrets policy**: no long-lived credentials in workflows. The only
  non-`GITHUB_TOKEN` secret is `RELEASE_PLEASE_TOKEN`, a fine-grained PAT
  limited to this repository (Contents read/write + Pull requests
  read/write); it is stored only as a repository secret, used by a single
  SHA-pinned action, and must be rotated whenever its scope changes or at
  least annually. Tokens are never printed or echoed into logs.

## Releases

Releases are automated by **release-please**
(`.github/workflows/release-please.yml`): a workflow on `main` keeps an open
release PR titled `chore(release): <version>` that bumps `package.json` and
rewrites `CHANGELOG.md` from Conventional Commits. `package.json` is at
`0.0.0` until the first releasable change (`feat`, `fix`, …) lands; `chore`
and `docs` commits do not create releases.

1. Merge work as usual; release-please opens or updates the release PR.
2. Sign the release commit locally before merging: release-please commits
   through the GitHub API and they are unsigned, so `required_signatures`
   would block the merge. Fetch the release branch, `git commit --amend
   --no-edit` (signs with your key), then `git push --force-with-lease`. The
   signature must belong to the same account that owns `RELEASE_PLEASE_TOKEN`.
3. The release PR passes all required checks and is squash-merged.
4. release-please creates the `v*` tag and the GitHub release. Tags matching
   `v*` are protected against update and deletion by the **Protect version
   tags** ruleset.
5. `.github/workflows/release.yml` then verifies the tagged tree, builds,
   generates a CycloneDX SBOM from `pnpm-lock.yaml`, attests build provenance
   and the SBOM (verify with `gh attestation verify <artifact>
   --repo TiMO-Abod/Bina`), and uploads `dist-<tag>.zip` and the SBOM as release
   assets.

Manually created tags must be signed (`git tag -s`); release-please creates
its tags through the GitHub API. `0.y.z` versions may change behavior between
minor releases; document breaking changes under **Changed** or **Removed** in
the changelog.

**Support scope and end-of-life**: only the latest commit on `main` receives
security fixes (see [SECURITY.md](../SECURITY.md)). A release is supported
until the next release is published, at which point it is superseded and no
longer receives fixes; `0.y.z` releases carry no backward-compatibility
guarantee.

## Publishing to npm

The package `@timo-abod/bina` publishes from release tags using npm **Trusted
Publishing** (OIDC provenance — no long-lived `NPM_TOKEN`):

1. One-time setup on npmjs.com: open the package page for `@timo-abod/bina` and
   configure a **Trusted Publisher** pointing at GitHub repository
   `TiMO-Abod/Bina`, workflow `release.yml`, filename `release.yml`. The
   filename must match **exactly** (case-sensitive, correctly spelled): a
   typo such as `realse.yaml` makes every OIDC publish fail with an
   untrusted-workflow error (caught and corrected 2026-12-18).
2. Set the repository variable `NPM_PUBLISH=true` (Settings → Variables →
   Actions) to enable the `Publish / npm` job in `.github/workflows/release.yml`.
3. Each release stages the version with `npm stage publish --provenance
   --access public`; the staged version appears under npm "Staged Packages"
   and is published after explicit approval on npmjs.com. npm records the
   build provenance on the package page. Approve staged versions promptly
   and discard stale ones: every approval publishes with the `latest` tag,
   so approving an older staged version after a newer one overwrites
   `latest` (validated 2026-12-18, when approving a stale staged version
   demoted `latest` from `0.4.0` back to `0.3.0`). Verify
   `npm view @timo-abod/bina dist-tags` after every approval.

- `dist-tags` policy: `latest` for stable releases; the `next` channel is
  served by the manual `Publish / npm (next)` job (`workflow_dispatch` with a
  prerelease suffix, e.g. `0.2.2-beta.1`) — published with provenance and
  never touching `latest`.
- Known npm CLI quirk (validated 2026-12-18): OIDC publishes **succeed** (the
  version lands with its provenance statement) but the CLI may retry the PUT
  and exit red with `You cannot publish over the previously published
  versions`. Check the registry before treating a red publish run as failed.
- Deprecations: `npm deprecate @timo-abod/bina@<version> "<reason>"` with a
  matching entry in `CHANGELOG.md`.
- The package payload is limited to `dist/` (declarations + JS); tests,
  scripts and docs stay out of the tarball.

## Architecture decisions

Recorded in [docs/adr/](adr/) using the template in
[docs/adr/0000-template.md](adr/0000-template.md). Accepted records cover the
package manager (0001), Biome (0002), the test runner (0003), the commit
parser (0004), Dependabot (0005), CodeQL default setup (0006) and signed
release automation (0007) and signed commits (0008).

## Threat model

- **Assets**: source code and history, release artifacts and attestations,
  workflow identities, and the maintainer's GitHub account.
- **Actors**: the maintainer (full admin), GitHub (platform, signs squash
  commits and attests artifacts), bots (release-please with a scoped PAT,
  Dependabot, CodeQL/Scorecard), and anonymous readers/reporters.
- **Trust boundaries**: everything outside the repo's required checks — pull
  request content, dependency trees, third-party actions — is untrusted and
  gated by rulesets, required checks, SHA pinning, least-privilege tokens and
  supply-chain policies documented above.
- **Mitigations mapping**: tampered commits → signed commits + linear
  history; malicious dependency → catalog release-age/trust/build policies +
  audit + OSV; workflow injection → env-scoped untrusted values + zizmor +
  actionlint; leaked secret → secret scanning + push protection; tampered
  release → Sigstore attestations + protected `v*` tags.

## Review and maintenance

- Review dependency, action and tooling updates weekly. Major upgrades are
  separate PRs with the migration notes linked.
- Re-check this document and `docs/TOOLING.md` when a tool's major version
  changes or a GitHub feature becomes available.
- Security reports follow [SECURITY.md](../SECURITY.md); do not open a public
  issue for a vulnerability.

## References

- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html)
- [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)
- [EditorConfig](https://editorconfig.org/)
- [pnpm supply-chain security](https://pnpm.io/supply-chain-security)
- [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Dependency Review](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-dependency-review)
- [Dependabot options reference](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference)
- [OSV-Scanner](https://google.github.io/osv-scanner/)
- [fast-check](https://fast-check.dev/)
- [OpenSSF Baseline](https://baseline.openssf.org/)
- [DCO](https://developercertificate.org/)
- [OpenSSF Scorecard](https://github.com/ossf/scorecard)
- [SLSA](https://slsa.dev/)
