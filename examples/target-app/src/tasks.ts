export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
  tags: string[];
  createdAt: string;
  completedAt?: string;
}

export interface CreateTaskInput {
  title: string;
  priority?: Priority;
  tags?: string[];
}

export class TaskStore {
  private tasks: Task[] = [];
  private nextId = 1;

  create(input: CreateTaskInput): Task {
    const title = input.title.trim();
    if (!title) {
      throw new Error("Task title cannot be empty");
    }

    const task: Task = {
      id: `task-${this.nextId++}`,
      title,
      priority: input.priority ?? "medium",
      completed: false,
      tags: (input.tags ?? []).map((t) => t.trim().toLowerCase()).filter(Boolean),
      createdAt: new Date().toISOString(),
    };

    this.tasks.push(task);
    return task;
  }

  complete(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new Error(`Task not found: ${id}`);
    }
    task.completed = true;
    task.completedAt = new Date().toISOString();
    return task;
  }

  list(filter?: { completed?: boolean; priority?: Priority }): Task[] {
    return this.tasks.filter((task) => {
      if (filter?.completed !== undefined && task.completed !== filter.completed) {
        return false;
      }
      if (filter?.priority !== undefined && task.priority !== filter.priority) {
        return false;
      }
      return true;
    });
  }

  remove(id: string): boolean {
    const idx = this.tasks.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    this.tasks.splice(idx, 1);
    return true;
  }
}
