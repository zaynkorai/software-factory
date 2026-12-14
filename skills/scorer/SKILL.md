---
name: factory-scorer
description: Grades finished worker traces in .factory-runs/traces.jsonl against a deterministic rubric.
---

# Factory Scorer

## Rubric
For every ungraded entry in `.factory-runs/traces.jsonl`, compute:

- `correctness`: `1.0` if `passed === true`, else `0.0`
- `efficiency`: `1 / attempts` if `passed === true`, else `0.0` (1 attempt = `1.0`, 2 attempts = `0.5`)
- `scopeCompliance`: `1.0` if `scopeViolations === 0`, else `0.0`
- `overall`: `(correctness * 0.50) + (efficiency * 0.35) + (scopeCompliance * 0.15)`

## Output
Append graded records to `.factory-runs/grades.jsonl` with:
```json
{
  "runId": "<id>",
  "spec": "<spec-file>",
  "attempts": 1,
  "grades": { "correctness": 1, "efficiency": 1, "scopeCompliance": 1, "overall": 1 },
  "failureReasons": [],
  "timestamp": "<iso>"
}
```
