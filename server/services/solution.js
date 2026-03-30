const STEP_TEMPLATES = [
  {
    pattern: /structured schedule/i,
    steps: [
      "Create a daily study schedule with fixed 60-minute blocks.",
      "Prepare the next day's tasks every night.",
      "Track completion with a simple daily checklist."
    ]
  },
  {
    pattern: /roadmap/i,
    steps: [
      "Choose one trusted roadmap and commit to it for 4 weeks.",
      "Start from fundamentals before advanced topics.",
      "Set weekly milestones with one revision day."
    ]
  },
  {
    pattern: /focus control/i,
    steps: [
      "Block distracting apps during study sessions.",
      "Use a 25/5 Pomodoro cycle for deep work.",
      "Keep phone in another room while working."
    ]
  },
  {
    pattern: /time-blocking/i,
    steps: [
      "Use time-blocking for study, work, and rest.",
      "Protect one non-negotiable learning slot every day.",
      "Review and adjust your weekly calendar every Sunday."
    ]
  },
  {
    pattern: /habit loop/i,
    steps: [
      "Attach study to an existing daily habit.",
      "Start with a 20-minute minimum study target.",
      "Reward completion to reinforce consistency."
    ]
  },
  {
    pattern: /cognitive load/i,
    steps: [
      "Break tasks into smaller chunks with clear outcomes.",
      "Limit your active goals to one priority at a time.",
      "Do a 5-minute reflection after each session."
    ]
  }
];

function stepsForCause(cause) {
  for (const template of STEP_TEMPLATES) {
    if (template.pattern.test(cause)) {
      return template.steps;
    }
  }

  return [
    "Define one measurable outcome for this problem.",
    "Break it into micro-steps and schedule them.",
    "Review progress every week and adjust."
  ];
}

function generateSteps(rootCauseMap) {
  return rootCauseMap.map((entry) => ({
    problem: entry.problem,
    cause: entry.cause,
    steps: stepsForCause(entry.cause)
  }));
}

module.exports = {
  generateSteps,
  stepsForCause
};
