<!-- English README.md is canonical; this translation mirrors it. -->
# T3

[![CI](https://github.com/TiMO-Abod/T3/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/TiMO-Abod/T3/actions/workflows/ci.yml)
[![CodeQL](https://github.com/TiMO-Abod/T3/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/TiMO-Abod/T3/actions/workflows/github-code-scanning/codeql)
[![OpenSSF Best Practices Gold](https://www.bestpractices.dev/projects/18318/badge)](https://www.bestpractices.dev/en/projects/18318/gold)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/TiMO-Abod/T3/badge)](https://scorecard.dev/viewer/?uri=github.com/TiMO-Abod/T3)
[![REUSE status](https://api.reuse.software/badge/github.com/TiMO-Abod/T3)](https://api.reuse.software/info/github.com/TiMO-Abod/T3)
[![npm version](https://img.shields.io/npm/v/@timo-abod/t3?logo=npm)](https://img.shields.io/npm/v/@timo-abod/t3)
[![npm downloads](https://img.shields.io/npm/dm/@timo-abod/t3)](https://img.shields.io/npm/dm/@timo-abod/t3)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

مساحة عمل TypeScript محكومة الحوكمة من TiMO-Abod: تدمج جودة الإسهام، وأمن سلسلة التوريد، وأتمتة الإصدار في سير عمل واحد قابل لإعادة الإنتاج، وتثبت كل ادعاء بأدلة CI.

النسخة الإنجليزية ([README.md](README.md)) هي النسخة المرجعية؛ هذه الترجمة تحاكيها.

## التثبيت كحزمة (بعد النشر)

````bash
npm install @timo-abod/t3
```text

ثم استوردها:

```ts
import { APP_NAME } from "@timo-abod/t3"

console.log(APP_NAME) // "T3"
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
git clone https://github.com/TiMO-Abod/T3.git
cd T3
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
gh attestation verify dist-v0.4.3.zip --repo TiMO-Abod/T3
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

MIT — راجع [LICENSE](LICENSE).
````
