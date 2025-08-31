import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon, CheckSquare, Download, Upload, Keyboard, SquareCheck, CheckCircle } from "lucide-react";
import { TaskForm } from "./TaskForm";
import { TaskStats } from "./TaskStats";
import { TaskFilters } from "./TaskFilters";
import { TaskItem } from "./TaskItem";
import { ConfirmDialog } from "./ConfirmDialog";
import { useTheme } from "./ThemeProvider";
import { useTasks } from "@/hooks/useTasks";

export function TodoApp() {
  const { theme, toggleTheme } = useTheme();
  const {
    tasks,
    allTasks,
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
  } = useTasks();

  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    action: () => void;
  }>({
    open: false,
    title: "",
    description: "",
    action: () => {},
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDeleteTask = (id: string) => {
    setConfirmDialog({
      open: true,
      title: "Delete Task",
      description: "Are you sure you want to delete this task? This action cannot be undone.",
      action: () => deleteTask(id),
    });
  };

  const handleClearCompleted = () => {
    const completedCount = allTasks.filter(task => task.completed).length;
    if (completedCount === 0) return;

    setConfirmDialog({
      open: true,
      title: "Clear Completed Tasks",
      description: `Are you sure you want to delete ${completedCount} completed task${completedCount > 1 ? 's' : ''}? This action cannot be undone.`,
      action: clearCompleted,
    });
  };

  const handleMarkAllComplete = () => {
    const pendingCount = allTasks.filter(task => !task.completed).length;
    if (pendingCount === 0) return;

    setConfirmDialog({
      open: true,
      title: "Mark All Complete",
      description: `Are you sure you want to mark ${pendingCount} task${pendingCount > 1 ? 's' : ''} as complete?`,
      action: markAllComplete,
    });
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      importTasks(file);
    }
    e.target.value = "";
  };

  const hasCompletedTasks = allTasks.some(task => task.completed);
  const hasPendingTasks = allTasks.some(task => !task.completed);

  return (
    <div className="min-h-screen bg-background" data-testid="todo-app">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <CheckSquare className="text-primary-foreground h-4 w-4" />
                </div>
                <h1 className="text-xl font-serif font-semibold text-foreground">
                  TodoList
                </h1>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="h-10 w-10 p-0"
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-8">
        <div className="space-y-8">
          <TaskForm onAddTask={addTask} />
          
          <TaskStats
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
            progressPercentage={stats.progressPercentage}
          />
          
          <TaskFilters
            currentFilter={filter}
            onFilterChange={setFilter}
            onClearCompleted={handleClearCompleted}
            hasCompletedTasks={hasCompletedTasks}
          />
          
          <div className="space-y-3" data-testid="task-list">
            {tasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  <CheckSquare className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-serif font-medium text-foreground mb-2">
                  No tasks found
                </h3>
                <p className="text-muted-foreground font-mono text-sm">
                  {filter === "all" 
                    ? "Add your first task to get started!"
                    : `No ${filter} tasks found.`
                  }
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onUpdate={updateTask}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </div>
          
          {stats.total > 0 && (
            <div className="pt-6 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="outline"
                    onClick={handleMarkAllComplete}
                    disabled={!hasPendingTasks}
                    className="h-9 px-4 py-2 font-mono"
                    data-testid="button-mark-all-complete"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Complete All
                  </Button>
                </div>
                
                <div className="text-sm text-muted-foreground font-mono">
                  Press <kbd className="px-1.5 py-0.5 text-xs bg-muted border border-border rounded">Ctrl+Enter</kbd> to add task
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-sm text-muted-foreground font-mono">
              Built with React & Tailwind CSS
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={exportTasks}
                className="text-sm font-mono h-auto p-2"
                data-testid="button-export-tasks"
              >
                <Download className="mr-1 h-3 w-3" />
                Export
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleImport}
                className="text-sm font-mono h-auto p-2"
                data-testid="button-import-tasks"
              >
                <Upload className="mr-1 h-3 w-3" />
                Import
              </Button>
            </div>
          </div>
        </div>
      </footer>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".json"
        className="hidden"
        data-testid="input-file-import"
      />

      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog(prev => ({ ...prev, open }))}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={confirmDialog.action}
        confirmText="Delete"
        variant="destructive"
      />
    </div>
  );
}
