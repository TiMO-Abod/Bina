// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict"
import type { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, it } from "node:test"
import { main } from "../src/index.ts"
import {
  buildOriginManifest,
  builtOnBadge,
  rewriteAppName,
  rewritePackageJson,
  rewriteReadme,
  SKIP_PATHS,
  shouldExtract,
} from "../src/logic.ts"

describe("shouldExtract", () => {
  it("keeps environment files", () => {
    assert.equal(shouldExtract("package.json"), true)
    assert.equal(shouldExtract(".github/workflows/ci.yml"), true)
    assert.equal(shouldExtract("docs/ARCHITECTURE.md"), true)
    assert.equal(shouldExtract("src/index.ts"), true)
  })
  it("drops non-environment paths", () => {
    for (const skip of [
      "CHANGELOG.md",
      "coverage/lcov.info",
      "dist/index.js",
      "node_modules/x/y.js",
      "assets/png/a.png",
      "examples/x.md",
      "packages/create-bina/package.json",
    ]) {
      assert.equal(shouldExtract(skip), false, skip)
    }
  })
  it("drops directories and empty paths", () => {
    assert.equal(shouldExtract("docs/"), false)
    assert.equal(shouldExtract(""), false)
  })
  it("normalizes windows separators", () => {
    assert.equal(shouldExtract("docs\\ARCHITECTURE.md"), true)
  })
  it("exposes the skip list as data", () => {
    assert.ok(SKIP_PATHS.includes("node_modules/"))
  })
})

describe("rewritePackageJson", () => {
  const raw = JSON.stringify({
    name: "@timo-abod/bina",
    version: "1.0.0",
    description: "old",
    scripts: { prepare: "lefthook install", build: "tsc" },
  })
  const out = JSON.parse(rewritePackageJson(raw, "my-app"))
  it("renames the package and resets the version", () => {
    assert.equal(out.name, "my-app")
    assert.equal(out.version, "0.1.0")
  })
  it("rewrites the description and drops the prepare hook", () => {
    assert.equal(out.description, "my-app — built on the Bina environment.")
    assert.equal("prepare" in out.scripts, false)
    assert.equal(out.scripts["build"], "tsc")
  })
  it("creates empty scripts when the manifest has none", () => {
    const out = JSON.parse(rewritePackageJson('{"name":"x","version":"1.0.0"}', "proj"))
    assert.equal(Object.keys(out.scripts).length, 0)
  })
})

describe("rewriteAppName", () => {
  it("replaces the exported APP_NAME value", () => {
    assert.equal(
      rewriteAppName('export const APP_NAME = "Bina"', "my-app"),
      'export const APP_NAME = "my-app"',
    )
  })
  it("leaves other content untouched", () => {
    const src = 'export const APP_NAME = "Bina"\n// Copyright the Bina contributors.'
    const out = rewriteAppName(src, "my-app")
    assert.ok(out.includes("// Copyright the Bina contributors."))
  })
})

describe("buildOriginManifest", () => {
  it("records the verifiable provenance chain", () => {
    const manifest = buildOriginManifest({
      baseTag: "v1.0.0",
      baseCommit: "abc123",
      tarballSha256: "deadbeef",
      generatorVersion: "1.0.0",
      generatedAt: "2026-12-19T00:00:00Z",
    })
    assert.equal(manifest.base, "Bina")
    assert.equal(manifest.baseVersion, "1.0.0")
    assert.equal(manifest.baseTag, "v1.0.0")
    assert.equal(manifest.baseCommit, "abc123")
    assert.equal(manifest.tarballSha256, "deadbeef")
    assert.equal(manifest.generator, "create-bina@1.0.0")
    assert.equal(manifest.generatedAt, "2026-12-19T00:00:00Z")
  })
})

describe("rewriteReadme", () => {
  const readme = "# Bina\n\nBody here."
  it("retitles and inserts the hidden origin badge", () => {
    const out = rewriteReadme(readme, "my-app")
    assert.ok(out.startsWith("# my-app"))
    assert.ok(out.includes("<!-- Origin: built on the Bina environment (see bina.json). -->"))
    assert.ok(out.includes(builtOnBadge()))
    assert.ok(out.includes("Body here."))
  })
})

describe("builtOnBadge", () => {
  it("is a shields badge linking the environment", () => {
    const badge = builtOnBadge()
    assert.ok(badge.startsWith("[![Built on Bina]("))
    assert.equal(
      badge,
      "[![Built on Bina](https://img.shields.io/badge/built%20on-Bina%20Apache--2.0-blue?logo=github)](https://github.com/TiMO-Abod/Bina)",
    )
  })
})

describe("main (orchestration with injected dependencies)", () => {
  it("rejects invalid project names", async () => {
    await assert.rejects(
      () =>
        main({
          fetch: fetch,
          spawn: spawnSyncStub,
          cwd: ".",
          argv: [],
          log: () => {},
          generatorVersion: "1.0.0",
          now: () => "",
        }),
      /Usage:/,
    )
    await assert.rejects(
      () =>
        main({
          fetch: fetch,
          spawn: spawnSyncStub,
          cwd: ".",
          argv: ["bad name!"],
          log: () => {},
          generatorVersion: "1.0.0",
          now: () => "",
        }),
      /Usage:/,
    )
  })
  it("fails when the release is missing", async () => {
    await assert.rejects(
      () =>
        main({
          fetchJson: () => Promise.reject(new Error("Release v9.9.9 not found (HTTP 404)")),
          fetchBuffer: () => Promise.reject(new Error("unused")),
          spawn: spawnSyncStub,
          cwd: ".",
          argv: ["proj"],
          log: () => {},
          generatorVersion: "9.9.9",
          now: () => "",
        }),
      /not found/,
    )
  })
  it("fails when the destination exists", async () => {
    const work = mkdtempSync(join(tmpdir(), "bina-dup-"))
    mkdirSync(join(work, "proj"), { recursive: true })
    const spawnStub: typeof spawnSync = (command, args, options) => {
      if (command === "tar") {
        const extractDir = args[args.indexOf("-C") + 1] as string
        mkdirSync(join(extractDir, "Bina-v1.0.0", "src"), { recursive: true })
        writeFileSync(join(extractDir, "Bina-v1.0.0", "package.json"), "{}")
        writeFileSync(
          join(extractDir, "Bina-v1.0.0", "src/index.ts"),
          'export const APP_NAME = "Bina"\n',
        )
        writeFileSync(
          join(extractDir, "Bina-v1.0.0", "src/index.test.ts"),
          'assert.equal(APP_NAME, "Bina")\n',
        )
        writeFileSync(join(extractDir, "Bina-v1.0.0", "README.md"), "# Bina\n")
      }
      return { status: 0, stderr: "" }
    }
    await assert.rejects(
      () =>
        main({
          fetchJson: () => Promise.resolve({ tarballUrl: "x", commit: "abc" }),
          fetchBuffer: () => Promise.resolve(Buffer.from("placeholder")),
          spawn: spawnStub,
          cwd: work,
          argv: ["proj"],
          log: () => {},
          generatorVersion: "1.0.0",
          now: () => "",
        }),
      /Destination exists/,
    )
  })
})

function spawnSyncStub(): { status: number; stderr: string } {
  return { status: 0, stderr: "" }
}

function okFetch404(): Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }> {
  return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) })
}

void fetch
