# Spec 02: Per-Priority Completion Rate

- **Target**: `examples/target-app`
- **Allowed Paths**:
  - `examples/target-app/src/focus.ts`
  - `examples/target-app/tests/tasks.test.ts`

## Objective
Add `calculateCompletionRateByPriority(tasks: Task[]): Record<Priority, number>` to `src/focus.ts`.

## Acceptance Criteria
1. Returns rounded completion percentages (`0`–`100`) for `low`, `medium`, and `high`.
2. Empty priority groups return `0` (no `NaN` from division by zero).
3. `tsc --noEmit` and `pnpm --dir examples/target-app test` pass.
