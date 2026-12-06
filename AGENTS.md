# trebor-portfolio

Static, Spanish-only personal portfolio. Astro renders every route
at build time; Vue components are authored as server-rendered markup and only get
JavaScript when a `client:*` directive is explicitly added.

## Stack

- Astro `^7.x` (`output: 'static'`), Node `>=22.23.4`, ESM (`"type": "module"`)
- Vue 3 via `@astrojs/vue`, authored with `<script setup lang="ts">`
- TypeScript strict via `astro/tsconfigs/strict`, import alias `@/*` → `src/*`
- Tailwind CSS 4 via `@tailwindcss/vite` (CSS-first: no `tailwind.config.js`)
- ESLint (flat config) + Prettier + `astro check` for lint, format and types
- No content collections, no Pinia, no router

Add tooling only when the task requires it; ask first.

## Commands

| Command                  | Action                                               |
| ------------------------ | ---------------------------------------------------- |
| `npm install`            | Install dependencies                                 |
| `npm run dev`            | Dev server on `localhost:4321`                       |
| `npm run build`          | Static build to `dist/` (requires `PUBLIC_SITE_URL`) |
| `npm run preview`        | Serve the build                                      |
| `npm run lint`           | ESLint over the repo                                 |
| `npm run lint:fix`       | ESLint with `--fix`                                  |
| `npm run format`         | Prettier `--write` over the repo                     |
| `npm run format:check`   | Prettier `--check`, fails on unformatted files       |
| `npm run check:astro`    | `astro check` (types in `.astro` and `.ts`)          |
| `npm run verify`         | lint → format:check → check:astro → build            |
| `npm run astro -- <cmd>` | Any Astro CLI command                                |

Dev server: run it in background mode — `astro dev --background` — and manage it
with `astro dev stop`, `astro dev status`, `astro dev logs`.

Set `PUBLIC_SITE_URL` in `.env` (from `.env.example`) before `npm run build`.
Development falls back to `http://localhost:4321`; production must use `https://`.

Lint, format and `astro check` are configured. CI and tests are not. Unused
imports are a lint error (`@typescript-eslint/no-unused-vars`); never commit with
`npm run verify` red. No pre-commit hooks: run the scripts yourself.

## Skills

Project skills live in `.agents/skills/` and are pinned in `skills-lock.json`
(source, commit and hash). They are instructions, not runtime code; review them
before use. Install or refresh with `npx skills add <repo> --skill <name> --yes`
and `npx skills update`; list with `npx skills ls`. Never edit a vendored skill by
hand: change the source or the lockfile through the CLI.

| Area             | Skills                                                                                                                  | Use for                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Web quality      | `web-quality-audit`, `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices`                         | Lighthouse, Core Web Vitals, WCAG, SEO and source quality reviews                    |
| Accessibility    | `accessibility-audit`, `accessibility-scan`, `accessibility-inspect`, `accessibility-fix`, `accessibility-diff`         | WCAG-EM audits, live scans, keyboard and screen-reader checks, fixes and regressions |
| Semantics and UI | `semantic-html-and-seo`, `wcag-accessibility`, `better-accessibility`, `web-design-guidelines`                          | HTML semantics, WCAG 2.2, focus and keyboard behavior, interface rules               |
| Security         | `web-security-review`, `code-review-security`, `secrets-scan`, `sca-audit`, `security-review`, `security-and-hardening` | OWASP Top 10, code review, secrets, dependency CVEs and hardening                    |

Existing project skills: `astro`, `astro-vue`, `vue-patterns`,
`context-engineering`, `impeccable`, `no-ai-slop`, `seo-vue-astro`,
`documentation-and-adrs`. `seo-vue-astro` is the framework-specific SEO
checklist; `seo` is the measurement-led audit.

Shared references live in `.agents/skills/shared/` (AccessLint methodology) and
`.agents/references/security-checklist.md` (hardening checklist).

OWASP's per-skill install omits `plays/` and `templates/`; both are vendored
inside each security skill. `npx skills update` can remove them, so re-copy
after an update. `npx skills ls` may mark a skill as modified when it carries
these vendored support files; that is expected.

### Audit workflow

1. Build with a real HTTPS URL: `PUBLIC_SITE_URL=https://... npm run build`
   (PowerShell: `$env:PUBLIC_SITE_URL='https://...'; npm run build`).
