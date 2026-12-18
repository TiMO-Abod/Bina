# Resources

Curated external resources, grouped by what they contribute to Bina. The
documentation structure (architecture document, glossary, examples walkthrough,
resources list) was inspired by three learning repositories:
[donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer),
[karanpratapsingh/system-design](https://github.com/karanpratapsingh/system-design)
and [ashishps1/awesome-system-design-resources](https://github.com/ashishps1/awesome-system-design-resources) —
their pattern of explaining systems with navigation, solved examples and
curated links is what this documentation set applies to a governance repository.

## Supply chain and artifact security

- [SLSA](https://slsa.dev/) — the framework behind `provenance` attestations; every npm version carries SLSA v1 statements.
- [Sigstore](https://www.sigstore.dev/) — keyless signing; npm's Trusted Publishing uses it via OIDC.
- [in-toto](https://in-toto.io/) — the attestation format shipped as `.intoto.jsonl` release assets.
- [CycloneDX](https://cyclonedx.org/) — the SBOM format generated from `pnpm-lock.yaml` each release.
- [OSV-Scanner](https://github.com/google/osv-scanner) — scheduled + PR-diff vulnerability scans.
- [deps.dev](https://deps.dev/) — quick dependency health lookups when reviewing updates.

## OpenSSF

- [Best Practices badge](https://www.bestpractices.dev/) — Bina is at **Gold** ([project 18318](https://www.bestpractices.dev/en/projects/18318)).
- [Scorecard](https://scorecard.dev/) — automated security health check; the README badge.
- [Security Insights spec](https://github.com/ossf/security-insights-spec) — the `SECURITY_INSIGHTS.yml` schema used here.
- [Allstar](https://github.com/ossf/allstar) — continuous policy enforcement (candidate for org-level adoption).

## GitHub platform security

- [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rules/rules) — branch protection as code; "Protect main" enforces review + signatures.
- [OIDC / Trusted Publishing](https://docs.github.com/en/actions/security-for-github-actions/security-hardening-deployments/about-security-hardening-with-openid-connect) — why no `NPM_TOKEN` exists here.
- [Code scanning default setup](https://docs.github.com/en/code-security/secure-coding/enable-code-scanning-for-a-repository) — the CodeQL analyses behind the `Analyze (…)` checks.

## Tools this repository standardizes

- [pnpm](https://pnpm.io/) — workspace, catalog, supply-chain policies (`minimumReleaseAge`, `strictDepBuilds`, `blockExoticSubdeps`).
- [Biome](https://biomejs.dev/) — single-tool lint + format; replaced ESLint/Prettier (ADR 0002).
- [Node test runner](https://nodejs.org/api/test.html) — built-in tests with coverage thresholds (ADR 0003).
- [release-please](https://github.com/googleapis/release-please) — version automation from Conventional Commits (ADR 0007).
- [lefthook](https://github.com/evilmartians/lefthook) · [actionlint](https://rhysd.github.io/actionlint/) · [zizmor](https://zizmor.org/) · [Knip](https://knip.dev/) · [cspell](https://cspell.org/) · [markdownlint](https://github.com/DavidAnson/markdownlint) — the local + CI quality gates.

## Learning system design

The three inspiration repositories above are the starting point; their core
concepts (scalability, availability, consistency, caching, queues) map onto
Bina's operating story in [docs/ARCHITECTURE.md](ARCHITECTURE.md): the release
pipeline is a small distributed system with the same failure modes and
mitigations (two independent registries, staged gates, attestations, retries
with evidence).
