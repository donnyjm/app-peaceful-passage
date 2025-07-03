import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getCategoryDisplayName } from "@/lib/utils";
import { TrendingUp, CheckCircle, Clock, AlertTriangle, Target } from "lucide-react";

export default function ProgressPage() {
  const userId = 1;

  const { data: dashboardData } = useQuery({
    queryKey: [`/api/dashboard/${userId}`],
    refetchInterval: 30000,
  });

  const { data: allTasks } = useQuery({
    queryKey: [`/api/tasks/${userId}`],
    refetchInterval: 30000,
  });

  const categories = dashboardData?.tasksByCategory || {};
  const progress = dashboardData?.progress || { completed: 0, total: 0, percentage: 0 };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getTimeEstimate = (completedTasks: number, totalTasks: number) => {
    const remaining = totalTasks - completedTasks;
    if (remaining === 0) return "Complete!";
    if (remaining <= 5) return "1-2 weeks";
    if (remaining <= 10) return "3-4 weeks";
    if (remaining <= 20) return "2-3 months";
    return "3-6 months";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={dashboardData?.user} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-foreground mb-2">
                Progress Overview
              </h2>
              <p className="text-lg text-muted-foreground">
                Track your completion across all administrative categories and see how far you've come.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Overall Progress */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-foreground">Overall Progress</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-medium text-foreground">
                          {progress.completed} of {progress.total} tasks completed
                        </span>
                        <span className={`text-2xl font-bold ${getProgressColor(progress.percentage)}`}>
                          {progress.percentage}%
                        </span>
                      </div>
                      <Progress value={progress.percentage} className="h-4" />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Started</span>
                        <span>Estimated completion: {getTimeEstimate(progress.completed, progress.total)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Category Progress */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">Progress by Category</h3>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Object.entries(categories).map(([category, data]) => {
                      const categoryData = data as any;
                      const percentage = categoryData.total > 0 
                        ? Math.round((categoryData.completed / categoryData.total) * 100) 
                        : 0;
                      
                      return (
                        <div key={category} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <h4 className="font-medium text-foreground">
                                {getCategoryDisplayName(category)}
                              </h4>
                              {category === 'high_priority' && (
                                <Badge variant="destructive" className="text-xs">
                                  Priority
                                </Badge>
                              )}
                            </div>
                            <div className="text-right">
                              <span className="font-medium text-foreground">
                                {categoryData.completed}/{categoryData.total}
                              </span>
                              <span className={`ml-2 text-sm ${getProgressColor(percentage)}`}>
                                {percentage}%
                              </span>
                            </div>
                          </div>
                          <Progress value={percentage} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{categoryData.pending} remaining</span>
                            <span>
                              {percentage === 100 ? "Complete!" : 
                               percentage >= 75 ? "Almost there!" :
                               percentage >= 50 ? "Good progress" :
                               percentage >= 25 ? "Getting started" : "Just beginning"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                {/* Recent Achievements */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-500" />
                      <h3 className="text-xl font-semibold text-foreground">Recent Achievements</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {allTasks?.filter((task: any) => task.status === 'completed')
                        .slice(0, 5)
                        .map((task: any) => (
                          <div key={task.id} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm font-medium text-foreground">{task.title}</span>
                            <Badge variant="outline" className="text-xs">
                              {getCategoryDisplayName(task.category)}
                            </Badge>
                          </div>
                        )) || (
                        <p className="text-sm text-muted-foreground">
                          Complete your first task to see achievements here.
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Quick Stats */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Quick Stats</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Target className="h-5 w-5 text-blue-500" />
                      <div>
                        <div className="font-medium text-foreground">Total Tasks</div>
                        <div className="text-2xl font-bold text-blue-600">{progress.total}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium text-foreground">Completed</div>
                        <div className="text-2xl font-bold text-green-600">{progress.completed}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-yellow-500" />
                      <div>
                        <div className="font-medium text-foreground">In Progress</div>
                        <div className="text-2xl font-bold text-yellow-600">
                          {allTasks?.filter((task: any) => task.status === 'in_progress').length || 0}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      <div>
                        <div className="font-medium text-foreground">Urgent</div>
                        <div className="text-2xl font-bold text-red-600">
                          {allTasks?.filter((task: any) => task.priority === 'urgent' && task.status !== 'completed').length || 0}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Motivation */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">You're Doing Great</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {progress.percentage >= 75 && (
                        <p className="text-sm text-muted-foreground">
                          🎉 You're almost there! You've completed most of the administrative tasks. 
                          Keep going - you're doing an amazing job during this difficult time.
                        </p>
                      )}
                      {progress.percentage >= 50 && progress.percentage < 75 && (
                        <p className="text-sm text-muted-foreground">
                          💪 Great progress! You're over halfway through the process. 
                          Each completed task brings you closer to peace of mind.
                        </p>
                      )}
                      {progress.percentage >= 25 && progress.percentage < 50 && (
                        <p className="text-sm text-muted-foreground">
                          ⭐ You're making steady progress. Remember, there's no rush - 
                          take your time and celebrate each small victory.
                        </p>
                      )}
                      {progress.percentage < 25 && (
                        <p className="text-sm text-muted-foreground">
                          🌱 Every journey begins with a single step. You've started, and that's 
                          the hardest part. We're here to support you through this process.
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Support */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Need Support?</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our compassionate support team understands what you're going through 
                      and is here to help every step of the way.
                    </p>
                    <div className="space-y-2">
                      <button className="w-full text-left p-2 text-sm text-primary hover:bg-blue-50 rounded">
                        📞 Schedule a call
                      </button>
                      <button className="w-full text-left p-2 text-sm text-primary hover:bg-blue-50 rounded">
                        💬 Live chat support
                      </button>
                      <button className="w-full text-left p-2 text-sm text-primary hover:bg-blue-50 rounded">
                        📧 Email assistance
                      </button>
                    </div>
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