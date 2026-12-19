/** Pure scaffolding logic for create-bina (no I/O — fully unit-testable). */
/** Path prefixes and files excluded when extracting the environment. */
export declare const SKIP_PATHS: readonly string[]
/** Returns true when a tarball member path should be extracted. */
export declare function shouldExtract(memberPath: string): boolean
/** Rewrites the scaffolded package.json for the new project. */
export declare function rewritePackageJson(raw: string, projectName: string): string
/** Rewrites the APP_NAME export so the new project carries its own name. */
export declare function rewriteAppName(source: string, projectName: string): string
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
export declare function buildOriginManifest(input: {
  baseTag: string
  baseCommit: string
  tarballSha256: string
  generatorVersion: string
  generatedAt: string
}): OriginManifest
/** The "Built on Bina" badge snippet written into the scaffolded README. */
export declare function builtOnBadge(): string
/** Rewrites the scaffolded README: project-titled heading + the hidden badge line. */
export declare function rewriteReadme(readme: string, projectName: string): string
