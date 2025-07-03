import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, AlertTriangle, Folder } from "lucide-react";

interface ProgressOverviewProps {
  progress?: {
    completed: number;
    total: number;
    percentage: number;
  };
  urgent?: {
    count: number;
  };
  documents?: {
    count: number;
  };
}

export default function ProgressOverview({ progress, urgent, documents }: ProgressOverviewProps) {
  if (!progress || !urgent || !documents) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card className="compassionate-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Overall Progress</h3>
            <PieChart className="h-6 w-6 text-primary" />
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Completed</span>
              <span>{progress.percentage}%</span>
            </div>
            <Progress value={progress.percentage} className="h-3" />
          </div>
          <p className="text-sm text-muted-foreground">
            {progress.completed} of {progress.total} tasks completed
          </p>
        </CardContent>
      </Card>

      <Card className="compassionate-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Urgent Tasks</h3>
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <div className="text-3xl font-bold text-destructive mb-2">
            {urgent.count}
          </div>
          <p className="text-sm text-muted-foreground">
            Tasks requiring immediate attention
          </p>
        </CardContent>
      </Card>

      <Card className="compassionate-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Documents</h3>
            <Folder className="h-6 w-6 text-primary" />
          </div>
          <div className="text-3xl font-bold text-primary mb-2">
            {documents.count}
          </div>
          <p className="text-sm text-muted-foreground">
            Documents uploaded and processed
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
