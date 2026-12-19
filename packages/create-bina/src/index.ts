#!/usr/bin/env node

// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
/** create-bina: scaffold the Bina environment into a new project. */

import type { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import {
  buildOriginManifest,
  builtOnBadge,
  rewriteAppName,
  rewritePackageJson,
  rewriteReadme,
  shouldExtract,
} from "./logic.ts"

export interface Deps {
  fetchJson: (tag: string) => Promise<{ tarballUrl: string; commit: string }>
  fetchBuffer: (url: string) => Promise<Buffer>
  spawn: typeof spawnSync
  cwd: string
  argv: string[]
  log: (message: string) => void
  generatorVersion: string
  now: () => string
}

export async function main(deps: Deps): Promise<void> {
  const projectName = deps.argv[0]
  if (!projectName || !/^[a-z0-9][a-z0-9._-]*$/i.test(projectName)) {
    throw new Error("Usage: create-bina <project-name>  (letters, digits, dot, dash, underscore)")
  }
  const dest = resolve(deps.cwd, projectName)

  const baseTag = `v${deps.generatorVersion}`
  deps.log(`Fetching Bina ${baseTag}...`)
  const release = await deps.fetchJson(baseTag)
  deps.log(`Downloading the environment tarball (commit ${release.commit.slice(0, 12)})...`)
  const tarball = await deps.fetchBuffer(release.tarballUrl)
  const tarballSha256 = createHash("sha256").update(tarball).digest("hex")

  const work = mkdtempSync(join(tmpdir(), "bina-scaffold-"))
  const tarPath = join(work, "base.tar.gz")
  writeFileSync(tarPath, tarball)
  const extractDir = join(work, "extracted")
  mkdirSync(extractDir)
  const tar = deps.spawn("tar", ["-xzf", tarPath, "-C", extractDir], { encoding: "utf8" })
  if (tar.status !== 0) throw new Error(`tar extraction failed: ${tar.stderr}`)
  rmSync(tarPath)

  // The tarball has a single top-level directory (Bina-<ref>); walk past it.
  const topLevel = readdirSync(extractDir)[0]
  if (!topLevel) throw new Error("Unexpected tarball layout (no top-level directory)")
  const sourceRoot = join(extractDir, topLevel)

  try {
    mkdirSync(dest)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      throw new Error(`Destination exists: ${dest}`)
    }
    throw error
  }
  for (const entry of readdirSync(sourceRoot)) {
    if (!shouldExtract(entry)) continue
    cpSync(join(sourceRoot, entry), join(dest, entry), { recursive: true })
  }
  rmSync(extractDir, { recursive: true, force: true })

  // Project rename: package identity + app name + README badge + origin manifest.
  const pkgPath = join(dest, "package.json")
  writeFileSync(pkgPath, rewritePackageJson(readFileSync(pkgPath, "utf8"), projectName))
  for (const file of ["src/index.ts", "src/index.test.ts"]) {
    const path = join(dest, file)
    let source: string
    try {
      source = readFileSync(path, "utf8")
    } catch {
      continue
    }
    writeFileSync(path, rewriteAppName(source, projectName))
  }
  const readmePath = join(dest, "README.md")
  writeFileSync(readmePath, rewriteReadme(readFileSync(readmePath, "utf8"), projectName))
  const manifest = buildOriginManifest({
    baseTag: baseTag,
    baseCommit: release.commit,
    tarballSha256: tarballSha256,
    generatorVersion: deps.generatorVersion,
    generatedAt: deps.now(),
  })
  writeFileSync(join(dest, "bina.json"), `${JSON.stringify(manifest, null, 2)}\n`)

  deps.log("Installing dependencies (this also installs the Git hooks)...")
  const install = deps.spawn("pnpm", ["install"], { cwd: dest, encoding: "utf8" })
  if (install.status !== 0) throw new Error(`pnpm install failed: ${install.stderr}`)

  deps.log("")
  deps.log(`Environment ready: ${dest}`)
  deps.log(
    `Origin recorded in bina.json (base ${baseTag}, commit ${release.commit.slice(0, 12)}, tarball sha256 ${tarballSha256.slice(0, 16)}...)`,
  )
  deps.log("Next: create the GitHub repository, push, and enable Actions.")
  deps.log(`Your README carries the "Built on Bina" mark:\n  ${builtOnBadge()}`)
}
