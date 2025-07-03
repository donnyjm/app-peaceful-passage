import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Brain, Wand2, CheckCircle, Clock } from "lucide-react";

interface AIAssistantProps {
  userId: number;
}

export default function AIAssistant({ userId }: AIAssistantProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isWorking, setIsWorking] = useState(false);

  const smartRecommendationsMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', `/api/ai/smart-recommendations/${userId}`);
    },
    onSuccess: (data) => {
      toast({
        title: "Smart Recommendations Ready",
        description: `I found ${data.recommendations.length} helpful suggestions for you.`,
      });
    },
    onError: () => {
      toast({
        title: "Recommendations Failed",
        description: "Unable to generate recommendations right now.",
        variant: "destructive",
      });
    }
  });

  const autoGenerateTasksMutation = useMutation({
    mutationFn: async () => {
      setIsWorking(true);
      return apiRequest('POST', `/api/ai/auto-generate-tasks/${userId}`);
    },
    onSuccess: (data) => {
      setIsWorking(false);
      queryClient.invalidateQueries({ queryKey: [`/api/tasks/${userId}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
      toast({
        title: "Tasks Created Automatically!",
        description: `I created ${data.count} personalized tasks based on your situation.`,
      });
    },
    onError: () => {
      setIsWorking(false);
      toast({
        title: "Task Generation Failed",
        description: "Unable to create tasks automatically right now.",
        variant: "destructive",
      });
    }
  });

  const analyzeProgressMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', '/api/ai/analyze-progress', { userId });
    },
    onSuccess: (data) => {
      toast({
        title: "Progress Analysis Complete",
        description: `Estimated time to complete: ${data.estimatedTimeToComplete}`,
      });
    },
    onError: () => {
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze your progress right now.",
        variant: "destructive",
      });
    }
  });

  const generateGuidanceMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', '/api/ai/generate-guidance', { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
      toast({
        title: "New Guidance Available",
        description: "I've created personalized guidance based on your progress.",
      });
    },
    onError: () => {
      toast({
        title: "Guidance Generation Failed",
        description: "Unable to generate guidance right now.",
        variant: "destructive",
      });
    }
  });

  return (
    <Card className="compassionate-shadow border-blue-200">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
              <span>AI Assistant</span>
              <Badge variant="secondary" className="text-xs">
                Intelligent
              </Badge>
            </h3>
            <p className="text-sm text-muted-foreground">
              {isWorking ? "Working on your tasks..." : "Ready to help you automatically"}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isWorking && (
          <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
            <Clock className="h-4 w-4 text-blue-600 animate-spin" />
            <span className="text-sm text-blue-700">
              I'm analyzing your situation and creating personalized tasks...
            </span>
          </div>
        )}

        <div className="space-y-3">
          <Button
            onClick={() => autoGenerateTasksMutation.mutate()}
            disabled={autoGenerateTasksMutation.isPending || isWorking}
            className="w-full justify-start"
            variant="outline"
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Create Tasks Automatically
          </Button>

          <Button
            onClick={() => smartRecommendationsMutation.mutate()}
            disabled={smartRecommendationsMutation.isPending}
            className="w-full justify-start"
            variant="outline"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Get Smart Recommendations
          </Button>

          <Button
            onClick={() => analyzeProgressMutation.mutate()}
            disabled={analyzeProgressMutation.isPending}
            className="w-full justify-start"
            variant="outline"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Analyze My Progress
          </Button>

          <Button
            onClick={() => generateGuidanceMutation.mutate()}
            disabled={generateGuidanceMutation.isPending}
            className="w-full justify-start"
            variant="outline"
          >
            <Brain className="h-4 w-4 mr-2" />
            Generate Personal Guidance
          </Button>
        </div>

        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-700">
            💡 <strong>Tip:</strong> I can automatically analyze your documents, create tasks, 
            and provide guidance tailored to your specific situation. Let me handle the complexity 
            while you focus on what matters most.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}