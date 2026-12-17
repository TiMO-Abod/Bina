# Tooling guide

This document records why T3 uses **pnpm 12**, **Biome 2**, **TypeScript 7**,
**Node.js 26** and a small set of GitHub-native security tools, which features
are enabled in this repository, and how the alternatives compare. It is a living
document: update it when the toolchain changes.

## At a glance

| Area            | Choice                                                                                | Selected because                                                                              |
| --------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Package manager | pnpm 12.29.0                                                                          | Rust rewrite, content-addressable store, strict `node_modules`, catalogs, supply-chain policy |
| Lint + format   | Biome 2.6.10                                                                          | One fast binary for linting, formatting, import sorting and assist actions                    |
| Language        | TypeScript 7.0.2                                                                      | Native compiler, strict flags, declaration output                                             |
| Runtime / tests | Node.js 26 (CI), `>=24`                                                               | Type stripping and `node:test` with built-in coverage thresholds                              |
| Unused code     | Knip 6.55.0                                                                           | Finds unused files, exports and dependencies in one pass                                      |
| Property tests  | fast-check 4.11.0                                                                     | Property-based tests for parsers on top of `node:test`                                        |
| Local hooks     | Lefthook 2.3.2                                                                        | Fast, parallel Git hooks; no JavaScript runtime required                                      |
| CI              | GitHub Actions + `pnpm/setup`                                                         | SHA-pinned actions, frozen lockfile, read-only token, pnpm store caching                      |
| Security        | CodeQL, Dependency Review, zizmor, actionlint, Scorecard, Dependabot, secret scanning | Layered, mostly GitHub-native checks                                                          |

Versions are kept in the pnpm catalog (`pnpm-workspace.yaml`). The three-day
`minimumReleaseAge` policy (7 days) means the newest upstream release is not
always
selected immediately; that is intentional.

## pnpm 12

### What is enabled here

`pnpm-workspace.yaml` is the single source of truth for workspace layout and
dependency policy:

- **Workspace globs** — `apps/*` and `packages/*` are ready for future packages.
- **Catalog** — `@biomejs/biome`, `@types/node`, `knip`, `lefthook` and
  `typescript` are declared once. Manifests use `"catalog:"`.
- **`catalogMode: strict`** — `pnpm add` writes new dependencies into the
  catalog automatically and refuses a version outside the catalog range.
- **`minimumReleaseAge: 10080`** — new versions must be at least 7 days old
  (value in minutes), aligned with the 7-day Dependabot cooldown.
  `minimumReleaseAgeStrict: true` turns a missing mature match into a
  resolution error instead of a silent fallback; emergency fixes can use a
  reviewed `minimumReleaseAgeExclude` entry.
- **`trustPolicy: no-downgrade`** — refuses packages whose trust evidence
  (provenance/attestation) is weaker than a previously trusted version.
  `trustPolicyExclude` can whitelist a specific legitimate migration.
- **`strictDepBuilds: true` + `allowBuilds`** — install fails when a dependency
  has build scripts that are not explicitly approved. Lefthook is approved
  because its postinstall installs the platform binary.
- **`blockExoticSubdeps: true`** — prevents transitive dependencies from pulling
  in exotic sources (git URLs, tarballs) outside the registry.
- **`audit.level: high`** — `pnpm audit` fails on high or critical advisories.

Additional defaults:

- `package.json` pins `"packageManager": "pnpm@12.29.0"`; pnpm installs and uses
  that exact version, so contributors and CI do not depend on a global pnpm.
- `pnpm-lock.yaml` (lockfile v9) is committed. CI passes
  `require-lockfile: true` to `pnpm/setup`, which fails when the lockfile is
  missing or out of date.
- pnpm 12 is a Rust rewrite of pnpm 11 with the same commands, flags, settings
  and lockfile format, apart from documented edge cases (project-aware global
  bins, Git resolution, `engineStrict` in optional subtrees, and explicit
  `--frozen-lockfile` values).

### Why pnpm over alternatives

