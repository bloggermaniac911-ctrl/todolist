import { useState, useMemo, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { Task, InsertTask, TaskFilter } from "@/types/task";
import { nanoid } from "nanoid";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("todolist-tasks", []);
  const [filter, setFilter] = useState<TaskFilter>("all");

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter(task => !task.completed);
      case "completed":
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, progressPercentage };
  }, [tasks]);

  const addTask = useCallback((insertTask: InsertTask) => {
    const newTask: Task = {
      id: nanoid(),
      text: insertTask.text.trim(),
      completed: false,
      createdAt: new Date(),
      priority: insertTask.priority,
    };
    setTasks(prev => [newTask, ...prev]);
  }, [setTasks]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, [setTasks]);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(task => !task.completed));
  }, [setTasks]);

  const markAllComplete = useCallback(() => {
    setTasks(prev => prev.map(task => ({ ...task, completed: true })));
  }, [setTasks]);

  const exportTasks = useCallback(() => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tasks.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [tasks]);

  const importTasks = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target?.result as string);
        if (Array.isArray(importedTasks)) {
          setTasks(importedTasks.map(task => ({
            ...task,
            createdAt: new Date(task.createdAt),
          })));
        }
      } catch (error) {
        console.error('Error importing tasks:', error);
      }
    };
    reader.readAsText(file);
  }, [setTasks]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    stats,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    clearCompleted,
    markAllComplete,
    exportTasks,
    importTasks,
  };
}
