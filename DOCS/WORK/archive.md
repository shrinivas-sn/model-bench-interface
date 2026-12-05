# WORK archive

Overflow from STATUS.md, moved verbatim at trim time.

## 30/09/2026 — from STATUS.md (superseded by the real-data plan)

**As of 28/09/2026.**

### Current state
- **Live at https://model-bench.shrinu.workers.dev** (Next.js 15 static export on Cloudflare Workers).
- **Ingestion & Aliasing**: 4 declarative adapters (`openrouter`, `swe-bench-verified`, `livebench-scores`, `livebench-cost`) → 458 catalog models, 63 LiveBench rows, 72 matched SWE-bench Verified runs.
- **UI**: Clean one-liner reasoning effort dropdown, real-time Workload & Cost Estimator. The benchmarks panel was collapsed (28/09, owner feedback: information overload) into one `<details>` line expanding to a compact A/B/Δ table.
- **Gates**: `verify:fixtures` 4/4 · `npm test` 76/76 · `tsc` clean · `npm run build` 7/7 static pages · `verify:ui` 115/115 checks.

### Pending
- Cloudflare Workers Builds webhook verification for automatic cron sync redeployments.

### Next up (start here)
1. **Re-run full gates after the collapse**: `npm test` and `npm run verify:ui` against the new collapsed benchmarks section.
2. **Live Deployment Verification**: Confirm static export and build assets deployed on Cloudflare Workers.
3. **Additional Developer Benchmarks**: Monitor upstream SWE-bench Verified and Artificial Analysis feeds for new model evaluations.

## 28/09/2026 — from STATUS.md

### Superseded state (before the benchmarks collapse)

- **UI**: Clean one-liner reasoning effort dropdown, unified Official Developer & Terminal Benchmarks showcase (Reasoning, Coding Proficiency, Autonomous Terminal/Tools, SWE-bench GitHub issues), and real-time Workload & Cost Estimator with transparent formula breakdown.

### Next up (as recorded pre-collapse)

1. **Additional Developer Benchmarks**: Monitor upstream SWE-bench Verified and Artificial Analysis feeds for new model evaluations.

## 26/09/2026 — from STATUS.md

### Superseded state (morning)

- Project created 26/09/2026 after a brainstorm. **No code exists yet.**
- Decisions locked (see `CONTEXT/DECISIONS.md`): Next.js; JSON-first sources — OpenRouter
  `/api/v1/models` (model registry backbone + pricing), SWE-bench `experiments` repo,
  LiveBench repo data; head-to-head compare is the core playground view; GitHub Actions
  cron for freshness.
- Jev design layer verdict: **adopt** `ui-design-chain-gate.js` + the 196-pick design
  catalog as the design-token authority — run at scaffold time with domain
  `ai-benchmark-analytics`, audience `developers`; **skip** `scaffold-frontend.js`
  wholesale generation; optional later: `slop-prelint-gate.js`.

### Verification detail (evening)

- Gate results: `npm test` 13/13 pass; `npm run verify:fixtures` → openrouter 6/6,
  swe-bench-verified 4/4, livebench-scores 60/60, livebench-cost 6/6 — all ratio 1.00
  (threshold 0.8). `npm run build` clean after clearing a stale `.next` cache
  (`PageNotFoundError` on page-data collection; `rm -rf .next` resolved it).
- Live ingest 26/09: openrouter 458 models, swe-bench-verified 180 systems,
  livebench-scores 1,449 rows, livebench-cost 63 rows — every canary OK
  (`data/freshness.json`).
- Match rates at build: LiveBench 55/63 matched, SWE-bench 51/180 matched.
  Unmatched LiveBench names: `inkling-xhigh`, `qwen3.8-max`, `smaug-agentic`,
  `smaug-mini`, `ox-alpha-max`, `qwen3.8-flash-next`, `smaug-flash`, `union-alpha`.
- Bug fixed: `.gitignore` excluded `store/` and `data/` while the ingest cron commits
  exactly those (`git add store/ data/` would fail on CI). Both now tracked; `runs/`
  and (restored) `next-env.d.ts` stay ignored.

## 27/09/2026 — superseded STATUS.md (UI redesign + deploy session)

Moved verbatim when STATUS.md was trimmed on 28/09/2026.

### Current state (as recorded 27/09)

- **Live at https://model-bench.shrinusn2001.workers.dev and synced with GitHub `origin/main`.**
- Product: "Model Bench" — Next.js static edge app comparing frontier LLMs (Claude, GPT, Gemini, etc.)
  across LiveBench, SWE-bench Verified, and OpenRouter pricing/context.
- Ingestion: GitHub Actions daily cron (.github/workflows/ingest.yml) refreshes at 02:30 UTC.
  4 declarative adapters; verified parse ratio 1.00; stores accumulate history in git.
- Normalization: pure effort parser (explicit forms only, bare -max null); alias matcher;
  scores.json emitted at build time.
- UI: Command palette picker (cmdk + vaul), company grouping, effort chips, recents,
  shareable URL params (?a=...&b=...), model comparison cards, paired capability bars, radar chart.
