# Confusion to Clarity Workflow

This project is implemented from the `confusion_to_clarity_detailed.pdf` flow:

1. User Input Layer
2. Preprocessing Layer
3. Problem Breakdown Engine
4. Root Cause Detection Engine
5. Actionable Steps Generator
6. Response Structuring
7. Frontend Display
8. Backend Architecture
9. API Flow (`POST /api/analyze`)
10. Data Flow Summary

## API Flow

`POST /api/analyze`

1. `preprocess(text)`
2. `breakdown(preprocessed)`
3. `detectRootCauses(problems)`
4. `generateSteps(rootCauseMap)`
5. `createStructuredResponse(...)`
6. Return JSON response

## Backend File Mapping

```text
/server
  /routes
    analyze.js
  /services
    preprocess.js
    breakdown.js
    rootCause.js
    solution.js
    response.js
  /utils
    http.js
```
