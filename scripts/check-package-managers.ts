// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
/**
 * Polyglot package-manager governance.
 *
 * Every ecosystem present in the repository must use its mandated package
 * manager, and rival managers must not appear:
 *
 *   TypeScript / JavaScript → pnpm   (pnpm-lock.yaml + pnpm-workspace.yaml)
 *   Python                  → uv     (uv.lock + [tool.uv])
 *   Rust                    → cargo  (Cargo.lock + rust-toolchain.toml)
 *   Go                      → go     (go.mod + go.sum)
 *
 * See docs/STANDARDS.md "Multi-ecosystem package managers".
 */

import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()

interface Check {
  readonly ecosystem: string
  readonly ok: boolean
  readonly detail: string
}

const checks: Array<Check> = []

const has = (rel: string): boolean => existsSync(join(ROOT, rel))

const read = (rel: string): string | null => {
  try {
    return readFileSync(join(ROOT, rel), "utf8")
  } catch {
    return null
  }
}

const record = (ecosystem: string, ok: boolean, detail: string): void => {
  checks.push({ ecosystem, ok, detail })
}

// ── TypeScript / JavaScript → pnpm (mandatory: the repository's language) ──
{
  const pnpmFiles = has("pnpm-lock.yaml") && has("pnpm-workspace.yaml")
  const rivals: Array<[string, string]> = [
    ["package-lock.json", "npm"],
    ["npm-shrinkwrap.json", "npm shrinkwrap"],
    ["yarn.lock", "Yarn"],
    ["bun.lockb", "Bun"],
    ["bun.lock", "Bun"],
  ]
  const found = rivals.filter(([file]) => has(file)).map(([, name]) => name)
  record(
    "TypeScript/JavaScript → pnpm",
    pnpmFiles && found.length === 0,
    pnpmFiles
      ? "pnpm-lock.yaml + pnpm-workspace.yaml present; no rival lockfiles"
      : `pnpm files present: ${pnpmFiles}; rival managers: ${found.length === 0 ? "none" : found.join(", ")}`,
  )
}

// ── Python → uv (checked when a Python project exists) ──
{
  let base: string | null = null
  if (has("pyproject.toml")) base = ""
  else if (has("python/pyproject.toml")) base = "python/"
  if (base === null) {
    record("Python → uv", true, "No Python project — skipped")
  } else {
    const pyproject = read(`${base}pyproject.toml`) ?? ""
    const usesUv = pyproject.includes("[tool.uv]")
    const lock = has(`${base}uv.lock`)
    const rivals: Array<[string, string]> = [
      ["Pipfile", "pipenv"],
      ["Pipfile.lock", "pipenv"],
      ["poetry.lock", "poetry"],
      ["requirements.txt", "pip"],
    ]
    const found = rivals.filter(([file]) => has(`${base}${file}`)).map(([, name]) => name)
    if (has(`${base}setup.py`) && !pyproject.includes("[build-system]")) found.push("setup.py")
    const ok = usesUv && lock && found.length === 0
    record(
      "Python → uv",
      ok,
      ok
        ? "uv.lock + [tool.uv] present; no rival managers"
        : `declares [tool.uv]: ${usesUv}; uv.lock: ${lock}; rival managers: ${found.length === 0 ? "none" : found.join(", ")}`,
    )
  }
}

// ── Rust → cargo (checked when a Rust crate exists) ──
{
  let base: string | null = null
  if (has("Cargo.toml")) base = ""
  else if (has("rust/Cargo.toml")) base = "rust/"
  if (base === null) {
    record("Rust → cargo", true, "No Rust project — skipped")
  } else {
    const lock = has(`${base}Cargo.lock`)
    const toolchain = read(`${base}rust-toolchain.toml`)
    const ok = lock && toolchain !== null
    record(
      "Rust → cargo",
      ok,
      ok
        ? "Cargo.lock + rust-toolchain.toml present"
        : `Cargo.lock: ${lock}; rust-toolchain.toml: ${toolchain !== null}`,
    )
  }
}

// ── Go → go modules (checked when a Go module exists) ──
{
  let base: string | null = null
  if (has("go.mod")) base = ""
  else if (has("go/go.mod")) base = "go/"
  if (base === null) {
    record("Go → go modules", true, "No Go project — skipped")
  } else {
    const goMod = read(`${base}go.mod`) ?? ""
    const block = goMod.match(/require\s*\(([^)]*)\)/)
    const blockHasDeps = block !== null && (block[1] ?? "").trim().length > 0
    const inline = /(^|\n)require\s+\S+\s+v\d/.test(goMod)
    const goSum = has(`${base}go.sum`)
    const replaced = goMod
      .split("\n")
      .some(
        (line) =>
          line.trimStart().startsWith("replace") ||
          (!line.trimStart().startsWith("//") && line.includes("=>")),
      )
    const depsDeclared = blockHasDeps || inline
    const ok = (goSum || !depsDeclared) && !replaced
    record(
      "Go → go modules",
      ok,
      ok
        ? "go.sum present or no dependencies declared; no replace directives"
        : `go.sum: ${goSum}; declared requires: ${depsDeclared}; replace directives: ${replaced}`,
    )
  }
}

// ── Report ──
let failures = 0
for (const check of checks) {
  console.log(`${check.ok ? "✓" : "✗"} [${check.ecosystem}] ${check.detail}`)
  if (!check.ok) failures++
}

if (failures > 0) {
  console.error(`\n${failures} package-manager governance check(s) failed.`)
  console.error('See docs/STANDARDS.md "Multi-ecosystem package managers".')
  process.exit(1)
}
console.log(`\nAll ${checks.length} package-manager governance checks passed.`)
