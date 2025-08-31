import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { TaskFilter } from "@/types/task";

interface TaskFiltersProps {
  currentFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  onClearCompleted: () => void;
  hasCompletedTasks: boolean;
}

export function TaskFilters({ 
  currentFilter, 
  onFilterChange, 
  onClearCompleted,
  hasCompletedTasks 
}: TaskFiltersProps) {
  const filters: { key: TaskFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="flex flex-wrap gap-2" data-testid="task-filters">
      <div className="flex gap-2">
        {filters.map(({ key, label }) => (
          <Button
            key={key}
            variant={currentFilter === key ? "default" : "outline"}
            onClick={() => onFilterChange(key)}
            className="h-9 px-4 py-2 font-mono"
            data-testid={`button-filter-${key}`}
          >
            {label}
          </Button>
        ))}
      </div>
      
      <div className="ml-auto">
        <Button
          variant="outline"
          onClick={onClearCompleted}
          disabled={!hasCompletedTasks}
          className="h-9 px-4 py-2 font-mono border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
          data-testid="button-clear-completed"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Completed
        </Button>
      </div>
    </div>
  );
}
