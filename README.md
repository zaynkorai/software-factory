# Software Factory: This is all you need.

By [Zayn Korai](https://x.com/zaynkorai)

Self improving software factory example using version controlled skills. Built with markdown skills, git worktrees, and GitHub Actions. No custom orchestrator code.

Full write-up: [docs/ARTICLE.md](docs/ARTICLE.md)

## Files

- `examples/target-app/` - Sample TypeScript app (`TaskStore`, `getDailySummary`) with unit tests.
- `specs/` - Task specs with `allowed_paths` and acceptance criteria.
- `skills/factory-loop/SKILL.md` - Runs one tick: checks `needs-decision`, triages new specs, dispatches up to 3 parallel workers, scores finished traces, and triggers `improver`.
- `skills/triage/SKILL.md` - Classifies specs or issues (`delete`, `reject`, `duplicate`, `invalid`, `limit`, `decide`, `accept`) before any worker runs.
- `skills/worker/SKILL.md` - Runs in a `git worktree`, edits only `allowed_paths`, runs `tsc` and `node --test`, logs traces to `.factory-runs/traces.jsonl`, and never merges.
- `skills/scorer/SKILL.md` - Grades traces in `.factory-runs/traces.jsonl` into `.factory-runs/grades.jsonl`.
- `skills/improver/SKILL.md` - Reads graded batches and proposes a `git diff` against `skills/worker/SKILL.md`.
- `.github/workflows/guard.yml` - Blocks PRs that touch protected paths, rename/delete files, or add unsafe code.
- `.github/workflows/test.yml` - Runs typecheck and tests on every PR.
- `scripts/bootstrap-github.sh` - Creates the queue labels and `main` branch ruleset.

## Run Tests

```bash
pnpm --dir examples/target-app test
./node_modules/.bin/tsc -p examples/target-app/tsconfig.json --noEmit
```

## Setup on a New Repo

```bash
./scripts/bootstrap-github.sh
```

## Run the Loop

Antigravity:
```text
/schedule every 5 minutes: Follow skills/factory-loop/SKILL.md to run one tick of the software factory.
```

Claude Code:
```text
/loop 5m Follow skills/factory-loop/SKILL.md to run one tick of the software factory.
```

Single tick:
```text
Follow skills/factory-loop/SKILL.md to run one tick.
```
