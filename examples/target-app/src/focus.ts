import type { Priority, Task } from "./tasks.ts";

const PRIORITY_WEIGHT: Record<Priority, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

export interface DailySummary {
  total: number;
  completed: number;
  pending: number;
  weightedScore: number;
  completionRate: number;
}

/**
 * Computes a daily productivity summary from a list of tasks.
 */
export function getDailySummary(tasks: Task[]): DailySummary {
  const total = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed);
  const completed = completedTasks.length;
  const pending = total - completed;

  const weightedScore = completedTasks.reduce(
    (sum, task) => sum + PRIORITY_WEIGHT[task.priority],
    0,
  );

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    pending,
    weightedScore,
    completionRate,
  };
}
