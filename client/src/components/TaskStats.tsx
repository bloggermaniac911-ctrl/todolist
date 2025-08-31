interface TaskStatsProps {
  total: number;
  completed: number;
  pending: number;
  progressPercentage: number;
}

export function TaskStats({ total, completed, pending, progressPercentage }: TaskStatsProps) {
  return (
    <div className="bg-muted rounded-lg p-4" data-testid="task-stats">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-foreground" data-testid="text-total-tasks">
              {total}
            </div>
            <div className="text-sm text-muted-foreground font-mono">Total Tasks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-chart-2" data-testid="text-completed-tasks">
              {completed}
            </div>
            <div className="text-sm text-muted-foreground font-mono">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-serif font-semibold text-chart-3" data-testid="text-pending-tasks">
              {pending}
            </div>
            <div className="text-sm text-muted-foreground font-mono">Pending</div>
          </div>
        </div>
        
        <div className="flex-1 max-w-xs">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-mono text-muted-foreground">Progress</span>
            <div className="flex-1 bg-border rounded-full h-2">
              <div 
                className="bg-chart-2 h-2 rounded-full transition-all duration-300 ease-in-out" 
                style={{ width: `${progressPercentage}%` }}
                data-testid="progress-bar"
              ></div>
            </div>
            <span className="text-sm font-mono text-muted-foreground" data-testid="text-progress-percentage">
              {progressPercentage}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