| Feature             | pnpm 12                                                           | npm 11                        | Yarn Berry 4                            | Bun 1.4                             |
| ------------------- | ----------------------------------------------------------------- | ----------------------------- | --------------------------------------- | ----------------------------------- |
| Install layout      | Symlinked, strict `node_modules`                                  | Flat, hoisted `node_modules`  | Plug'n'Play or `node_modules`           | Flat, isolated installs             |
| Disk usage          | Content-addressable store, hard links                             | Duplicated per project        | Global cache                            | Global cache                        |
| Workspace catalogs  | Built in, strict mode                                             | Limited (`overrides` only)    | Yes (`catalog:`)                        | Yes (`catalog:`)                    |
| Supply-chain policy | Release age, trust policy, build approval, exotic-subdep blocking | `ignore-scripts` + audit only | `enableScripts`, transparent workspaces | Lifecycle-script control            |
| Runtime bundled     | No                                                                | No                            | No                                      | Yes (runtime, bundler, test runner) |
| Monorepo maturity   | High                                                              | Good                          | High                                    | Growing                             |

Bun is attractive as an all-in-one runtime, but Node.js remains the deployment
target and pnpm's workspace settings give finer-grained supply-chain control
without switching runtimes. Yarn Berry is close, especially with Plug'n'Play,
but pnpm's defaults and documentation fit a Node-first workspace better. npm
works but lacks catalogs and the same policy surface.

### GitHub Actions integration

CI uses `pnpm/setup@731dfb6463bbd11c11fd0ee11fe00ed0e36d48a1` (v3.2.0), which:

- reads the pnpm version from `package.json` (`packageManager`),
- installs the requested Node.js runtime (`runtime: node@26`),
- installs dependencies, restores the pnpm store cache (`cache: true`) and
  requires the committed lockfile (`require-lockfile: true`).

No separate `actions/setup-node` step is needed. Every action is pinned to a
full commit SHA, matching the repository's `sha_pinning_required` setting.

## Biome 2

`biome.json` configures one tool for formatting, linting and import
organization:

- `formatter`: spaces, indent width 2, line width 100, LF line endings, and
  `useEditorconfig: true` so EditorConfig files are respected.
- `linter`: `preset: "recommended"` plus the `test` and `types` rule domains.
  `test` adds test-focused rules; `types` enables type-aware rules such as
  floating-promise detection.
- `assist.actions.source.organizeImports: "on"` — import order is normalized by
  `biome check --write`.
- `vcs`: Git-aware, respects `.gitignore`, default branch `main`.
- `files.ignoreUnknown: true` — unknown file types are ignored instead of
  failing.
- `CHANGELOG.md` is excluded from Biome formatting and markdownlint: the file
  is owned and styled by release-please (mixed `*`/`-` markers and double blank
  lines are its output style). cspell still checks it.
- JavaScript style: double quotes, semicolons as needed, trailing commas, arrow
  parentheses always.
- CI uses `biome check --reporter=github`, which turns diagnostics into GitHub
  annotations.

### Scripts

| Script                  | Command                           |
| ----------------------- | --------------------------------- |
| `pnpm run check`        | `biome check .`                   |
| `pnpm run check:ci`     | `biome check --reporter=github .` |
| `pnpm run check:fix`    | `biome check --write .`           |
| `pnpm run lint`         | `biome lint .`                    |
| `pnpm run format`       | `biome format --write .`          |
| `pnpm run format:check` | `biome format .`                  |

### Why Biome over alternatives

| Feature          | Biome 2                          | ESLint 9 + Prettier 3               | oxlint / oxc                         |
| ---------------- | -------------------------------- | ----------------------------------- | ------------------------------------ |
| Language         | Rust                             | JavaScript                          | Rust                                 |
| Scope            | Lint + format + organize imports | Two tools with separate configs     | Lint first, formatter still maturing |
| Config           | One `biome.json`                 | `eslint.config.*` + Prettier config | `.oxlintrc.json`                     |
| Editor/CI speed  | Fast, single binary              | Slower on large repos               | Fastest linter                       |
| Plugin ecosystem | Smaller, growing                 | Largest                             | Small                                |

Biome wins for a fresh, small-to-medium TypeScript repo: one dependency, one
config, one CI step, and consistent results between editor and CI. ESLint +
Prettier remains the choice when a project depends on niche ESLint plugins
(React Native, framework-specific rules) or existing custom rules.

## TypeScript 7 and Node.js 26

