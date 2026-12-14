import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TaskStore } from "../src/tasks.ts";
import { getDailySummary } from "../src/focus.ts";

describe("TaskStore", () => {
  it("creates and lists tasks", () => {
    const store = new TaskStore();
    const t1 = store.create({ title: "Write architecture doc", priority: "high", tags: ["Docs"] });
    const t2 = store.create({ title: "Review PR", priority: "low" });

    assert.equal(t1.id, "task-1");
    assert.deepEqual(t1.tags, ["docs"]);
    assert.equal(store.list().length, 2);
    assert.equal(store.list({ priority: "low" }).length, 1);
    assert.equal(t2.completed, false);
  });

  it("rejects empty titles", () => {
    const store = new TaskStore();
    assert.throws(() => store.create({ title: "   " }), /Task title cannot be empty/);
  });

  it("completes tasks and computes daily summary", () => {
    const store = new TaskStore();
    const t1 = store.create({ title: "Ship feature", priority: "high" });
    store.create({ title: "Clean inbox", priority: "low" });

    store.complete(t1.id);

    const summary = getDailySummary(store.list());
    assert.equal(summary.total, 2);
    assert.equal(summary.completed, 1);
    assert.equal(summary.pending, 1);
    assert.equal(summary.weightedScore, 3);
    assert.equal(summary.completionRate, 50);
  });
});
