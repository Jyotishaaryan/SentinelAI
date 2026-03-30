const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "but",
  "by",
  "for",
  "from",
  "had",
  "has",
  "have",
  "he",
  "her",
  "his",
  "i",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "me",
  "my",
  "of",
  "on",
  "or",
  "she",
  "so",
  "that",
  "the",
  "their",
  "them",
  "there",
  "they",
  "this",
  "to",
  "too",
  "was",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "who",
  "why",
  "with",
  "you",
  "your"
]);

function splitSentences(text) {
  return text
    .split(/[.!?]+/g)
    .map((part) => part.trim())
    .filter(Boolean);
}

function extractKeywords(cleanedText) {
  const tokens = cleanedText.match(/[a-z0-9']+/g) || [];
  const unique = new Set();

  for (const token of tokens) {
    if (token.length < 3 || STOPWORDS.has(token)) {
      continue;
    }
    unique.add(token);
  }

  return [...unique];
}

function preprocess(text) {
  const normalized = text.replace(/\s+/g, " ").trim();
  const cleanedText = normalized.toLowerCase();
  const sentences = splitSentences(normalized);
  const keywords = extractKeywords(cleanedText);

  return {
    originalText: text,
    cleanedText,
    sentences,
    keywords
  };
}

module.exports = {
  preprocess,
  splitSentences,
  extractKeywords
};
