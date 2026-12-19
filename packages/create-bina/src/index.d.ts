#!/usr/bin/env node
/** create-bina: scaffold the Bina environment into a new project. */
import { spawnSync } from "node:child_process"
export interface Deps {
  fetchJson: (url: string) => Promise<{
    tarballUrl: string
    commit: string
  }>
  fetchBuffer: (url: string) => Promise<Buffer>
  spawn: typeof spawnSync
  cwd: string
  argv: string[]
  log: (message: string) => void
  generatorVersion: string
  now: () => string
}
export declare function main(deps: Deps): Promise<void>
