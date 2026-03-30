const { preprocess } = require("../services/preprocess");
const { breakdown } = require("../services/breakdown");
const { detectRootCauses } = require("../services/rootCause");
const { generateSteps } = require("../services/solution");
const { createStructuredResponse } = require("../services/response");
const { readJsonBody, sendJson } = require("../utils/http");

async function handleAnalyze(req, res) {
  try {
    const body = await readJsonBody(req);
    const text = typeof body.text === "string" ? body.text.trim() : "";

    if (!text) {
      sendJson(res, 400, { error: "Field 'text' is required." });
      return;
    }

    if (text.length < 15) {
      sendJson(res, 400, {
        error: "Please provide more context (at least 15 characters)."
      });
      return;
    }

    const preprocessed = preprocess(text);
    const analyzed = breakdown(preprocessed);
    const rootCauseMap = detectRootCauses(analyzed.problems);
    const recommendations = generateSteps(rootCauseMap);
    const response = createStructuredResponse({
      originalText: text,
      preprocessed,
      analyzed,
      rootCauseMap,
      recommendations
    });

    sendJson(res, 200, response);
  } catch (error) {
    sendJson(res, 500, {
      error: "Failed to analyze input.",
      details: error.message
    });
  }
}

module.exports = {
  handleAnalyze
};
