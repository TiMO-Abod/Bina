#!/usr/bin/env node
// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
/** CLI entry point (thin integration glue; excluded from unit coverage). */

import { readFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { main } from "./index.ts"

const REPO = "TiMO-Abod/Bina"

/** Fetch a release descriptor from the GitHub API. */
async function fetchRelease(tag: string): Promise<{ tarballUrl: string; commit: string }> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${tag}`, {
    headers: { "User-Agent": "create-bina" },
  })
  if (!res.ok) throw new Error(`Release ${tag} not found (HTTP ${res.status})`)
  const body = (await res.json()) as { tarball_url?: string; target_commitish?: string }
  if (!body.tarball_url || !body.target_commitish)
    throw new Error(`Release ${tag} is missing tarball or commit metadata`)
  return { tarballUrl: body.tarball_url, commit: body.target_commitish }
}

/** Download release bytes. */
async function download(url: string): Promise<Buffer> {
  const res = await fetch(url, {
    headers: { "User-Agent": "create-bina", Accept: "application/vnd.github+json" },
    redirect: "follow",
  })
  if (!res.ok) throw new Error(`Tarball download failed (HTTP ${res.status})`)
  return Buffer.from(await res.arrayBuffer())
}

const here = resolve(import.meta.dirname ?? ".")
const generatorVersion = (
  JSON.parse(readFileSync(join(here, "..", "package.json"), "utf8")) as { version: string }
).version

main({
  fetchJson: (tag) => fetchRelease(tag),
  fetchBuffer: (url) => download(url),
  spawn: spawnSync,
  cwd: process.cwd(),
  argv: process.argv.slice(2),
  log: (message) => console.log(message),
  generatorVersion: generatorVersion,
  now: () => new Date().toISOString(),
}).catch((error: unknown) => {
  console.error("create-bina failed:", error instanceof Error ? error.message : error)
  process.exitCode = 1
})

import { spawnSync } from "node:child_process"
