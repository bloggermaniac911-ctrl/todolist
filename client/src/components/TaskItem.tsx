import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check, Edit2, Trash2 } from "lucide-react";
import { Task } from "@/types/task";
import { formatDistanceToNow } from "date-fns";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = editText.trim();
    if (trimmedText && trimmedText !== task.text) {
      onUpdate(task.id, { text: trimmedText });
    }
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleEditCancel();
    }
  };

  const timeAgo = formatDistanceToNow(new Date(task.createdAt), { addSuffix: true });
  
  const priorityColors = {
    high: "border-l-chart-3",
    medium: "border-l-chart-1", 
    low: "border-l-chart-4",
  };

  return (
    <Card 
      className={`p-4 shadow-sm transition-all duration-200 hover:shadow-md ${
        task.priority ? priorityColors[task.priority] + " border-l-4" : ""
      }`}
      data-testid={`task-item-${task.id}`}
    >
      <div className="flex items-start space-x-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggle(task.id)}
          className={`w-5 h-5 rounded border-2 mt-0.5 p-0 transition-colors ${
            task.completed
              ? "border-chart-2 bg-chart-2 hover:bg-chart-2/80"
              : "border-input bg-background hover:border-primary"
          }`}
          data-testid={`button-toggle-${task.id}`}
        >
          {task.completed && <Check className="h-3 w-3 text-white" />}
        </Button>
        
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <form onSubmit={handleEditSubmit} className="space-y-2">
              <Input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleEditSubmit}
                autoFocus
                className="text-sm"
                data-testid={`input-edit-${task.id}`}
              />
            </form>
          ) : (
            <>
              <div className="flex items-center space-x-2 mb-1">
                <div
                  className={`text-sm font-medium ${
                    task.completed
                      ? "text-muted-foreground line-through"
                      : "text-card-foreground"
                  }`}
                  data-testid={`text-task-${task.id}`}
                >
                  {task.text}
                </div>
                {task.priority && (
                  <Badge variant="outline" className="text-xs">
                    {task.priority === "high" && "High Priority"}
                    {task.priority === "medium" && "Medium Priority"}
                    {task.priority === "low" && "Low Priority"}
                  </Badge>
                )}
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                {task.completed ? "Completed" : "Pending"} • Created {timeAgo}
              </div>
            </>
          )}
        </div>
        
        {!isEditing && (
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 p-0 hover:bg-accent hover:text-accent-foreground"
              data-testid={`button-edit-${task.id}`}
            >
              <Edit2 className="h-3 w-3 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground"
              data-testid={`button-delete-${task.id}`}
            >
              <Trash2 className="h-3 w-3 text-muted-foreground hover:text-destructive-foreground" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
