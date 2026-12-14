# Spec 01: Case-Insensitive Tag Filtering

- **Target**: `examples/target-app`
- **Allowed Paths**:
  - `examples/target-app/src/tasks.ts`
  - `examples/target-app/tests/tasks.test.ts`

## Objective
Extend `TaskStore.list()` to accept an optional `tag?: string` filter that matches task tags case-insensitively.

## Acceptance Criteria
1. `TaskStore.list({ tag: "DOCS" })` matches a task created with `tags: ["Docs"]`.
2. Existing `completed` and `priority` filters compose with `tag`.
3. `tsc --noEmit` and `pnpm --dir examples/target-app test` pass.
