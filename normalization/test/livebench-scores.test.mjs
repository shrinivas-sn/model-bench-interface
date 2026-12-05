import { test } from "node:test";
import assert from "node:assert/strict";
import {
  categoryAverages,
  overallScore,
  round2,
  assertTasksCategorised,
  splitCategoriesJson,
} from "../livebench-scores.mjs";

test("categoryAverages computes mean for each category from present tasks", () => {
  const tasks = { a: 80, b: 60, c: 90 };
  const categoryMap = { X: ["a", "b"], Y: ["c", "d"] };
  assert.deepEqual(categoryAverages(tasks, categoryMap), { X: 70, Y: 90 });
});

test("categoryAverages omits categories when no tasks are present", () => {
  const tasks = { a: 80 };
  const categoryMap = { X: ["a"], Y: ["z"] };
  assert.deepEqual(categoryAverages(tasks, categoryMap), { X: 80 });
});

test("overallScore computes arithmetic mean across all required categories", () => {
  assert.equal(overallScore({ X: 70, Y: 90 }, ["X", "Y"]), 80);
});

test("overallScore returns null if any required category is missing", () => {
  assert.equal(overallScore({ X: 70 }, ["X", "Y"]), null);
});

test("round2 rounds number to 2 decimal places and handles null", () => {
  assert.equal(round2(71.23456), 71.23);
  assert.equal(round2(null), null);
  assert.equal(round2(undefined), null);
});

test("assertTasksCategorised throws if any task is uncategorised", () => {
  assert.throws(
    () => assertTasksCategorised(["a", "q"], { X: ["a"] }),
    (err) => {
      assert(err instanceof Error);
      assert(err.message.includes("q"));
      return true;
    }
  );
  assert.doesNotThrow(() => assertTasksCategorised(["a"], { X: ["a", "b"] }));
});

// LiveBench release 2026-11-06 adds "_overall_weights" to categories.json.
const RELEASE_20261106 = {
  "Long Agentic": ["long_agentic"],
  Coding: ["coding"],
  Reasoning: ["reasoning"],
  _overall_weights: { "Long Agentic": 2.0, Coding: 1.5, Bogus: 9, Reasoning: -1 },
};

test("splitCategoriesJson separates categories from _overall_weights", () => {
  const { categories, weights } = splitCategoriesJson(RELEASE_20261106);
  assert.deepEqual(Object.keys(categories), ["Long Agentic", "Coding", "Reasoning"]);
  // Only positive, finite weights for known categories are kept (as on livebench.ai).
  assert.deepEqual(weights, { "Long Agentic": 2, Coding: 1.5 });
});

test("splitCategoriesJson handles a map without weights", () => {
  assert.deepEqual(splitCategoriesJson({ X: ["a"] }), { categories: { X: ["a"] }, weights: {} });
});

test("assertTasksCategorised does not throw on the 2026-11-06 categories.json", () => {
  assert.doesNotThrow(() =>
    assertTasksCategorised(["long_agentic", "coding", "reasoning"], RELEASE_20261106)
  );
});

test("overallScore applies weights; unlisted categories weigh 1", () => {
  // (60*2 + 80*1.5 + 90*1) / 4.5 = 330 / 4.5
  const avg = { "Long Agentic": 60, Coding: 80, Reasoning: 90 };
  const names = ["Long Agentic", "Coding", "Reasoning"];
  assert.equal(overallScore(avg, names, { "Long Agentic": 2, Coding: 1.5 }), 330 / 4.5);
  assert.equal(overallScore({ "Long Agentic": 60 }, names, { "Long Agentic": 2 }), null);
});
