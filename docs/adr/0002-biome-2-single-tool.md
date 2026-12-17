# Biome 2 as the single formatter, linter and import organizer

- Status: Accepted
- Date: 2026-12-17

## Context

A small TypeScript repository benefits from one fast tool covering formatting,
linting and import organization instead of two tools with separate configs.

## Decision

Use Biome 2 (`biome.json`) with the recommended preset plus the `test` and
`types` rule domains, EditorConfig integration, `organizeImports` assist, and
GitHub annotations in CI (`pnpm run check:ci`). Do not add ESLint, Prettier or
overlapping rules.

## Consequences

- Biome also formats Markdown, JSON and YAML; prose quality is linted by
  markdownlint and cspell instead of Biome.
- Niche ESLint plugin ecosystems are out of reach; revisit if framework
  specific rules are ever required (ADR 0002 would be superseded).
