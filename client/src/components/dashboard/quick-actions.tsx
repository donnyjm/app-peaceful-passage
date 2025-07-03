import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Headphones, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuickActionsProps {
  userId: number;
}

export default function QuickActions({ userId }: QuickActionsProps) {
  const { toast } = useToast();

  const handleAddCustomTask = () => {
    toast({
      title: "Feature coming soon",
      description: "Custom task creation will be available soon.",
    });
  };

  const handleGetHelp = () => {
    toast({
      title: "Help & Support",
      description: "Our support team is here to help you through this difficult time.",
    });
  };

  const handleExportProgress = () => {
    toast({
      title: "Export initiated",
      description: "Your progress report is being generated and will be available shortly.",
    });
  };

  return (
    <Card className="mt-8 compassionate-shadow">
      <CardHeader>
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="flex items-center space-x-3 p-4 h-auto justify-start gentle-transition card-hover"
            onClick={handleAddCustomTask}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Add Custom Task</div>
              <div className="text-sm text-muted-foreground">Create a personalized task</div>
            </div>
          </Button>
          
          <Button
            variant="outline"
            className="flex items-center space-x-3 p-4 h-auto justify-start gentle-transition card-hover"
            onClick={handleGetHelp}
          >
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Headphones className="h-5 w-5 text-success" />
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Get Help</div>
              <div className="text-sm text-muted-foreground">Contact our support team</div>
            </div>
          </Button>
          
          <Button
            variant="outline"
            className="flex items-center space-x-3 p-4 h-auto justify-start gentle-transition card-hover"
            onClick={handleExportProgress}
          >
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Download className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-foreground">Export Progress</div>
              <div className="text-sm text-muted-foreground">Download your task summary</div>
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