- `tsconfig.json` enables strict mode plus `noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`, `noImplicitOverride`, `noFallthroughCasesInSwitch`,
  `verbatimModuleSyntax`, `erasableSyntaxOnly` and `allowImportingTsExtensions`.
  `scripts/` is type-checked too.
- `tsconfig.build.json` emits JavaScript plus declarations and source maps to
  `dist/`; tests and scripts are excluded from the build.
- `node --test` discovers `*.test.ts` files directly through Node 26 type
  stripping, using `node:assert/strict` — no Vitest/Jest dependency.
- `pnpm run test:coverage` adds `--experimental-test-coverage` with 100% line,
  branch and function thresholds for `src/**/*.ts` (excluding test files).
  Unreachable defensive branches are avoided so the branch metric stays
  meaningful.
- `.node-version` pins Node.js 26 for version managers; `engines.node` is
  `>=24`, and CI runs Node 26.

## Unused code and local hooks

- **Knip** (`pnpm run check:unused`) reports unused files, exports, types and
  dependencies. It replaces ad-hoc `depcheck`/`ts-prune` usage with one config
  (`knip.json`). Versions in the catalog follow the 7-day release-age policy,
  so the newest release is not always picked immediately.
- **Lefthook** (`lefthook.yml`) runs on `pre-commit` and `commit-msg`:
  - pre-commit runs `biome check --write --staged` and re-stages fixes;
  - commit-msg validates the Conventional Commits header.
  - `pnpm install` installs the hooks through the `prepare` script.
  - Compared with Husky + lint-staged, Lefthook is a single Go binary, runs
    jobs in parallel, and does not require Node to start.
- Commit validation is a small, tested TypeScript module
  (`src/conventional.ts`) used by the local hook and the CI PR-title check.
  Commitlint remains an option when its larger rule set is needed; the custom
  parser keeps the dependency surface minimal.

## CI and repository security

| Tool                              | What it checks                                                   | Where                         |
| --------------------------------- | ---------------------------------------------------------------- | ----------------------------- |
| `Node / TypeScript (24)` / `(26)` | Full gate on Node LTS and current                                | `.github/workflows/ci.yml`    |
| `actionlint`                      | Workflow syntax, expressions, shell/Python snippets              | CI job, required              |
| `zizmor`                          | Workflow security: injection, permissions, credentials, pinning  | CI job, required + SARIF      |
| Dependency Review                 | New dependency vulnerabilities and license policy on PRs         | PR workflow, required         |
| CodeQL                            | Code scanning, extended suite; ruleset blocks error/high+ alerts | Default setup, required       |
| OpenSSF Scorecard                 | Repository security posture; publishes results and SARIF (6.6)   | Push/schedule workflow        |
| OSV-Scanner                       | Multi-ecosystem advisory scan of `pnpm-lock.yaml`; PR diff mode  | Schedule + PR workflows       |
| Dependabot                        | Weekly npm and GitHub Actions updates, grouped, cooldown 7d      | Repository settings           |
| Dependabot auto-merge             | Squash auto-merge for patch/minor after required checks          | PR workflow                   |
| release-please                    | Release PRs, version bump, CHANGELOG, tag and release            | Push/`main` workflow          |
| Release artifacts                 | Verify + build + CycloneDX SBOM + provenance/SBOM attestations   | `release: published` workflow |
| Secret scanning                   | Leaked credentials with push protection                          | Repository settings           |
| `pnpm audit`                      | Known high/critical advisories                                   | Node job                      |

**OSV-Scanner** complements `pnpm audit` with the OSV.dev database across
ecosystems: a scheduled full scan reports findings to code scanning
(`fail-on-vuln: false` so known unresolvable items do not fail the run), and a
PR-mode scan fails only when a pull request introduces new vulnerabilities.
Known unresolvable advisories are ignored in `osv-scanner.toml` with a
documented reason. Semgrep was considered and skipped: it overlaps with the
CodeQL coverage already enforced.

`actionlint` catches syntax errors before GitHub does. `zizmor` covers the
security class of workflow mistakes that actionlint does not. Dependency Review
and CodeQL catch vulnerable dependencies and code patterns; Scorecard grades
the repository's overall posture. They overlap on purpose: each fails at a
different stage and produces a different signal.

