const GOAL_PATTERNS = [
  /\b(?:i want to|i need to|i am trying to|i'm trying to|my goal is to|goal is to|aim to)\s+([^,.!?;]+)/i,
  /\b(?:learn|build|improve|prepare for|finish)\s+([^,.!?;]+)/i
];

const PROBLEM_RULES = [
  {
    match: /\bprocrastinat|delay|postpone|put off\b/i,
    label: "Procrastination"
  },
  {
    match: /\bdon't know where to start|no clear start|unclear starting point|confused where to begin\b/i,
    label: "No clear starting point"
  },
  {
    match: /\bsocial media|instagram|youtube|reels|scrolling\b/i,
    label: "Social media distraction"
  },
  {
    match: /\bno schedule|no routine|inconsistent|not consistent|can't stay consistent\b/i,
    label: "Lack of consistency"
  },
  {
    match: /\black of time|busy schedule|no time|time management\b/i,
    label: "Time management issues"
  },
  {
    match: /\bstress|anxiety|overwhelm|overwhelmed\b/i,
    label: "Mental overload"
  }
];

function detectGoal(text, sentences) {
  for (const pattern of GOAL_PATTERNS) {
    const match = text.match(pattern);
    if (match?.[1]) {
      return match[1].trim();
    }
  }

  if (sentences.length > 0) {
    return sentences[0];
  }

  return "Clarify personal goal";
}

function detectProblems(text, sentences) {
  const found = new Set();

  for (const rule of PROBLEM_RULES) {
    if (rule.match.test(text)) {
      found.add(rule.label);
    }
  }

  if (found.size === 0) {
    for (const sentence of sentences) {
      if (/\b(can't|cannot|struggle|problem|hard|difficult)\b/i.test(sentence)) {
        found.add(`Challenge: ${sentence}`);
      }
    }
  }

  if (found.size === 0) {
    found.add("Unclear blocking issue");
  }

  return [...found];
}

function breakdown(preprocessed) {
  const sourceText = preprocessed.originalText;
  const goal = detectGoal(sourceText, preprocessed.sentences);
  const problems = detectProblems(sourceText, preprocessed.sentences);

  return {
    goal,
    problems
  };
}

module.exports = {
  breakdown,
  detectGoal,
  detectProblems
};
