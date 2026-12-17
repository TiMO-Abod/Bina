# Tooling guide

This document records why T3 uses **pnpm 12**, **Biome 2**, **TypeScript 7** and
**Node.js 26**, which features are enabled in this repository, and how the
alternatives compare. It is a living document: update it when the toolchain
changes.

## At a glance

| Area            | Choice                                               | Selected because                                                                           |
| --------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Package manager | pnpm 12.29.0                                         | Content-addressable store, strict `node_modules`, catalogs, built-in supply-chain policies |
| Lint + format   | Biome 2.6.11                                         | One fast Rust binary for linting, formatting and import sorting; single `biome.json`       |
| Language        | TypeScript 7.0.2                                     | Native compiler (`tsc`), strict flags, emits declarations                                  |
| Runtime / tests | Node.js 26 (CI), `>=24`                              | Built-in TypeScript type stripping and `node:test` runner — no test framework required     |
| CI              | GitHub Actions + `pnpm/setup`                        | SHA-pinned actions, read-only token, pnpm store caching                                    |
| Security        | CodeQL, Dependabot, secret scanning, push protection | Enabled at the repository level and wired into required status checks                      |

## pnpm 12

### What is enabled here

`pnpm-workspace.yaml` is the single source of truth for workspace layout and
dependency policy:

- **Workspace globs** — `apps/*` and `packages/*` are ready for future packages.
- **Catalog** — `@biomejs/biome`, `@types/node` and `typescript` are declared once
  in the `catalog` block. `package.json` references them as `"catalog:"`, so all
  workspace packages share one version.
- **`minimumReleaseAge: 4320`** — new package versions must be at least 3 days
  old (value is in minutes) before install, giving time for malicious or broken
  releases to be yanked.
- **`trustPolicy: no-downgrade`** — refuses packages whose trust evidence
  (provenance/attestation) is weaker than a previously trusted version.
  `trustPolicyExclude` can whitelist specific legitimate migrations.
- **`strictDepBuilds: true`** — install fails when a dependency has build
  scripts that are not approved in `onlyBuiltDependencies`.
- **`blockExoticSubdeps: true`** — prevents transitive dependencies from pulling
  in exotic sources (git URLs, tarballs) outside the registry.

Additional workspace defaults:

- `package.json` pins the package manager with `"packageManager": "pnpm@12.29.0"`.
  pnpm downloads and uses that exact version automatically, so contributors and
  CI never depend on a globally installed pnpm.
- `pnpm-lock.yaml` (lockfile v9) is committed.
- Re-running `pnpm install` updates the lockfile; use `pnpm install --frozen-lockfile`
  in scripts or CI when you want a strict check.

### Why pnpm over alternatives

| Feature             | pnpm 12                                                                     | npm 11                        | Yarn Berry 4                                   | Bun 1.4                               |
| ------------------- | --------------------------------------------------------------------------- | ----------------------------- | ---------------------------------------------- | ------------------------------------- |
| Install layout      | Symlinked, strict `node_modules`                                            | Flat, hoisted `node_modules`  | Plug'n'Play or `node_modules`                  | Flat, isolated installs               |
| Disk usage          | Content-addressable store, hard links                                       | Duplicated per project        | Global cache                                   | Global cache                          |
| Workspace catalogs  | Built in (`catalog:`)                                                       | Limited (`overrides` only)    | Yes (`catalog:`)                               | Yes (`catalog:`)                      |
| Supply-chain policy | `minimumReleaseAge`, `trustPolicy`, `strictDepBuilds`, `blockExoticSubdeps` | `ignore-scripts` + audit only | `enableScripts`, `enableTransparentWorkspaces` | `lifecycle scripts` control           |
| Runtime bundled     | No                                                                          | No                            | No                                             | Yes (runtime + bundler + test runner) |
| Monorepo maturity   | High                                                                        | Good                          | High                                           | Growing                               |

Bun is attractive as an all-in-one runtime, but Node.js remains the deployment
target, and pnpm's workspace settings give finer-grained supply-chain control
without switching runtimes. Yarn Berry is close, especially with Plug'n'Play,
but pnpm's defaults and documentation fit a Node-first workspace better. npm
works but lacks catalogs and the same policy surface.

### GitHub Actions integration

CI uses `pnpm/setup@731dfb6463bbd11c11fd0ee11fe00ed0e36d48a1` (v3.2.0), which:

- reads the pnpm version from `package.json` (`packageManager`),
- installs the requested Node.js runtime (`runtime: node@26`),
- installs dependencies and restores the pnpm store cache (`cache: true`).

No separate `actions/setup-node` step is needed. Every action is pinned to a
full commit SHA, matching the repository's `sha_pinning_required` setting.

## Biome 2

`biome.json` configures one tool for formatting, linting and import
organization:

- `formatter`: spaces, indent width 2, line width 100, LF line endings.
- `linter`: `preset: "recommended"` rules enabled.
- `assist.actions.source.organizeImports: "on"` — import order is normalized by
  `biome check --write`.
- `vcs`: Git-aware, respects `.gitignore` (and `defaultBranch: "main"` for
  change detection in editors).
- `files.ignoreUnknown: true` — unknown file types are ignored instead of
  failing.
- JavaScript style: double quotes, semicolons as needed, trailing commas, arrow
  parentheses always.

### Scripts

| Script                  | Command                  |
| ----------------------- | ------------------------ |
| `pnpm run check`        | `biome check .`          |
| `pnpm run check:fix`    | `biome check --write .`  |
| `pnpm run lint`         | `biome lint .`           |
| `pnpm run format`       | `biome format --write .` |
| `pnpm run format:check` | `biome format .`         |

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
- `tsconfig.build.json` emits JavaScript plus declarations and source maps to
  `dist/`.
- `node --test` discovers `*.test.ts` files directly through Node 26 type
  stripping, using `node:assert/strict` — no Vitest/Jest dependency.
- Node `>=24` is the minimum engine; CI runs Node 26.

## Repository controls

- Ruleset **Protect main** (`29802472`): active, no bypass actors; blocks
  deletion and force pushes, requires a pull request (0 approving reviews so a
  solo maintainer can merge their own PRs, stale reviews dismissed, all review
  threads resolved) and the status checks `Node / TypeScript`,
  `Analyze (javascript-typescript)` and `Analyze (actions)` with strict
  up-to-date branch policy.
- Ruleset **Protect version tags** (`29803764`): active for `v*` tags; blocks
  deletion and update.
- Squash-only merges (`PR_TITLE` / `PR_BODY`), delete branch on merge,
  auto-merge and update-branch enabled.
- Actions: read-only default `GITHUB_TOKEN`, SHA pinning required.
- CodeQL default setup with the extended query suite.
- Dependabot: weekly version updates for npm and GitHub Actions, grouped.
- Secret scanning, push protection, Dependabot alerts, Dependabot security
  updates, private vulnerability reporting and Discussions enabled.

## References

- pnpm settings: <https://pnpm.io/settings>
- pnpm continuous integration: <https://pnpm.io/continuous-integration>
- pnpm supply-chain security: <https://pnpm.io/supply-chain-security>
- pnpm catalogs: <https://pnpm.io/catalogs>
- Biome configuration: <https://biomejs.dev/reference/configuration/>
- Biome formatter and linter: <https://biomejs.dev/guides/getting-started/>
- Node.js test runner: <https://nodejs.org/api/test.html>
- Node.js type stripping: <https://nodejs.org/api/typescript.html>
- GitHub rulesets: <https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets>
- GitHub Actions secure use: <https://docs.github.com/en/actions/reference/security/secure-use>
