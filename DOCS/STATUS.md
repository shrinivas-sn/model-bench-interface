# Project status

**As of 05/12/2026.** Repo `E:/model-bench`, branch `main`.

## Current state
- **Robust effort/model pipeline 20/10** (`575ca01`, `cfa788d`, `e6ffeea`):
  - One effort list (`normalization/effort.mjs`: max…low, default, minimal, none).
    AA "(Reasoning)" = default, "(Non-reasoning)" = none, "(Minimal)" = minimal,
    "(X, Default Fallback)" = X (owner decisions).
  - `model_key` joins sources on the OpenRouter id, else the model's own name (`normalization/model-key.mjs`).
  - The picker adds important models LiveBench hasn't scored, by data rule:
    on Terminal-Bench, or AA-scored + OpenRouter-priced + LiveBench-tracked lab + released ≤ 180 days.
  - No model names in code (default pair = top LiveBench overall + best other company).
  - Result: 66 picker models (18 new), 30 with ≥ 2 measured levels; Opus 5.5 has all 5.
  - AA block: time to first token lower = better; a missing index reads "Not published by AA".
  - **Auto-deploy live 20/10:** the daily workflow deploys after ingest (secrets `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` set;
    run 39387718963 deployed version 0b77a206).
  - Gates: 121/121 tests, fixtures 5/5, tsc 0, build ok, verify:ui 107/107.
- **Daily ingest CI fixed 05/12** (`6b30590`): it had failed every day since 21/10 at `build:data`
  ("tasks is not iterable"). LiveBench release 2026-11-06 adds `_overall_weights` to `categories.json`.
  `splitCategoriesJson` (`normalization/livebench-scores.mjs`) splits it out; overall is now the weighted
  mean as on livebench.ai (Long Agentic ×2, Coding ×1.5, Design ×1.5, rest ×1). Still null if a category is missing.
  - Verified: 125/125 tests, tsc 0, run 47543598595 green (ingest, build, commit, deploy).
- Effort-levels plan (20/10) is archived in `DOCS/WORK/archive.md` and `DOCS/WORK/2026-10-20/WORK.md`.

## Pending
- **Owner actions**:
  - O3: Connect Cloudflare Workers Builds so daily data commits redeploy.
  - `probe/` is gitignored, so `verify-ui.mjs` (with the new effort checks) exists only on this machine.
    Decide whether to track it.
- Local `wrangler` calls need IPv4 first on this PC: `node --dns-result-order=ipv4first ./node_modules/wrangler/bin/wrangler.js …`
  (`npm run deploy` already does this).
- Dropped 20/10 (owner: "the bar is enough"): effort charts in place of bars (curve / score-vs-wait / dot strip samples, deleted).
- Known limits:
  - A model with no stated effort on any source shows its numbers as "effort not stated", with no buttons
    (e.g. MiniMax-M3, Step 5 Preview).
  - Names that differ beyond punctuation are not joined: `muse-wonder-1.0` (LiveBench) vs "Muse Wonder" (AA)
    shows twice; `gemini-3.1-pro` vs AA "Gemini 3.1 Pro Preview" stays separate.
    These are never guessed; `normalization/manual-aliases.json` is the place for reviewed aliases.

- Software-workflow record `DOCS/PRODUCT/` created 05/12 by `wf tiny start`. The tiny fix job escalated
  (54 lines, max 50); `wf next` → stage `survey` ("no profile besides base", "progress.md ## Survey is empty").
  wf checks: 0 fresh, 0 failing. The fix itself is shipped; the owner decides whether to run the survey or drop the job.
- LiveBench's site now averages only the categories a model has; ours gives null when one is missing (not changed).

## Next up (start here)
1. Check `gh run list --workflow ingest.yml --limit 3` stays green on the scheduled run (the site deploys daily).
2. Option: reviewed aliases in `normalization/manual-aliases.json` for `muse-wonder-1.0` ↔ "Muse Wonder" and `gemini-3.1-pro` ↔ "Gemini 3.1 Pro Preview".
