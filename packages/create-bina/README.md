# @timo-abod/create-bina

```bash
npx create-bina@latest my-project
```

Scaffolds the **Bina environment** into `my-project/`: the governed TypeScript
workspace (CI, ruleset, release pipeline, docs, dormant templates), renamed to
your project, with:

- `bina.json` — the verifiable origin record (base tag, commit, tarball SHA-256)
- the `Built on Bina` mark in your README (hidden, simple, clear)
- a measured environment report from your own machine

Requires Node ≥ 22.18 and `pnpm` (installed automatically by Corepack-free
`npm i -g pnpm` if missing — the scaffold tells you).

Apache-2.0. Part of [Bina](https://github.com/TiMO-Abod/Bina).