2. For rendered evidence, run `npm run preview` in the background and audit
   `/`. Use `web-quality-audit`/Lighthouse for measurement and
   `accessibility-audit` for WCAG-EM sampling.
3. Security pass: `npm audit --audit-level=high`, `npm audit signatures`, then
   `web-security-review`, `secrets-scan` and `sca-audit`.
4. Verify `dist/robots.txt`, `dist/sitemap.xml`, `dist/404.html`,
   `dist/og/es.jpg` and `dist/_headers` before publishing.
5. Report findings with evidence, `file:line`, severity and remediation. Do not
   run a fix skill against a finding that has not been reproduced.
6. AccessLint's live tiers need a debuggable Chrome. If its CLI cannot attach,
   fall back to Lighthouse/axe plus manual keyboard and screen-reader checks;
   automated passes are not manual coverage.

### Knowledge graph (graphify)

`/graphify` turns the repo into a queryable knowledge graph. Use it when the
question is structural — how docs, ADRs and code cross-reference, which communities
exist, what bridges them — not for ordinary "where is X defined" lookups; a plain
search is faster and free for those.

- Build once from the repo root: `/graphify .`. Code is extracted structurally
  (AST, no LLM); docs and images cost tokens. Semantic extraction uses Gemini only
  if `GEMINI_API_KEY`/`GOOGLE_API_KEY` is set, otherwise the host agent is the LLM.
- Outputs land in `graphify-out/` (`graph.html`, `GRAPH_REPORT.md`, `graph.json`)
  and are **generated artifacts**: reproducible with `/graphify .`, rewritten whole
  on every run, so they are not committed. `graphify-out/` stays in `.gitignore`
  (see Boundaries).
- Re-run with `/graphify . --update` (only new/changed files); query an existing
  graph with `/graphify query "<question>"` without rebuilding.
- Share findings by pasting the report sections (God Nodes, Surprising Connections,
  Suggested Questions) into an issue or a `docs/` note — not by versioning the folder.
- Run the pipeline from the project root so `graphify-out/` lands beside `.gitignore`;
  never point it at `dist/`, `node_modules/` or `.astro/`.

## Architecture

```
src/
├── config/                  # single import surface: env + site config
│   ├── env.ts               # typed values from astro:env/client + import.meta.env
│   ├── site.ts              # site meta, route paths
│   └── index.ts             # barrel: `import { site } from '@/config'`
├── i18n/
│   └── ui.ts                # shared chrome strings, typed UIKey + t()
├── infra/                   # shared, context-agnostic
│   ├── components/          # BaseButton.vue, ThemeToggle.astro
│   ├── layouts/             # BaseLayout.astro (html/head/meta/canonical/header/footer)
│   └── styles/
│       ├── global.css       # entry: tailwind + theme + base + slides + utilities
│       ├── theme.css        # @theme tokens (colors, fonts, radii, shadows) + light/dark overrides
│       ├── base.css         # @layer base element defaults
│       ├── slides.css       # stacked full-page sticky sheets
│       └── utilities.css    # @utility page-container, skip-link
└── pages/
    ├── index.astro          # `/` (landing)
    └── _contexts/           # ignored by the router: bounded contexts, vertical slices
        └── home/index/
            ├── Page.astro     # slice root: BaseLayout + sections
            ├── sections/      # slice-private sections
            └── i18n.ts        # slice copy (Spanish)
```

### Bounded contexts and vertical slices

- A **bounded context** is a folder under `src/pages/_contexts/`. `_` keeps it out
  of the route table.
- A **page slice** is `<context>/<page>/` and owns everything only it needs:
  `Page.astro`, its sections, and its `i18n.ts`.
- Route files in `src/pages/` are wiring only — they import the slice.
  Never put page markup there.

Adding a page `projects` in the `portfolio` context:

1. `src/pages/_contexts/portfolio/projects/Page.astro` + `sections/` + `i18n.ts`
2. `src/pages/projects/index.astro` → `<ProjectsPage />`

## Copy (Spanish only)

- The site has a single language: Spanish. There are no `/en/` or `/es/`
  routes and no locale routing in `astro.config.mjs`.
- Shared chrome strings (header, footer, a11y) live in `src/i18n/ui.ts`,
  resolved with `t(key)`; page copy lives in the slice's `i18n.ts` as a
  single `homeCopy` object typed from the Spanish copy.
