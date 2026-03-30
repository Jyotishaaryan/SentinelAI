# SentinelAI

A complete IT hub project that transforms unstructured thoughts into clear goals, root causes, and actionable steps.

SentinelAI is a full-stack Confusion-to-Clarity engine that turns unstructured thoughts into clear goals, root-cause analysis, and actionable step-by-step plans.

## What This Project Does

Given a messy input like:

`I want to learn DSA but I procrastinate, do not know where to start, and waste time on social media.`

the system returns:

- Goal
- Problem list
- Root-cause mapping
- Step-by-step action plan

## Architecture

Based on the provided PDF workflow:

1. User Input Layer
2. Preprocessing Layer
3. Problem Breakdown Engine
4. Root Cause Detection Engine
5. Actionable Steps Generator
6. Response Structuring
7. Frontend Display

## Project Structure

```text
client/
  index.html
  styles.css
  app.js
server/
  index.js
  routes/analyze.js
  services/
    preprocess.js
    breakdown.js
    rootCause.js
    solution.js
    response.js
  utils/http.js
tests/
  analysis.test.js
docs/
  WORKFLOW_FROM_PDF.md
  IT_HUB_PITCH.md
```

## Run Locally

1. Start server:

```bash
npm start
```

2. Open:

`http://localhost:3000`

## API

### `POST /api/analyze`

Request:

```json
{
  "text": "I want to learn DSA but I procrastinate and waste time on social media."
}
```

Response shape:

```json
{
  "goal": "learn DSA",
  "overview": "Confusion converted into a clear action plan.",
  "preprocessing": {
    "sentenceCount": 1,
    "keywords": ["learn", "dsa", "procrastinate", "waste", "time", "social", "media"]
  },
  "analysis": [
    {
      "problem": "Procrastination",
      "cause": "Lack of structured schedule",
      "steps": ["...", "..."]
    }
  ],
  "summary": {
    "totalProblems": 1,
    "primaryAction": "Create a daily study schedule with fixed 60-minute blocks."
  }
}
```

## Test

```bash
npm test
```

## Notes

- No external runtime dependencies are required.
- The engine is rule-based and can later be upgraded with AI/LLM integration.