- Quality Gates: `npm test` 28/28 pass; `MOBILE.md` 0 failing checks across 4 routes x 4 viewports;
  `npm run build` static export clean (7/7 pages generated); all live endpoints verify 200 (unknown 404).

### Pending (as recorded 27/09)

- Manual alias table for SWE-bench systems (org/team display names) to lift 51/180 match rate.
- Investigate 8 unmatched LiveBench names on `/quality`.

### Next up (as recorded 27/09)

1. Connect Workers Builds in the Cloudflare dashboard (Settings -> Builds -> Connect to Git) if not already active.
2. Build manual alias table for SWE-bench systems on /quality to improve the 51/180 match rate.

### Correction recorded 28/09/2026

The "Live at https://model-bench.shrinusn2001.workers.dev" line above was wrong. That host
no longer resolves (curl returns 000 on `/`, `/matrix` and `/nope`). The account's actual
workers.dev subdomain is `shrinu`, confirmed by a `npm run deploy` that printed
`https://model-bench.shrinu.workers.dev` and by curl returning 200/200/404 on the three
checks. Any doc or bookmark pointing at `shrinusn2001` should be updated.

## 17/10/2026 — from STATUS.md (superseded by reasoning effort switcher release)

**As of 30/09/2026.**

### Current state
- **Live at https://model-bench.shrinu.workers.dev** (Next.js 15 static export on Cloudflare Workers, deployed and verified).
- **Sources**: LiveBench 2026-06-25, Terminal-Bench 4.0 (official), Artificial Analysis waiting on API key, OpenRouter prices. Old BenchLM 2.0 snapshot and stale SWE-bench Verified removed.
- **UI**: Compare page shows LiveBench, Terminal-Bench 4.0 and Artificial Analysis (key-gated) with direct links to publishers.
- **Published-numbers upgrade complete (30/09/2026)**: All 5 phases executed, committed, pushed to `main`, and deployed.
- **Gates**: `npm test` 91/91 · `npm run build` static export clean · `npm run verify:fixtures` 5/5 PASS · `npx tsc --noEmit` 0 errors · `npm run verify:ui` 96/96 PASS.

## 19/10/2026 — from STATUS.md (17/10 effort fix, committed as `dbc44c8`)

- **Reasoning-effort bug fixed, measured-only (17/10/2026, uncommitted)**:
  - Root cause: `getAvailableEfforts` unioned OpenRouter `supported_efforts` (API configurability flag) with measured runs — every model got low→max buttons, but LiveBench 2026-09-02 has one row per model (verified live CSV: 48 bare names, `effort: null`), so low→max left all numbers pinned; single-run Terminal-Bench models blanked to `—`.
  - Fix (logic only, no UI change): efforts offered only when a benchmark row actually tested them — LiveBench sibling variants, Terminal-Bench `reasoning_effort`, or Artificial Analysis `effort`. Only 3 models have multi-effort TB runs (gpt-6-astra 58.18→50.61, claude-fable-5.1 57.88→43.33, claude-opus-5 5 levels); rest show their single published run.
  - Touched: `lib/picker.mjs`, `components/HeadToHead.tsx` (7 call sites), `normalization/test/picker-stages.test.mjs`.
- **Gates**: `npm test` 97/97 PASS · `npm run verify:fixtures` 5/5 PASS · `npx tsc --noEmit` 0 errors (`npm run build` not run — timed out at 30s).

## 20/10/2026 (moved from STATUS.md)

- adapter-ingestion **0.8.0** csv kind available (still on `^0.6.0`). It could replace `csv.mjs` and the cost
  `fetchImpl`, but the scores unpivot still needs code. Optional.

## 05/12/2026 (moved from STATUS.md)

- **Effort-levels plan done and closed 20/10** (archived in `DOCS/WORK/2026-10-20/WORK.md`).
  All of it is on `main`, pushed:
  - **LiveBench ingest fixed.** LiveBench 2 serves `https://livebench.ai/data/<YYYYMMDD>/{table,cost}.csv`;
    the release ids are in its bundle. Manual ingest run 39382018552 was green on release 2026-10-14
    (48 models). The new release renames `long_horizon`→`long_agentic` ("Long Agentic") and
    `design_layout`→`design`; the categories map is added.
  - **Effort coverage** (`normalization/effort-coverage.mjs`, report in `DOCS/WORK/2026-10-20/`):
    3 models with ≥ 2 measured levels (claude-fable-5.1, claude-opus-5, gpt-6-astra, all Terminal-Bench);
    LiveBench 2026-10-14 has 0 effort rows. `none` is now the lowest level.
  - **Every head-to-head score shows its effort:** `scoreAtEffort` in `lib/compare.mjs`.
    Each side shows the chip, "effort not stated" or "Not measured at {level}" with buttons for the measured levels.
    The matrix uses the same wording.
  - Gates: 111/111 tests, fixtures 5/5, tsc 0, build ok, verify:ui 101/101.
