import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { getCategoryDisplayName, getCategoryIcon, getCategoryColor } from "@/lib/utils";
import { ChevronRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: number;
  title: string;
  description?: string;
  category: string;
  priority: string;
  status: string;
  dueDate?: string;
  completedAt?: string;
}

interface TaskCategoryData {
  total: number;
  completed: number;
  pending: number;
  tasks: Task[];
}

interface TaskCategoriesProps {
  tasksByCategory?: Record<string, TaskCategoryData>;
  userId: number;
}

export default function TaskCategories({ tasksByCategory, userId }: TaskCategoriesProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ taskId, completed }: { taskId: number; completed: boolean }) => {
      if (completed) {
        return apiRequest('POST', `/api/tasks/${taskId}/complete`);
      } else {
        return apiRequest('PUT', `/api/tasks/${taskId}`, { status: 'pending' });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
      toast({
        title: "Task updated",
        description: "Task status has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update task status.",
        variant: "destructive",
      });
    },
  });

  const handleTaskToggle = (taskId: number, completed: boolean) => {
    toggleTaskMutation.mutate({ taskId, completed });
  };

  if (!tasksByCategory) {
    return null;
  }

  // Sort categories to show high priority first
  const sortedCategories = Object.entries(tasksByCategory).sort(([categoryA], [categoryB]) => {
    if (categoryA === 'high_priority') return -1;
    if (categoryB === 'high_priority') return 1;
    return categoryA.localeCompare(categoryB);
  });

  return (
    <div className="space-y-6">
      {sortedCategories.map(([category, data]) => (
        <Card key={category} className="compassionate-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  category === 'high_priority' && "bg-red-100",
                  category === 'financial' && "bg-blue-100",
                  category === 'government' && "bg-purple-100",
                  category === 'utilities' && "bg-yellow-100",
                  category === 'subscriptions' && "bg-green-100",
                  category === 'personal' && "bg-gray-100"
                )}>
                  <i className={cn(
                    getCategoryIcon(category),
                    category === 'high_priority' && "text-red-600",
                    category === 'financial' && "text-blue-600",
                    category === 'government' && "text-purple-600",
                    category === 'utilities' && "text-yellow-600",
                    category === 'subscriptions' && "text-green-600",
                    category === 'personal' && "text-gray-600"
                  )}></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">
                    {getCategoryDisplayName(category)}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {category === 'high_priority' && "Time-sensitive tasks"}
                    {category === 'financial' && "Banks, investments, credit cards"}
                    {category === 'government' && "Government services and agencies"}
                    {category === 'utilities' && "Utilities and services"}
                    {category === 'subscriptions' && "Subscriptions and memberships"}
                    {category === 'personal' && "Personal and family matters"}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className={cn(
                  "text-sm font-medium",
                  category === 'high_priority' && "text-red-600",
                  category !== 'high_priority' && "text-primary"
                )}>
                  {data.pending} pending
                </div>
                <div className="text-xs text-muted-foreground">
                  of {data.total} total
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.tasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-lg border transition-colors",
                  task.status === 'completed' && "task-completed",
                  category === 'high_priority' && task.status !== 'completed' && "task-priority-urgent",
                  category === 'financial' && task.status !== 'completed' && "task-priority-high",
                  category !== 'high_priority' && category !== 'financial' && "hover:bg-muted",
                  "cursor-pointer"
                )}
              >
                <Checkbox
                  checked={task.status === 'completed'}
                  onCheckedChange={(checked) => 
                    handleTaskToggle(task.id, checked as boolean)
                  }
                  className="w-4 h-4"
                />
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    "font-medium",
                    task.status === 'completed' 
                      ? "text-muted-foreground line-through" 
                      : "text-foreground"
                  )}>
                    {task.title}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {task.status === 'completed' && task.completedAt ? (
                      <span className="text-success">Status: Completed</span>
                    ) : task.dueDate ? (
                      <span>Due: {task.dueDate}</span>
                    ) : (
                      <span>Status: {task.status}</span>
                    )}
                  </div>
                </div>
                {task.status === 'completed' ? (
                  <Check className="h-4 w-4 text-success" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            ))}
            {data.tasks.length > 3 && (
              <Button variant="ghost" size="sm" className="w-full">
                View all {data.tasks.length} tasks
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