Dependabot is native and requires no extra app. Both ecosystems set
`cooldown.default-days: 7` so version-update PRs wait a week after a release
(matching the 7-day `minimumReleaseAge` policy; the GitHub default is 3 days).
Security updates are disabled on purpose — the only current advisory (katex)
cannot be resolved in range and Dependabot would fail its run weekly; `pnpm
audit`, OSV-Scanner and Dependency Review cover that space (re-enable when
`micromark-extension-math` widens its range). Patch/minor PRs are squash auto-merged
after the required checks (`.github/workflows/dependabot-auto-merge.yml`);
grouped updates and majors stay manual. `katex` is ignored because its
advisory fix is not resolvable in range (covered by `pnpm audit`). If its
pnpm catalog support proves insufficient, Renovate is the alternative (it
understands `pnpm-workspace.yaml` catalogs); do not run both at the same
time.

## Release automation and artifacts

- **release-please** (`googleapis/release-please-action`, SHA-pinned) parses
  the Conventional Commits history, keeps an open release PR
  (`chore(release): <version>`), bumps `package.json`, rewrites
  `CHANGELOG.md`, and on merge creates the `v*` tag and GitHub release. Config
  lives in `.release-please-config.json` + `.release-please-manifest.json`. It
  runs with the dedicated `RELEASE_PLEASE_TOKEN` secret (a fine-grained PAT
  limited to this repository with Contents read/write + Pull requests
  read/write): PRs created with `GITHUB_TOKEN` do not trigger other workflows,
  so the required checks would never run on release PRs.
  Alternatives rejected: semantic-release (publishes straight from `main`,
  harder to review) and Changesets (per-PR authoring overhead for one
  package).
- **`.github/workflows/release.yml`** runs on `release: published` (and
  `workflow_dispatch` for smoke tests): verify, build, package `dist/`,
  CycloneDX SBOM from `pnpm-lock.yaml` via `anchore/sbom-action`, and
  attestations through `actions/attest` (build provenance + SBOM bound to the
  artifact) with `id-token`/`attestations`/`artifact-metadata` permissions.
  Artifacts upload to the release and `gh attestation verify` validates them.
- This is the SLSA "provenance + verifiable artifacts" baseline; full SLSA
  Build L3 isolation is out of scope for now.

## Documentation quality

- **Biome** formats Markdown, JSON and YAML, so formatting is already owned by
  the main tool.
- **markdownlint-cli2** (`pnpm run lint:docs`) lints Markdown structure. Rules
  that conflict with Biome's formatting (line length, inline HTML, first-line
  heading) are disabled in `.markdownlint-cli2.yaml`; everything else holds.
- **cspell** (`pnpm run spellcheck`) catches typos in prose and table cells.
  Code fences are ignored via `ignoreRegExpList` and the technical vocabulary
  lives in `cspell.json` words.
- **lychee** checks every link in the Markdown files on a weekly schedule and
  on demand (`.github/workflows/links.yml`). It is not a required check to
  avoid blocking merges on transient external-link failures.
- Lefthook also runs markdownlint on staged Markdown files before each commit.

## References

- pnpm settings: <https://pnpm.io/settings>
- pnpm 12 differences: <https://pnpm.io/blog/2026/08/10/whats-different-in-pnpm-12>
- pnpm supply-chain security: <https://pnpm.io/supply-chain-security>
- pnpm catalogs: <https://pnpm.io/catalogs>
- pnpm continuous integration: <https://pnpm.io/continuous-integration>
- Biome configuration: <https://biomejs.dev/reference/configuration/>
- Biome linter domains: <https://biomejs.dev/linter/domains/>
- Knip: <https://knip.dev/>
- Lefthook: <https://lefthook.dev/>
- actionlint: <https://github.com/rhysd/actionlint>
- zizmor: <https://docs.zizmor.sh/>
- Dependency Review: <https://github.com/actions/dependency-review-action>
- OpenSSF Scorecard: <https://github.com/ossf/scorecard>
- CodeQL: <https://codeql.github.com/>
- Node.js test runner: <https://nodejs.org/api/test.html>
- Node.js type stripping: <https://nodejs.org/api/typescript.html>
- GitHub rulesets: <https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets>
- GitHub Actions secure use: <https://docs.github.com/en/actions/reference/security/secure-use>
