// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
/** Pure scaffolding logic for create-bina (no I/O — fully unit-testable). */

/** Path prefixes and files excluded when extracting the environment. */
export const SKIP_PATHS: readonly string[] = [
  "CHANGELOG.md",
  "coverage/",
  "dist/",
  "node_modules/",
  "assets/png/",
  "assets/profile-identity/",
  "examples/",
  "packages/",
  ".github/workflows/release-please.yml",
]

interface ScaffoldPackageJson {
  name: string
  version: string
  description: string
  scripts: Record<string, string>
  [key: string]: unknown
}

/** Returns true when a tarball member path should be extracted. */
export function shouldExtract(memberPath: string): boolean {
  const normalized = memberPath.replace(/\\/g, "/")
  if (normalized.endsWith("/") || normalized === "") return false
  return !SKIP_PATHS.some((skip) => {
    const base = skip.replace(/\/$/, "")
    return normalized === base || normalized.startsWith(`${base}/`)
  })
}

/** Rewrites the scaffolded package.json for the new project. */
export function rewritePackageJson(raw: string, projectName: string): string {
  const parsed = JSON.parse(raw) as Partial<ScaffoldPackageJson>
  const scripts = { ...(parsed.scripts ?? {}) } as Record<string, string>
  delete scripts.prepare
  const next: ScaffoldPackageJson = {
    ...parsed,
    name: projectName,
    version: "0.1.0",
    description: `${projectName} — built on the Bina environment.`,
    scripts,
  } as ScaffoldPackageJson
  return `${JSON.stringify(next, null, 2)}\n`
}

/** Rewrites the APP_NAME export so the new project carries its own name. */
export function rewriteAppName(source: string, projectName: string): string {
  return source.replace(/APP_NAME( = |, )"Bina"/g, `APP_NAME$1${JSON.stringify(projectName)}`)
}

export interface OriginManifest {
  base: string
  baseVersion: string
  baseTag: string
  baseCommit: string
  tarballSha256: string
  generator: string
  generatedAt: string
}

/** Builds the bina.json origin manifest (the verifiable provenance record). */
export function buildOriginManifest(input: {
  baseTag: string
  baseCommit: string
  tarballSha256: string
  generatorVersion: string
  generatedAt: string
}): OriginManifest {
  return {
    base: "Bina",
    baseVersion: input.baseTag.replace(/^v/, ""),
    baseTag: input.baseTag,
    baseCommit: input.baseCommit,
    tarballSha256: input.tarballSha256,
    generator: `create-bina@${input.generatorVersion}`,
    generatedAt: input.generatedAt,
  }
}

/** The "Built on Bina" badge snippet written into the scaffolded README. */
export function builtOnBadge(): string {
  return "[![Built on Bina](https://img.shields.io/badge/built%20on-Bina%20Apache--2.0-blue?logo=github)](https://github.com/TiMO-Abod/Bina)"
}

/** Rewrites the scaffolded README: project-titled heading + the hidden badge line. */
export function rewriteReadme(readme: string, projectName: string): string {
  const heading = readme.replace("# Bina", `# ${projectName}`)
  const badge = `<!-- Origin: built on the Bina environment (see bina.json). -->\n${builtOnBadge()}\n`
  return heading.replace(`# ${projectName}\n`, `# ${projectName}\n${badge}`)
}