- Never hardcode user-visible text in `.astro` or `.vue`.
- `BaseLayout` emits the canonical link (no `hreflang` alternates, no
  `x-default`); keep it the only place that writes document metadata.

## Vue conventions

- `.vue` files use `<script setup lang="ts">`, `PascalCase.vue`, typed
  `defineProps`/`withDefaults`, slots for composition, Tailwind utilities for
  styling.
- Shared components live in `src/infra/components` and must not import page
  slices. A component used by one slice belongs in that slice.
- Do **not** add `client:*` unless the component needs browser interactivity.
  Without it Vue renders to HTML with zero JavaScript shipped.
- Vue islands have no locale: they render the same Spanish copy as the rest
  of the page. Never read the URL to infer a locale inside an island.

## Styling (Tailwind 4)

- Utility classes in markup. No component `<style>` block unless a rule cannot be
  expressed with utilities.
- Tokens live only in `src/infra/styles/theme.css` under `@theme static`; dark
  mode overrides the same variables with `prefers-color-scheme`. Never hardcode a
  color, radius or font in a component: use `bg-page`, `text-ink`, `border-line`,
  `text-muted`, `bg-accent`, `text-accent-ink`, `rounded-card`.
- Shared custom utilities belong in `utilities.css` as `@utility`. One-off values
  use arbitrary syntax (`text-[clamp(2rem,6vw,8vw)]`), not a new utility.
- No `@apply` in Vue SFCs (it needs `@reference` and hides classes from markup).
- No `tailwind.config.js`: v4 is configured in CSS. `global.css` is the only
  stylesheet imported, and only `BaseLayout.astro` imports it.

## Config and environment variables

- `astro.config.mjs` declares the `astro:env` schema and integrations; it reads
  `.env` through Vite's `loadEnv` (config is evaluated before
  `import.meta.env` exists).
- Add a variable in three places: schema in `astro.config.mjs`, entry in
  `.env.example`, re-export in `src/config/env.ts`. Consume it from `@/config`,
  never from `import.meta.env` or `astro:env` directly in pages.
- `PUBLIC_*` values ship to the browser: never put secrets there. Server-only
  values need `context: 'server'` and must not be imported by islands.

## Boundaries

- Never commit `dist/`, `.astro/`, `node_modules/`, `graphify-out/`, `.env*`
  (`.env.example` excepted). Line endings are LF: `.gitattributes` normalizes
  them and Prettier writes `endOfLine: lf`; do not commit CRLF.
- Ask before adding a dependency or integration (static site; bundle size is the
  constraint).
- Site copy is Spanish only.

## Verification

- Any change: `PUBLIC_SITE_URL=https://trebor-dev.com npm run build` must pass
  (PowerShell: `$env:PUBLIC_SITE_URL='https://trebor-dev.com'; npm run build`), then
  check the rendered page in the dev server (`/`), not just the source.
- Before handing off: `npm run lint`, `npm run format:check` and
  `npm run check:astro` must pass (or `npm run verify` to run all three plus the
  build).
- Zero-JS rule: the built HTML must contain no `client:*` hydration scripts unless
  a component genuinely needs them. The home ships small non-hydrating scripts
  only: theme toggle, mobile menu, slide navigation, quotes carousel, tool-group
  selection and section-local effects (the manifesto and process cascades, the
  contact form, kit animation).
- No test suite exists. Add one only if the task asks for it.

## Project documentation

- `PRODUCT.md` — durable product truth: users, purpose, positioning, evidence and
  constraints. Update it when a product fact changes, not for visual work.
- `DESIGN.md` — visual system in the DESIGN.md format: tokens, typography, layout,
  depth, shapes, components and guardrails. Tokens are normative.
- `docs/system-design.md` — current architecture: module boundaries, rendering,
  language, tokens, configuration, failure modes and verification.
- `docs/decisions/` — ADRs for the decisions that shape the architecture. Read the
  relevant ADR before changing a boundary; write a new one to supersede it.

## Documentation

Full documentation: https://docs.astro.build

- [Environment variables / `astro:env`](https://docs.astro.build/en/guides/environment-variables/)
- [Vue integration](https://docs.astro.build/en/guides/integrations-guide/vue/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Framework components & hydration](https://docs.astro.build/en/guides/framework-components/)
- [Styling](https://docs.astro.build/en/guides/styling/)
