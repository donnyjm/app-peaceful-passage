import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Heart, Moon, Calendar, Users, Coffee, Book, Phone, Home } from "lucide-react";

interface AftermathNeed {
  id: number;
  category: 'emotional' | 'practical' | 'social' | 'spiritual';
  title: string;
  timeframe: 'immediate' | 'this_week' | 'first_month';
  priority: 'critical' | 'important' | 'helpful';
  status: 'needed' | 'arranged' | 'ongoing';
  description: string;
  resources?: string[];
  assignedTo?: string;
}

interface AftermathSupportProps {
  userId: number;
}

export default function AftermathSupport({ userId }: AftermathSupportProps) {
  const { toast } = useToast();
  const [selectedTimeframe, setSelectedTimeframe] = useState<string | null>(null);

  const aftermathNeeds: AftermathNeed[] = [
    {
      id: 1,
      category: 'emotional',
      title: 'Grief Counseling',
      timeframe: 'immediate',
      priority: 'critical',
      status: 'needed',
      description: 'Professional grief support for family members',
      resources: ['Local hospice grief groups', 'Licensed therapists', 'Online grief support']
    },
    {
      id: 2,
      category: 'practical',
      title: 'Household Management',
      timeframe: 'this_week',
      priority: 'important',
      status: 'arranged',
      description: 'Help with daily tasks like cleaning, laundry, groceries',
      assignedTo: 'Jennifer & Tom (neighbors)'
    },
    {
      id: 3,
      category: 'social',
      title: 'Visitor Coordination',
      timeframe: 'this_week',
      priority: 'important',
      status: 'needed',
      description: 'Managing well-wishers and coordinating visits',
      resources: ['Designate family gatekeeper', 'Visitor schedule', 'Quiet hours']
    },
    {
      id: 4,
      category: 'emotional',
      title: 'Children\'s Support',
      timeframe: 'immediate',
      priority: 'critical',
      status: 'ongoing',
      description: 'Age-appropriate grief support for children',
      resources: ['School counselors', 'Child psychologists', 'Grief books for kids'],
      assignedTo: 'School counselor contact made'
    },
    {
      id: 5,
      category: 'practical',
      title: 'Sleep & Rest Space',
      timeframe: 'immediate',
      priority: 'important',
      status: 'arranged',
      description: 'Quiet space for family to rest and process',
      assignedTo: 'Bedroom prepared for family'
    },
    {
      id: 6,
      category: 'spiritual',
      title: 'Spiritual Support',
      timeframe: 'this_week',
      priority: 'helpful',
      status: 'needed',
      description: 'Chaplain, pastor, or spiritual advisor visits',
      resources: ['Faith community leaders', 'Hospital chaplains', 'Interfaith resources']
    },
    {
      id: 7,
      category: 'practical',
      title: 'Work/School Notifications',
      timeframe: 'immediate',
      priority: 'important',
      status: 'needed',
      description: 'Notify employers and schools about bereavement leave',
      resources: ['HR departments', 'School administrators', 'Bereavement policies']
    },
    {
      id: 8,
      category: 'social',
      title: 'Memorial Planning',
      timeframe: 'first_month',
      priority: 'helpful',
      status: 'needed',
      description: 'Planning ongoing memorial activities or traditions',
      resources: ['Memory books', 'Annual remembrance events', 'Memorial gardens']
    },
    {
      id: 9,
      category: 'emotional',
      title: 'Support Group Connection',
      timeframe: 'first_month',
      priority: 'important',
      status: 'needed',
      description: 'Connect with others who have experienced similar loss',
      resources: ['Local grief support groups', 'Online communities', 'Widow/widower groups']
    }
  ];

  const updateNeedMutation = useMutation({
    mutationFn: async ({ needId, status }: { needId: number; status: string }) => {
      return apiRequest('POST', `/api/aftermath/update-need/${needId}`, { userId, status });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Aftermath support need has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Unable to update status.",
        variant: "destructive",
      });
    }
  });

  const requestSupportMutation = useMutation({
    mutationFn: async (needId: number) => {
      return apiRequest('POST', `/api/aftermath/request-support/${needId}`, { userId });
    },
    onSuccess: () => {
      toast({
        title: "Support Requested",
        description: "Professional support services have been contacted.",
      });
    },
    onError: () => {
      toast({
        title: "Request Failed",
        description: "Unable to request support right now.",
        variant: "destructive",
      });
    }
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'important': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'helpful': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'arranged': return 'bg-green-100 text-green-700';
      case 'ongoing': return 'bg-blue-100 text-blue-700';
      case 'needed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'emotional': return <Heart className="h-4 w-4" />;
      case 'practical': return <Home className="h-4 w-4" />;
      case 'social': return <Users className="h-4 w-4" />;
      case 'spiritual': return <Book className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const criticalNeeds = aftermathNeeds.filter(need => need.priority === 'critical' && need.status === 'needed');
  const immediateNeeds = aftermathNeeds.filter(need => need.timeframe === 'immediate');

  const completedCount = aftermathNeeds.filter(need => need.status === 'arranged' || need.status === 'ongoing').length;
  const totalCount = aftermathNeeds.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <Card className="compassionate-shadow border-indigo-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Moon className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Aftermath Support</h3>
              <p className="text-sm text-muted-foreground">Support for the days and weeks ahead</p>
            </div>
          </div>
          {criticalNeeds.length > 0 && (
            <Badge variant="destructive" className="text-xs animate-pulse">
              {criticalNeeds.length} Critical
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Overview */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Support Systems in Place</span>
            <span>{completedCount}/{totalCount}</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Building your support network for the healing journey ahead
          </p>
        </div>

        {/* Critical Alert */}
        {criticalNeeds.length > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <Heart className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-red-700 mb-1">Critical Support Needed</p>
                <p className="text-red-600">
                  {criticalNeeds.map(need => need.title).join(', ')} require immediate attention.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Timeframe Filter */}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={selectedTimeframe === null ? "default" : "outline"}
            onClick={() => setSelectedTimeframe(null)}
          >
            All Needs
          </Button>
          {['immediate', 'this_week', 'first_month'].map(timeframe => (
            <Button
              key={timeframe}
              size="sm"
              variant={selectedTimeframe === timeframe ? "default" : "outline"}
              onClick={() => setSelectedTimeframe(timeframe)}
              className="capitalize"
            >
              {timeframe.replace('_', ' ')}
            </Button>
          ))}
        </div>

        {/* Support Needs */}
        <div className="space-y-3">
          {aftermathNeeds
            .filter(need => selectedTimeframe === null || need.timeframe === selectedTimeframe)
            .sort((a, b) => {
              const priorityOrder = { critical: 0, important: 1, helpful: 2 };
              return priorityOrder[a.priority] - priorityOrder[b.priority];
            })
            .map((need) => (
            <div key={need.id} className="p-3 bg-background rounded-lg border">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {getCategoryIcon(need.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{need.title}</span>
                    <Badge className={`text-xs ${getStatusColor(need.status)}`}>
                      {need.status}
                    </Badge>
                    <Badge className={`text-xs ${getPriorityColor(need.priority)}`}>
                      {need.priority}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{need.description}</p>
                  
                  {need.assignedTo && (
                    <p className="text-xs text-blue-600 mb-2">
                      ✓ {need.assignedTo}
                    </p>
                  )}
                  
                  {need.resources && need.resources.length > 0 && (
                    <div className="mb-2">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Available Resources:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {need.resources.map((resource, index) => (
                          <li key={index} className="flex items-start space-x-1">
                            <span className="text-blue-500">•</span>
                            <span>{resource}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => updateNeedMutation.mutate({ 
                        needId: need.id, 
                        status: need.status === 'arranged' ? 'needed' : 'arranged'
                      })}
                      size="sm"
                      variant="outline"
                      disabled={updateNeedMutation.isPending}
                    >
                      {need.status === 'arranged' ? 'Mark as Needed' : 'Mark as Arranged'}
                    </Button>
                    
                    {need.status === 'needed' && (
                      <Button
                        onClick={() => requestSupportMutation.mutate(need.id)}
                        size="sm"
                        disabled={requestSupportMutation.isPending}
                      >
                        Get Support
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gentle Guidance */}
        <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
          <p className="text-sm text-indigo-700">
            🤗 <strong>Take Your Time:</strong> Grief has no timeline. Focus on the critical needs first, 
            and remember that it's okay to accept help and take things one day at a time.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}