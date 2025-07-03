import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { getCategoryDisplayName, getPriorityColor, getStatusColor } from "@/lib/utils";
import { CheckSquare, Clock, AlertTriangle } from "lucide-react";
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

export default function Tasks() {
  const userId = 1;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: dashboardData } = useQuery({
    queryKey: [`/api/dashboard/${userId}`],
    refetchInterval: 30000,
  });

  const { data: allTasks } = useQuery<Task[]>({
    queryKey: [`/api/tasks/${userId}`],
    refetchInterval: 30000,
  });

  const toggleTaskMutation = useMutation({
    mutationFn: async ({ taskId, completed }: { taskId: number; completed: boolean }) => {
      if (completed) {
        return apiRequest('POST', `/api/tasks/${taskId}/complete`);
      } else {
        return apiRequest('PUT', `/api/tasks/${taskId}`, { status: 'pending' });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/tasks/${userId}`] });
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

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <Clock className="h-4 w-4 text-orange-500" />;
      default:
        return <CheckSquare className="h-4 w-4 text-blue-500" />;
    }
  };

  const sortedTasks = allTasks?.sort((a, b) => {
    // Sort by priority: urgent > high > medium > low
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    if (a.priority !== b.priority) {
      return priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder];
    }
    // Then by status: pending > in_progress > completed
    const statusOrder = { pending: 0, in_progress: 1, completed: 2 };
    return statusOrder[a.status as keyof typeof statusOrder] - statusOrder[b.status as keyof typeof statusOrder];
  }) || [];

  return (
    <div className="min-h-screen bg-background">
      <Header user={dashboardData?.user} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-foreground mb-2">
                Task Management
              </h2>
              <p className="text-lg text-muted-foreground">
                Complete administrative tasks at your own pace. Each task is designed to help you through this process.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">All Tasks</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {sortedTasks.map((task) => (
                      <div
                        key={task.id}
                        className={cn(
                          "flex items-start space-x-4 p-4 rounded-lg border transition-colors",
                          task.status === 'completed' && "opacity-60 bg-green-50",
                          task.status === 'pending' && task.priority === 'urgent' && "bg-red-50 border-red-200",
                          task.status === 'pending' && task.priority === 'high' && "bg-orange-50 border-orange-200",
                          task.status === 'pending' && task.priority === 'medium' && "bg-blue-50 border-blue-200",
                          task.status === 'pending' && task.priority === 'low' && "bg-gray-50 border-gray-200"
                        )}
                      >
                        <Checkbox
                          checked={task.status === 'completed'}
                          onCheckedChange={(checked) => 
                            handleTaskToggle(task.id, checked as boolean)
                          }
                          className="w-5 h-5 mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            {getPriorityIcon(task.priority)}
                            <h4 className={cn(
                              "font-medium",
                              task.status === 'completed' 
                                ? "text-muted-foreground line-through" 
                                : "text-foreground"
                            )}>
                              {task.title}
                            </h4>
                            <Badge variant="outline" className="text-xs">
                              {getCategoryDisplayName(task.category)}
                            </Badge>
                          </div>
                          {task.description && (
                            <p className="text-sm text-muted-foreground mb-2">
                              {task.description}
                            </p>
                          )}
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span className={cn(
                              "px-2 py-1 rounded",
                              task.priority === 'urgent' && "bg-red-100 text-red-700",
                              task.priority === 'high' && "bg-orange-100 text-orange-700",
                              task.priority === 'medium' && "bg-blue-100 text-blue-700",
                              task.priority === 'low' && "bg-gray-100 text-gray-700"
                            )}>
                              {task.priority.toUpperCase()}
                            </span>
                            {task.dueDate && (
                              <span>Due: {task.dueDate}</span>
                            )}
                            <span className={cn(
                              "px-2 py-1 rounded",
                              task.status === 'completed' && "bg-green-100 text-green-700",
                              task.status === 'in_progress' && "bg-blue-100 text-blue-700",
                              task.status === 'pending' && "bg-gray-100 text-gray-700"
                            )}>
                              {task.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Quick Stats</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Tasks:</span>
                      <span className="font-medium">{allTasks?.length || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Completed:</span>
                      <span className="font-medium text-green-600">
                        {allTasks?.filter(t => t.status === 'completed').length || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Pending:</span>
                      <span className="font-medium text-blue-600">
                        {allTasks?.filter(t => t.status === 'pending').length || 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Urgent:</span>
                      <span className="font-medium text-red-600">
                        {allTasks?.filter(t => t.priority === 'urgent' && t.status !== 'completed').length || 0}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Need Help?</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our support team is here to help guide you through each task during this difficult time.
                    </p>
                    <Button variant="outline" className="w-full">
                      Contact Support
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}