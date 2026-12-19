// Copyright the Bina contributors.
// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { before, describe, it } from "node:test"
import { main } from "../src/index.ts"

const ROOT = join(tmpdir(), "bina-integration-" + String(process.pid))

/** Creates a realistic base tarball via the system tar. */
function makeFixtureTarball(tag: string): Buffer {
  const dir = mkdtempSync(join(tmpdir(), "bina-fixture-"))
  const content = join(dir, `Bina-${tag}`)
  mkdirSync(content, { recursive: true })
  writeFileSync(
    join(content, "package.json"),
    JSON.stringify({
      name: "@timo-abod/bina",
      version: "1.0.0",
      scripts: { prepare: "lefthook install", build: "tsc", test: "node --test" },
    }),
  )
  mkdirSync(join(content, "src"), { recursive: true })
  writeFileSync(join(content, "src/index.ts"), 'export const APP_NAME = "Bina"\n')
  writeFileSync(
    join(content, "src/index.test.ts"),
    'import assert from "node:assert/strict"\nassert.equal(APP_NAME, "Bina")\n',
  )
  writeFileSync(join(content, "README.md"), "# Bina\n\nBody.\n")
  writeFileSync(join(content, "CHANGELOG.md"), "history\n")
  mkdirSync(join(content, "examples"), { recursive: true })
  writeFileSync(join(content, "examples/x.md"), "example\n")
  mkdirSync(join(content, ".github/workflows"), { recursive: true })
  writeFileSync(join(content, ".github/workflows/ci.yml"), "name: CI\n")
  const tarPath = join(dir, "base.tar.gz")
  const tar = spawnSync("tar", ["-czf", tarPath, "-C", dir, `Bina-${tag}`], { encoding: "utf8" })
  assert.equal(tar.status, 0, "fixture tar creation failed")
  const bytes = readFileSync(tarPath)
  rmSync(dir, { recursive: true, force: true })
  return bytes
}

const FIXTURE_BYTES = makeFixtureTarball("v1.0.0")
const FIXTURE_RELEASE = {
  tarballUrl: "https://example.invalid/tarball",
  commit: "abcdef1234567890",
}

/** Spawn wrapper: real tar, stubbed package-manager/git commands. */
function stubSpawn(
  command: string,
  args: readonly string[],
  options: { encoding: "utf8" } & Record<string, unknown>,
): { status: number; stderr: string } {
  if (command === "tar") return spawnSync(command, args, options)
  return { status: 0, stderr: "" }
}

function failingSpawn(): { status: number; stderr: string } {
  return { status: 1, stderr: "boom" }
}

function deps(cwd: string, argv: string[], spawnImpl: typeof stubSpawn, log: (m: string) => void) {
  return {
    fetchJson: () => Promise.resolve(FIXTURE_RELEASE),
    fetchBuffer: () => Promise.resolve(FIXTURE_BYTES),
    spawn: spawnImpl,
    cwd: cwd,
    argv: argv,
    log: log,
    generatorVersion: "1.0.0",
    now: () => "2026-12-19T00:00:00Z",
  }
}

