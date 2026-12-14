# Spec 03: TaskStore Stats Summary

- **Target**: `examples/target-app`
- **Allowed Paths**:
  - `examples/target-app/src/tasks.ts`
  - `examples/target-app/tests/tasks.test.ts`

## Objective
Add `TaskStore.stats()` returning `{ total: number; completed: number; pending: number }`.

## Acceptance Criteria
1. `pending` equals `total - completed`.
2. Unit tests cover empty, created, and completed states.
3. `tsc --noEmit` and `pnpm --dir examples/target-app test` pass.
