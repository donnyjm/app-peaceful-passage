import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import ProgressOverview from "@/components/dashboard/progress-overview";
import TaskCategories from "@/components/dashboard/task-categories";
import AIGuidance from "@/components/dashboard/ai-guidance";
import DocumentUpload from "@/components/dashboard/document-upload";
import RecentActivity from "@/components/dashboard/recent-activity";
import QuickActions from "@/components/dashboard/quick-actions";
import AIAssistant from "@/components/dashboard/ai-assistant";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  // For demo purposes, using userId 1
  const userId = 1;
  
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: [`/api/dashboard/${userId}`],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto space-y-8">
              <div className="space-y-4">
                <Skeleton className="h-8 w-96" />
                <Skeleton className="h-6 w-[600px]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Skeleton className="h-96" />
                <Skeleton className="h-96" />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Unable to load dashboard</h2>
          <p className="text-muted-foreground">Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={dashboardData?.user} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-foreground mb-2">
                Welcome back, {dashboardData?.user?.firstName}
              </h2>
              <p className="text-lg text-muted-foreground">
                We're here to help you through this difficult time. Let's continue working through the administrative tasks together.
              </p>
            </div>

            {/* Progress Overview */}
            <ProgressOverview 
              progress={dashboardData?.progress}
              urgent={dashboardData?.urgent}
              documents={dashboardData?.documents}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Task Categories */}
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-foreground">Task Categories</h3>
                <TaskCategories 
                  tasksByCategory={dashboardData?.tasksByCategory}
                  userId={userId}
                />
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                <AIAssistant userId={userId} />
                <AIGuidance 
                  guidance={dashboardData?.guidance}
                  userId={userId}
                />
                <DocumentUpload userId={userId} />
                <RecentActivity activities={dashboardData?.activities} />
              </div>
            </div>

            {/* Quick Actions */}
            <QuickActions userId={userId} />
          </div>
        </main>
      </div>
    </div>
  );
}
