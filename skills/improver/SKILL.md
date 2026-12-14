---
name: factory-improver
description: Observer and self-improvement agent run on a schedule/loop. Reviews graded runs and proposes a diff against skills/worker/SKILL.md.
---

# Factory Observer & Self-Improvement Agent

## Cadence
Run on a batch cadence via Antigravity `/schedule` or Claude Code `/loop` once at least 2 graded runs exist in `.factory-runs/grades.jsonl`.

## Procedure
1. **Observe Batch**: Read `.factory-runs/grades.jsonl` and compute:
   - Pass rate, average attempts, average `overall` score, and weakest rubric dimension.
2. **Find Patterns**: Inspect all runs where `passed === false` or `attempts > 1`. Identify the recurring root cause in `failureReasons` (not one-off noise).
3. **Propose Diff Against Definition-as-Code**:
   - Edit `skills/worker/SKILL.md` (or add a rule under `## Execution Loop`) to prevent the recurring failure on Attempt 1.
   - Do **not** auto-merge silently: output the `git diff skills/worker/SKILL.md` for human review (or open a PR/branch).
4. **Verify Baseline**: Once merged, score the next batch of runs to confirm `attempts` drops toward `1` and `efficiency` rises toward `1.0`.
