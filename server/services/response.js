function createStructuredResponse({
  originalText,
  preprocessed,
  analyzed,
  recommendations
}) {
  return {
    goal: analyzed.goal,
    overview: "Confusion converted into a clear action plan.",
    input: {
      originalText,
      cleanedText: preprocessed.cleanedText
    },
    preprocessing: {
      sentenceCount: preprocessed.sentences.length,
      keywords: preprocessed.keywords
    },
    analysis: recommendations,
    summary: {
      totalProblems: recommendations.length,
      primaryAction: recommendations[0]?.steps[0] || "Start with one small action."
    }
  };
}

module.exports = {
  createStructuredResponse
};
