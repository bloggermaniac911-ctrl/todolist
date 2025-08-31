import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { InsertTask } from "@/types/task";

interface TaskFormProps {
  onAddTask: (task: InsertTask) => void;
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = text.trim();
    
    if (!trimmedText) return;

    onAddTask({
      text: trimmedText,
      completed: false,
    });
    
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit(e);
    }
  };

  return (
    <Card data-testid="task-form">
      <CardHeader>
        <CardTitle className="text-lg font-serif font-medium text-card-foreground">
          Add New Task
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="What needs to be done?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="h-12 transition-colors"
              data-testid="input-new-task"
            />
          </div>
          <Button
            type="submit"
            className="h-12 px-6 py-2 font-mono"
            data-testid="button-add-task"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