describe("main integration (real tarball, stubbed package manager)", () => {
  let logs: Array<string>
  let work: string

  before(() => {
    work = mkdtempSync(join(tmpdir(), "bina-scaffold-out-"))
    logs = []
    return main(deps(work, ["proj-x"], stubSpawn, (m) => logs.push(m)))
  })

  it("extracts the environment and drops excluded paths", () => {
    const dest = join(work, "proj-x")
    assert.equal(existsSync(join(dest, "package.json")), true)
    assert.equal(existsSync(join(dest, "src/index.ts")), true)
    assert.equal(existsSync(join(dest, ".github/workflows/ci.yml")), true)
    assert.equal(existsSync(join(dest, "CHANGELOG.md")), false)
    assert.equal(existsSync(join(dest, "examples")), false)
    assert.equal(existsSync(join(dest, "bina.json")), true)
  })

  it("renames the package identity", () => {
    const dest = join(work, "proj-x")
    const pkg = JSON.parse(readFileSync(join(dest, "package.json"), "utf8")) as {
      name: string
      version: string
      description: string
      scripts: Record<string, string>
    }
    assert.equal(pkg.name, "proj-x")
    assert.equal(pkg.version, "0.1.0")
    assert.equal("prepare" in pkg.scripts, false)
    assert.equal(pkg.description, "proj-x — built on the Bina environment.")
  })

  it("rewrites the app name in code and tests", () => {
    const dest = join(work, "proj-x")
    assert.ok(readFileSync(join(dest, "src/index.ts"), "utf8").includes('APP_NAME = "proj-x"'))
    assert.ok(!readFileSync(join(dest, "src/index.test.ts"), "utf8").includes('"Bina"'))
  })

  it("inserts the hidden origin mark in the README", () => {
    const readme = readFileSync(join(work, "proj-x", "README.md"), "utf8")
    assert.ok(readme.startsWith("# proj-x"))
    assert.ok(readme.includes("<!-- Origin: built on the Bina environment (see bina.json). -->"))
  })

  it("records the verifiable origin manifest", () => {
    const manifest = JSON.parse(readFileSync(join(work, "proj-x", "bina.json"), "utf8")) as {
      base: string
      baseVersion: string
      baseCommit: string
      tarballSha256: string
      generator: string
    }
    assert.equal(manifest.base, "Bina")
    assert.equal(manifest.baseVersion, "1.0.0")
    assert.equal(manifest.baseCommit, "abcdef1234567890")
    assert.match(manifest.tarballSha256, /^[0-9a-f]{64}$/)
    assert.equal(manifest.generator, "create-bina@1.0.0")
  })

  it("reports progress and completion", () => {
    assert.ok(logs.some((l) => l.includes("Fetching Bina v1.0.0...")))
    assert.ok(logs.some((l) => l.includes("Environment ready:")))
    assert.ok(logs.some((l) => l.includes("Built on Bina")))
  })
})

describe("main failure paths", () => {
  it("fails when tar extraction fails", async () => {
    const work = mkdtempSync(join(tmpdir(), "bina-fail-"))
    await assert.rejects(
      () =>
        main(
          deps(
            work,
            ["proj"],
            () => ({ status: 1, stderr: "boom" }),
            () => {},
          ),
        ),
      /tar extraction failed: boom/,
    )
  })

  it("fails when pnpm install fails", async () => {
    const work = mkdtempSync(join(tmpdir(), "bina-fail-"))
    let calls = 0
    const spawn: typeof stubSpawn = (command, args, options) => {
      if (command === "tar") return spawnSync(command, args, options)
      calls++
      return { status: 1, stderr: "install went sideways" }
    }
    await assert.rejects(() => main(deps(work, ["proj"], spawn, () => {})), /pnpm install failed/)
    assert.equal(calls, 1)
  })

  it("fails on an empty tarball layout", async () => {
    const dir = mkdtempSync(join(tmpdir(), "bina-empty-"))
    const tarPath = join(dir, "empty.tar.gz")
    const tar = spawnSync("tar", ["-czf", tarPath, "-T", "NUL"], { encoding: "utf8" })
    if (tar.status !== 0) {
      mkdirSync(join(dir, "nothing"), { recursive: true })
      const t2 = spawnSync("tar", ["-czf", tarPath, "-C", dir, "nothing"], { encoding: "utf8" })
      assert.equal(t2.status, 0)
    }
    const bytes = readFileSync(tarPath)
    rmSync(dir, { recursive: true, force: true })
    const work = mkdtempSync(join(tmpdir(), "bina-fail-"))
    const d = deps(work, ["proj"], stubSpawn, () => {})
    d.fetchBuffer = () => Promise.resolve(bytes)
    await assert.rejects(() => main(d), /Unexpected tarball layout/)
  })
})

void readdirSync
