import { z } from "zod";

export const taskSchema = z.object({
  id: z.string(),
  text: z.string().min(1, "Task cannot be empty"),
  completed: z.boolean(),
  createdAt: z.date(),
  priority: z.enum(["low", "medium", "high"]).optional(),
});

export const insertTaskSchema = taskSchema.omit({ id: true, createdAt: true });

export type Task = z.infer<typeof taskSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;

export type TaskFilter = "all" | "active" | "completed";
