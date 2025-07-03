import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Bot, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AiGuidance {
  id: number;
  type: string;
  title: string;
  content: string;
  priority: string;
  isRead: boolean;
  createdAt: string;
}

interface AIGuidanceProps {
  guidance?: AiGuidance[];
  userId: number;
}

export default function AIGuidance({ guidance, userId }: AIGuidanceProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const generateGuidanceMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', '/api/ai/generate-guidance', { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
      toast({
        title: "New guidance generated",
        description: "AI has generated new personalized guidance for you.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate AI guidance.",
        variant: "destructive",
      });
    },
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (guidanceId: number) => {
      return apiRequest('PUT', `/api/guidance/${guidanceId}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
    },
  });

  const handleGuidanceAction = (guidanceId: number) => {
    markAsReadMutation.mutate(guidanceId);
  };

  const handleGenerateGuidance = () => {
    generateGuidanceMutation.mutate();
  };

  return (
    <Card className="compassionate-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Guidance</h3>
            <p className="text-sm text-muted-foreground">Personalized next steps</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {guidance && guidance.length > 0 ? (
          guidance.slice(0, 2).map((guide) => (
            <div
              key={guide.id}
              className={cn(
                "p-4 rounded-lg",
                guide.type === 'next_action' && "bg-blue-50",
                guide.type === 'document_reminder' && "bg-green-50",
                guide.type === 'deadline_alert' && "bg-red-50"
              )}
            >
              <h4 className="font-medium text-foreground mb-2">{guide.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">{guide.content}</p>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "text-sm font-medium",
                  guide.type === 'next_action' && "text-primary hover:text-primary/80",
                  guide.type === 'document_reminder' && "text-success hover:text-success/80",
                  guide.type === 'deadline_alert' && "text-destructive hover:text-destructive/80"
                )}
                onClick={() => handleGuidanceAction(guide.id)}
              >
                View detailed steps
                <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-3">
              No AI guidance available yet.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleGenerateGuidance}
              disabled={generateGuidanceMutation.isPending}
            >
              {generateGuidanceMutation.isPending ? "Generating..." : "Generate Guidance"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
