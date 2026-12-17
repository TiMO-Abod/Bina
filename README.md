<img src="assets/icon.svg" width="64" height="64" alt="">

# T3

[![CI](https://github.com/TiMO-Abod/T3/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TiMO-Abod/T3/actions/workflows/ci.yml)
[![CodeQL](https://github.com/TiMO-Abod/T3/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/TiMO-Abod/T3/actions/workflows/github-code-scanning/codeql)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Created in [T3 Code](https://t3.codes).

T3 is a TypeScript workspace scaffolded with **pnpm 12**, **Biome 2**, and
**Node.js 26** (TypeScript type stripping + built-in test runner). Every change
to `main` goes through a pull request and must pass CI.

## Requirements

- [Node.js](https://nodejs.org/) `>=24` (CI uses Node 26)
- [pnpm](https://pnpm.io/) `12.29.0` (pinned through `packageManager`; pnpm
  downloads the pinned version automatically)

## Quick start

```bash
pnpm install
pnpm run check      # Biome: lint + format + organize imports
pnpm run typecheck  # tsc --noEmit
pnpm run test       # node --test
pnpm run build      # tsc -p tsconfig.build.json -> dist/
```

## Scripts

| Script                  | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `pnpm run check`        | Biome check over the repository                 |
| `pnpm run check:fix`    | Apply safe Biome fixes                          |
| `pnpm run lint`         | Biome linter only                               |
| `pnpm run format`       | Format files in place                           |
| `pnpm run format:check` | Check formatting without writing                |
| `pnpm run typecheck`    | TypeScript check (`tsc --noEmit`)               |
| `pnpm run test`         | Node.js built-in test runner (`.test.ts` files) |
| `pnpm run build`        | Emit JavaScript + declarations to `dist/`       |

## Project structure

```text
.
├─ .github/
│  ├─ workflows/ci.yml      # CI: Biome, typecheck, test, build
│  ├─ ISSUE_TEMPLATE/       # Issue forms
│  ├─ dependabot.yml        # Weekly updates for npm + Actions
│  ├─ CODEOWNERS
│  └─ PULL_REQUEST_TEMPLATE.md
├─ docs/TOOLING.md          # pnpm, Biome, TypeScript research + comparisons
├─ src/                     # Application source + tests
├─ biome.json               # Linter, formatter, assist
├─ pnpm-workspace.yaml      # Workspace + catalog + supply-chain policy
├─ tsconfig.json            # Editor/typecheck config
└─ tsconfig.build.json      # Production build config
```

## Supply-chain and quality defaults

- `pnpm-workspace.yaml` centralizes dependency versions in a **catalog**, enforces
  a **3-day minimum release age** (`minimumReleaseAge: 4320`), `trustPolicy:
  no-downgrade`, `strictDepBuilds`, and `blockExoticSubdeps`.
- `biome.json` enables the recommended rules, organize-imports on save, and
  respects `.gitignore`.
- CI pins every action to a full commit SHA, runs with `contents: read`, and
  requires `Node / TypeScript` plus CodeQL (`Analyze (javascript-typescript)`,
  `Analyze (actions)`) on `main`.
- CodeQL (extended suite), Dependabot, secret scanning with push protection and
  private vulnerability reporting are enabled.

See [docs/TOOLING.md](docs/TOOLING.md) for the full tooling rationale,
pnpm 12 / Biome 2 features, and comparison with alternatives.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as
described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © TiMO-Abod
