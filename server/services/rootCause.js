const ROOT_CAUSE_RULES = [
  {
    pattern: /procrastination/i,
    cause: "Lack of structured schedule"
  },
  {
    pattern: /no clear starting point|unclear|where to start/i,
    cause: "Absence of roadmap"
  },
  {
    pattern: /social media/i,
    cause: "Low focus control"
  },
  {
    pattern: /time management/i,
    cause: "No time-blocking system"
  },
  {
    pattern: /consistency/i,
    cause: "Weak habit loop"
  },
  {
    pattern: /mental overload/i,
    cause: "Unmanaged cognitive load"
  }
];

function mapProblemToCause(problem) {
  for (const rule of ROOT_CAUSE_RULES) {
    if (rule.pattern.test(problem)) {
      return rule.cause;
    }
  }

  return "Unclear process and accountability gap";
}

function detectRootCauses(problems) {
  return problems.map((problem) => ({
    problem,
    cause: mapProblemToCause(problem)
  }));
}

module.exports = {
  detectRootCauses,
  mapProblemToCause
};
