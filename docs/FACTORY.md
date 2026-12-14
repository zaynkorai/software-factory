# Software Factory Architecture & Guard Rails

This repo demonstrates an agent-native, self-improving software factory designed for a public repository.

## 1. The Loop

1. **Tick (`skills/factory-loop/SKILL.md`)**: Triggered via Antigravity `/schedule` or Claude Code `/loop`. Resolves `needs-decision` items first, caps parallel workers at 3, and exits in seconds.
2. **Triage (`skills/triage/SKILL.md`)**: First-match-wins gate (`delete` → `reject` → `duplicate` → `invalid` → `limit` → `decide` → `accept`) before any worker starts.
3. **Worker (`skills/worker/SKILL.md`)**: Runs in an isolated `git worktree`, implements the change in `examples/target-app/`, verifies via `tsc --noEmit` + `node --test`, and appends a trace to `.factory-runs/traces.jsonl`. Never merges.
4. **Scorer (`skills/scorer/SKILL.md`)**: Grades finished traces on `correctness`, `efficiency` (`1 / attempts`), and `scopeCompliance` into `.factory-runs/grades.jsonl`.
5. **Self-Improver (`skills/improver/SKILL.md`)**: Reviews graded batches, identifies recurring retry/failure patterns, and proposes a `git diff` against `skills/worker/SKILL.md` for human review.

## 2. Guard Rails Enforced by GitHub (Not the Agent)

Agent instructions can be bypassed by prompt injection. These layers are enforced by GitHub regardless of agent behavior:

| Layer | Enforcement |
|---|---|
| **Ruleset on `main`** | PR-only merges; `factory-guard` and `test` checks required; no force-push or branch deletion. |
| **Factory Guard** (`.github/workflows/guard.yml`) | Runs on `pull_request_target` from `main` (never executes PR code). Blocks PRs touching paths outside `examples/target-app/src/` and `examples/target-app/tests/`, file deletions, >150 deleted lines, or dangerous patterns (`eval`, `new Function`, `child_process`, `process.env`). |
| **Target App Tests** (`.github/workflows/test.yml`) | Runs `tsc --noEmit` and `node --test` on every PR. |

**Known gap**: If the agent runs with the repo owner's GitHub token, GitHub cannot prevent it from merging its own PR—only its instructions do. Close this gap by using a separate bot account or GitHub App plus "require 1 approval" in the branch ruleset.

## 3. Kill Switches

```bash
# Limit new issues/comments to existing GitHub accounts (>24h old)
gh api -X PUT repos/<OWNER>/<REPO>/interaction-limits -f limit=existing_users -f expiry=one_day

# Emergency: collaborators only
gh api -X PUT repos/<OWNER>/<REPO>/interaction-limits -f limit=collaborators_only -f expiry=one_day

# Lift interaction limits
gh api -X DELETE repos/<OWNER>/<REPO>/interaction-limits
```

To pause the loop itself, cancel the active `/schedule` or `/loop` task.
