import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Utensils, Car, Users, Calendar, Clock, Flower2, Camera, Phone } from "lucide-react";

interface FuneralTask {
  id: number;
  category: 'venue' | 'food' | 'transportation' | 'flowers' | 'photography' | 'coordination';
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  urgency: 'immediate' | 'today' | 'this_week';
  assignedTo?: string;
  details: string;
  contactInfo?: string;
  estimatedTime?: string;
}

interface FuneralLogisticsProps {
  userId: number;
}

export default function FuneralLogistics({ userId }: FuneralLogisticsProps) {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const funeralTasks: FuneralTask[] = [
    {
      id: 1,
      category: 'food',
      title: 'Arrange Reception Meal',
      status: 'pending',
      urgency: 'immediate',
      details: 'Coordinate catering for 50-75 people after service',
      contactInfo: 'Local caterer: (555) 123-4567',
      estimatedTime: '2-3 hours'
    },
    {
      id: 2,
      category: 'food',
      title: 'Family Meal Planning',
      status: 'pending',
      urgency: 'today',
      details: 'Organize meals for family in the days following funeral',
      estimatedTime: '1 hour'
    },
    {
      id: 3,
      category: 'transportation',
      title: 'Guest Transportation',
      status: 'pending',
      urgency: 'immediate',
      details: 'Arrange rides for elderly family members',
      estimatedTime: '30 minutes'
    },
    {
      id: 4,
      category: 'venue',
      title: 'Reception Venue Setup',
      status: 'in_progress',
      urgency: 'immediate',
      details: 'Tables, chairs, sound system for reception',
      assignedTo: 'Michael Johnson',
      estimatedTime: '3-4 hours'
    },
    {
      id: 5,
      category: 'flowers',
      title: 'Floral Arrangements',
      status: 'completed',
      urgency: 'immediate',
      details: 'Casket spray and altar arrangements confirmed',
      contactInfo: 'Sunset Florist: (555) 987-6543'
    },
    {
      id: 6,
      category: 'photography',
      title: 'Memorial Photography',
      status: 'pending',
      urgency: 'today',
      details: 'Arrange photographer for service and reception',
      estimatedTime: '30 minutes'
    },
    {
      id: 7,
      category: 'coordination',
      title: 'Day-of Coordinator',
      status: 'pending',
      urgency: 'immediate',
      details: 'Assign someone to handle logistics on funeral day',
      estimatedTime: '15 minutes'
    }
  ];

  const updateTaskMutation = useMutation({
    mutationFn: async ({ taskId, status }: { taskId: number; status: string }) => {
      return apiRequest('POST', `/api/funeral/update-task/${taskId}`, { userId, status });
    },
    onSuccess: () => {
      toast({
        title: "Task Updated",
        description: "Funeral task status has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Unable to update task status.",
        variant: "destructive",
      });
    }
  });

  const requestHelpMutation = useMutation({
    mutationFn: async (taskId: number) => {
      return apiRequest('POST', `/api/funeral/request-help/${taskId}`, { userId });
    },
    onSuccess: () => {
      toast({
        title: "Help Requested",
        description: "Family members and volunteers will be notified.",
      });
    },
    onError: () => {
      toast({
        title: "Request Failed",
        description: "Unable to request help right now.",
        variant: "destructive",
      });
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'immediate': return 'bg-red-100 text-red-700 border-red-200';
      case 'today': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'this_week': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'food': return <Utensils className="h-4 w-4" />;
      case 'transportation': return <Car className="h-4 w-4" />;
      case 'venue': return <MapPin className="h-4 w-4" />;
      case 'flowers': return <Flower2 className="h-4 w-4" />;
      case 'photography': return <Camera className="h-4 w-4" />;
      case 'coordination': return <Users className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const completedCount = funeralTasks.filter(task => task.status === 'completed').length;
  const totalCount = funeralTasks.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const immediateItems = funeralTasks.filter(task => task.urgency === 'immediate' && task.status !== 'completed');
  const categories = Array.from(new Set(funeralTasks.map(task => task.category)));

  return (
    <Card className="compassionate-shadow border-purple-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Funeral & Memorial</h3>
              <p className="text-sm text-muted-foreground">Day-of logistics and coordination</p>
            </div>
          </div>
          {immediateItems.length > 0 && (
            <Badge variant="destructive" className="text-xs animate-pulse">
              {immediateItems.length} Immediate
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Overview */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Funeral Planning Progress</span>
            <span>{completedCount}/{totalCount}</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {totalCount - completedCount} tasks remaining
          </p>
        </div>

        {/* Immediate Alert */}
        {immediateItems.length > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <Clock className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-red-700 mb-1">Immediate Attention Needed</p>
                <p className="text-red-600">
                  {immediateItems.map(item => item.title).join(', ')} need immediate coordination.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={selectedCategory === null ? "default" : "outline"}
            onClick={() => setSelectedCategory(null)}
          >
            All Tasks
          </Button>
          {categories.map(category => (
            <Button
              key={category}
              size="sm"
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Funeral Tasks */}
        <div className="space-y-3">
          {funeralTasks
            .filter(task => selectedCategory === null || task.category === selectedCategory)
            .sort((a, b) => {
              const urgencyOrder = { immediate: 0, today: 1, this_week: 2 };
              return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
            })
            .map((task) => (
            <div key={task.id} className="p-3 bg-background rounded-lg border">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {getCategoryIcon(task.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{task.title}</span>
                    <Badge className={`text-xs ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={`text-xs ${getUrgencyColor(task.urgency)}`}>
                      {task.urgency.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{task.details}</p>
                  
                  {task.assignedTo && (
                    <p className="text-xs text-blue-600 mb-1">
                      👤 Assigned to: {task.assignedTo}
                    </p>
                  )}
                  
                  {task.estimatedTime && (
                    <p className="text-xs text-muted-foreground mb-1">
                      ⏱️ Estimated time: {task.estimatedTime}
                    </p>
                  )}
                  
                  {task.contactInfo && (
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground mb-2">
                      <Phone className="h-3 w-3" />
                      <span>{task.contactInfo}</span>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => updateTaskMutation.mutate({ 
                        taskId: task.id, 
                        status: task.status === 'completed' ? 'pending' : 'completed' 
                      })}
                      size="sm"
                      variant="outline"
                      disabled={updateTaskMutation.isPending}
                    >
                      {task.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
                    </Button>
                    
                    {task.status !== 'completed' && (
                      <Button
                        onClick={() => requestHelpMutation.mutate(task.id)}
                        size="sm"
                        disabled={requestHelpMutation.isPending}
                      >
                        Get Help
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Day-of Guidance */}
        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-700">
            📋 <strong>Day-of Tip:</strong> Assign a trusted friend or family member as the day-of coordinator. 
            They can handle last-minute details so you can focus on honoring your loved one.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}