<!-- English README.md is canonical; this translation mirrors it. -->
# Bina

[![CI](https://github.com/TiMO-Abod/Bina/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TiMO-Abod/Bina/actions/workflows/ci.yml)
[![CodeQL](https://github.com/TiMO-Abod/Bina/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/TiMO-Abod/Bina/actions/workflows/github-code-scanning/codeql)
[![OpenSSF Best Practices Gold](https://www.bestpractices.dev/projects/18368/badge)](https://www.bestpractices.dev/en/projects/18368)
[![REUSE status](https://api.reuse.software/badge/github.com/TiMO-Abod/Bina)](https://api.reuse.software/info/github.com/TiMO-Abod/Bina)
[![coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/TiMO-Abod/Bina/coverage/coverage-summary.json&cacheSeconds=3600)](https://github.com/TiMO-Abod/Bina/blob/main/docs/STANDARDS.md)
[![npm version](https://img.shields.io/npm/v/@timo-abod/bina?logo=npm)](https://www.npmjs.com/package/@timo-abod/bina)
[![npm downloads](https://img.shields.io/npm/dm/@timo-abod/bina)](https://www.npmjs.com/package/@timo-abod/bina)
[![pnpm](https://img.shields.io/badge/pnpm-12.29.0-F69220?logo=pnpm)](https://pnpm.io/)
[![node](https://img.shields.io/node/v/%40timo-abod%2Fbina)](https://nodejs.org/)
[![Baseline](https://www.bestpractices.dev/projects/18368/baseline)](https://www.bestpractices.dev/projects/18368)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow)](https://www.conventionalcommits.org/)
[![Keep a Changelog](https://img.shields.io/badge/Keep%20a%20Changelog-1.1.0-purple)](https://keepachangelog.com/en/1.1.0/)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/TiMO-Abod/Bina/badge)](https://scorecard.dev/viewer/?uri=github.com/TiMO-Abod/Bina)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)

مساحة عمل TypeScript محكومة الحوكمة من TiMO-Abod: تدمج جودة الإسهام، وأمن سلسلة التوريد، وأتمتة الإصدار في سير عمل واحد قابل لإعادة الإنتاج، وتثبت كل ادعاء بأدلة CI.

النسخة الإنجليزية ([README.md](README.md)) هي النسخة المرجعية؛ هذه الترجمة تحاكيها.

**الحالة الحالية وخطوات المتابعة:** [HANDOFF.md](HANDOFF.md) (الإنجليزية، المرجع التشغيلي).

## التثبيت كحزمة

> **الحالة (2026-12-19):** الإصدار `1.0.0` منشور على npm؛ `2.0.0` و`create-bina`
> لهما إصدارات GitHub لكن نشرهما على npm ينتظر إعداد Trusted Publisher.
> التفاصيل والخطوات في [HANDOFF.md](HANDOFF.md).

````bash
npm install @timo-abod/bina
```text

ثم استوردها:

```ts
import { APP_NAME } from "@timo-abod/bina"

console.log(APP_NAME) // "Bina"
```text

الحزمة ESM فقط (`type: "module"`) مع تعريفات TypeScript مرفقة
(`exports["."].types`)؛ تتطلب Node.js `>=22.18`.

النشر يستخدم **Trusted Publishing** (إثبات origin عبر OIDC، بلا توكنات
طويلة الأمد) ويُحكم بمتغير المستودع `NPM_PUBLISH`؛ التفاصيل في
[docs/STANDARDS.md](docs/STANDARDS.md).

## المتطلبات

- [Node.js](https://nodejs.org/) `>=22.18` (CI يختبر Node 22/24/26؛ يثبّت `.node-version` الإصدار 26)
- [pnpm](https://pnpm.io/) `12.29.0` (مثبّت عبر `packageManager`؛ pnpm ينزّل الإصدار الدقيق تلقائيًا)

## البدء السريع

```bash
git clone https://github.com/TiMO-Abod/Bina.git
cd Bina
pnpm install        # يثبّت الاعتماديات ويهيئ خطافات Git المحلية
pnpm verify         # فحص كامل: تنسيق، أنواع، وثائق، تغطية 100%، بناء
pnpm dev            # أو: بناء مستمر أثناء التطوير
```text

## الأوامر

| الأمر | الغرض |
| --- | --- |
| `pnpm verify` | البوابة الكاملة: فحص + أنواع + وثائق + تغطية + بناء |
| `pnpm test` / `pnpm run test:coverage` | الاختبارات؛ التغطية إلزامية 100% |
| `pnpm build` | بناء `dist/` (`tsc`) |
| `pnpm check` / `pnpm run check:fix` | Biome: lint + تنسيق (إصلاح تلقائي بالثاني) |
| `pnpm run lint:docs` / `pnpm run spellcheck` | جودة الوثائق (markdownlint + cspell) |
| `pnpm run audit` | فحص الثغرات في الاعتماديات (يفشل على high+) |

## بنية المشروع

```text
src/               الكود المنشور (محلل Conventional Commits)
src/*.test.ts      اختبارات أمثلة + اختبارات خاصية (fast-check)
scripts/           مدققات CI: عناوين PR، أسماء الفروع، حوكمة مدراء الحزم
templates/         قوالب أنظمة بيئية خاملة: Python (uv)، Rust (cargo)، Go
docs/              STANDARDS، GOVERNANCE، TOOLING، ADRs، المعمارية، القاموس
.github/workflows/ CI، الإصدار، الأمان (CodeQL، OSV، Scorecard، مراجعة الاعتماديات)
```text

## جودة وأمان الافتراضيات

- كل تغيير يمر عبر pull request ولا يُدمج إلا بعد اجتياز 10 فحوص إلزامية
  (Node 22/24/26، actionlint، zizmor، CodeQL ×3، مراجعة الاعتماديات،
  الحوكمة) و**مراجعة موافقة من المُشرف الثاني** — مفروضة بقاعدة فروع.
- الالتزامات موقّعة SSH ومُنقّحة DCO؛ الدمج squash فقط وبخط تاريخي خطّي.
- التبعيات في كتالوج pnpm مع `minimumReleaseAge` 7 أيام، وسياسات
  سلسلة توريد صارمة، وفحص OSV، وقائمة تراخيص مسموحة.
- كل إصدار: SBOM (CycloneDX) + attestations موقّعة، SBOM منشور إلى GHCR،
  ونشر npm **مُدرَّج** يصدر بعد موافقة يدوية عبر Trusted Publishing (OIDC).

### التحقق من إصدار

```bash
gh attestation verify dist-v0.4.3.zip --repo TiMO-Abod/Bina
```text

## المساهمة والدعم

- المساهمة: [CONTRIBUTING.md](CONTRIBUTING.md) (التزامات + DCO + أسماء فروع)
- الحوكمة والأدوار: [docs/GOVERNANCE.md](docs/GOVERNANCE.md)
- معايير الهندسة: [docs/STANDARDS.md](docs/STANDARDS.md) — العقود والسياسات
- المعمارية: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · القاموس: [docs/GLOSSARY.md](docs/GLOSSARY.md)
- خارطة الطريق: [ROADMAP.md](ROADMAP.md) · المصادر المنسقة: [docs/RESOURCES.md](docs/RESOURCES.md)
- الثغرات الأمنية: [SECURITY.md](SECURITY.md) (بلاغ خاص، لا مشاكل عامة)
- الدعم: [SUPPORT.md](SUPPORT.md) · سلوك المجتمع: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## الترخيص

Apache-2.0 — راجع [LICENSE](LICENSE).
````
