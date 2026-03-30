const assert = require("node:assert/strict");

const { preprocess } = require("../server/services/preprocess");
const { breakdown } = require("../server/services/breakdown");
const { detectRootCauses } = require("../server/services/rootCause");
const { generateSteps } = require("../server/services/solution");
const { createStructuredResponse } = require("../server/services/response");

function pipelineTest() {
  const input =
    "I want to learn DSA but I procrastinate, don't know where to start, and waste time on social media.";

  const preprocessed = preprocess(input);
  const analyzed = breakdown(preprocessed);
  const rootCauseMap = detectRootCauses(analyzed.problems);
  const recommendations = generateSteps(rootCauseMap);

  const result = createStructuredResponse({
    originalText: input,
    preprocessed,
    analyzed,
    rootCauseMap,
    recommendations
  });

  assert.equal(result.goal.toLowerCase().includes("learn dsa"), true);
  assert.equal(Array.isArray(result.analysis), true);
  assert.equal(result.analysis.length >= 2, true);
  assert.equal(Array.isArray(result.analysis[0].steps), true);
  assert.equal(result.analysis[0].steps.length > 0, true);
}

function preprocessTest() {
  const output = preprocess("Learn DSA now. Build habit and stay focused.");
  assert.equal(output.sentences.length, 2);
  assert.equal(output.keywords.includes("learn"), true);
  assert.equal(output.keywords.includes("focused"), true);
}

function run() {
  pipelineTest();
  preprocessTest();
  // eslint-disable-next-line no-console
  console.log("All tests passed.");
}

run();
