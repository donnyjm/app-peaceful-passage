import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatTimeAgo } from "@/lib/utils";
import { Check, FileText, Clock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityItem {
  id: number;
  type: string;
  description: string;
  createdAt: string;
  relatedTaskId?: number;
  relatedDocumentId?: number;
}

interface RecentActivityProps {
  activities?: ActivityItem[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task_completed':
        return <Check className="h-4 w-4 text-success" />;
      case 'document_uploaded':
        return <FileText className="h-4 w-4 text-primary" />;
      case 'task_started':
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getActivityIconBg = (type: string) => {
    switch (type) {
      case 'task_completed':
        return 'bg-green-100';
      case 'document_uploaded':
        return 'bg-blue-100';
      case 'task_started':
        return 'bg-yellow-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <Card className="compassionate-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            View all
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities && activities.length > 0 ? (
          activities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={cn(
                "activity-icon",
                getActivityIconBg(activity.type)
              )}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatTimeAgo(new Date(activity.createdAt))}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">
              No recent activity to display.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
