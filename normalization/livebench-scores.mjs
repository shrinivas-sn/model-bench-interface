/**
 * LiveBench score calculations — identical to the livebench.ai site.
 *
 * Rules:
 *  - Category score = arithmetic mean of all present, numeric task scores in that category.
 *    Categories with no present tasks are omitted.
 *  - Overall score = weighted mean of category averages, weights from the release's
 *    categories.json "_overall_weights" (unlisted categories weigh 1). If ANY category is
 *    missing, overall is null.
 *  - Rounding is applied only at output (display/serialization time), to 2 decimals.
 */

/**
 * Compute average for each category in categoryMap from raw task scores.
 *
 * @param {Record<string, number>} tasks
 * @param {Record<string, string[]>} categoryMap
 * @returns {Record<string, number>}
 */
export function categoryAverages(tasks, categoryMap) {
  const result = {};
  if (!tasks || !categoryMap) return result;

  for (const [cat, taskNames] of Object.entries(categoryMap)) {
    let sum = 0;
    let count = 0;
    for (const t of taskNames) {
      const val = tasks[t];
      if (typeof val === "number" && !Number.isNaN(val)) {
        sum += val;
        count += 1;
      }
    }
    if (count > 0) {
      result[cat] = sum / count;
    }
  }
  return result;
}

export const OVERALL_WEIGHTS_KEY = "_overall_weights";

/**
 * Split a LiveBench categories.json into the category map and the overall weights.
 * From release 2026-11-06 the file carries "_overall_weights" beside the categories.
 * Keeps only positive, finite weights for categories that exist (as livebench.ai does).
 *
 * @param {Record<string, unknown>} raw
 * @returns {{ categories: Record<string, string[]>, weights: Record<string, number> }}
 */
export function splitCategoriesJson(raw) {
  const { [OVERALL_WEIGHTS_KEY]: rawWeights, ...rest } = raw || {};
  const categories = {};
  for (const [cat, tasks] of Object.entries(rest)) {
    if (Array.isArray(tasks)) categories[cat] = tasks;
  }
  const weights = {};
  for (const [cat, w] of Object.entries(rawWeights || {})) {
    const n = Number(w);
    if (cat in categories && Number.isFinite(n) && n > 0) weights[cat] = n;
  }
  return { categories, weights };
}

/**
 * Compute overall score as the weighted mean of category averages (weight 1 when unlisted).
 * Returns null if any category in categoryNames is missing from averages.
 *
 * @param {Record<string, number>} averages
 * @param {string[]} categoryNames
 * @param {Record<string, number>} [weights]
 * @returns {number | null}
 */
export function overallScore(averages, categoryNames, weights = {}) {
  if (!averages || !categoryNames || categoryNames.length === 0) return null;
  let sum = 0;
  let total = 0;
  for (const cat of categoryNames) {
    const val = averages[cat];
    if (typeof val !== "number" || Number.isNaN(val)) {
      return null;
    }
    const w = weights?.[cat] ?? 1;
    sum += val * w;
    total += w;
  }
  return sum / total;
}

/**
 * Round a number to 2 decimal places. null/undefined stays null.
 *
 * @param {number | null | undefined} x
 * @returns {number | null}
 */
export function round2(x) {
  if (x == null || typeof x !== "number" || Number.isNaN(x)) return null;
  return Number(x.toFixed(2));
}

/**
 * Ensure all given task names belong to at least one category.
 *
 * @param {string[]} taskNames
 * @param {Record<string, string[]>} categoryMap
 * @throws {Error} If any task is not in any category
 */
export function assertTasksCategorised(taskNames, categoryMap) {
  const allCategorised = new Set();
  for (const tasks of Object.values(splitCategoriesJson(categoryMap).categories)) {
    for (const t of tasks) {
      allCategorised.add(t);
    }
  }

  const uncategorised = [];
  for (const t of taskNames || []) {
    if (!allCategorised.has(t)) {
      uncategorised.push(t);
    }
  }

  if (uncategorised.length > 0) {
    throw new Error(
      `LiveBench tasks without a category: ${uncategorised.join(
        ", "
      )} — update normalization/categories.mjs from categories_<release>.json`
    );
  }
}
