import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Utensils, Calendar, Clock, Users, MapPin, Heart, ChefHat, ShoppingCart } from "lucide-react";

interface MealPlan {
  id: number;
  type: 'reception' | 'family_meals' | 'volunteers' | 'community';
  title: string;
  date: string;
  time?: string;
  peopleCount: number;
  status: 'needed' | 'offered' | 'confirmed';
  coordinator?: string;
  location?: string;
  details: string;
  dietaryNotes?: string;
}

interface MealCoordinationProps {
  userId: number;
}

export default function MealCoordination({ userId }: MealCoordinationProps) {
  const { toast } = useToast();
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [newMeal, setNewMeal] = useState({
    title: "",
    date: "",
    peopleCount: "",
    details: ""
  });

  const mealPlans: MealPlan[] = [
    {
      id: 1,
      type: 'reception',
      title: 'Post-Funeral Reception',
      date: 'Today',
      time: '2:00 PM',
      peopleCount: 75,
      status: 'confirmed',
      coordinator: 'Sarah\'s Catering',
      location: 'Church Fellowship Hall',
      details: 'Light lunch buffet with sandwiches, salads, and desserts',
      dietaryNotes: '2 vegetarian options, 1 gluten-free dessert'
    },
    {
      id: 2,
      type: 'family_meals',
      title: 'Family Dinner (Tonight)',
      date: 'Today',
      time: '6:00 PM',
      peopleCount: 12,
      status: 'offered',
      coordinator: 'Jennifer Martinez',
      location: 'Family Home',
      details: 'Home-cooked meal for immediate family',
      dietaryNotes: 'Uncle Robert is diabetic'
    },
    {
      id: 3,
      type: 'family_meals',
      title: 'Family Breakfast (Tomorrow)',
      date: 'Tomorrow',
      time: '8:00 AM',
      peopleCount: 8,
      status: 'needed',
      details: 'Simple breakfast for out-of-town family'
    },
    {
      id: 4,
      type: 'volunteers',
      title: 'Meal Train - Day 1',
      date: 'Tomorrow',
      time: '5:00 PM',
      peopleCount: 6,
      status: 'confirmed',
      coordinator: 'Church Volunteers',
      details: 'First of organized meal deliveries',
      dietaryNotes: 'Family prefers mild spices'
    },
    {
      id: 5,
      type: 'volunteers',
      title: 'Meal Train - Day 3',
      date: 'Dec 28',
      time: '6:00 PM',
      peopleCount: 6,
      status: 'offered',
      coordinator: 'Rebecca Thompson',
      details: 'Casserole and salad delivery'
    },
    {
      id: 6,
      type: 'community',
      title: 'Shiva/Gathering Support',
      date: 'This Week',
      peopleCount: 20,
      status: 'needed',
      details: 'Food for visitors and extended family throughout the week'
    }
  ];

  const updateMealMutation = useMutation({
    mutationFn: async ({ mealId, status }: { mealId: number; status: string }) => {
      return apiRequest('POST', `/api/meals/update-status/${mealId}`, { userId, status });
    },
    onSuccess: () => {
      toast({
        title: "Meal Status Updated",
        description: "Meal coordination has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Unable to update meal status.",
        variant: "destructive",
      });
    }
  });

  const addMealMutation = useMutation({
    mutationFn: async (mealData: any) => {
      return apiRequest('POST', `/api/meals/add/${userId}`, mealData);
    },
    onSuccess: () => {
      toast({
        title: "Meal Request Added",
        description: "Your meal need has been added to the coordination list.",
      });
      setNewMeal({ title: "", date: "", peopleCount: "", details: "" });
      setShowAddMeal(false);
    },
    onError: () => {
      toast({
        title: "Add Failed",
        description: "Unable to add meal request.",
        variant: "destructive",
      });
    }
  });

  const requestHelpMutation = useMutation({
    mutationFn: async (mealId: number) => {
      return apiRequest('POST', `/api/meals/request-help/${mealId}`, { userId });
    },
    onSuccess: () => {
      toast({
        title: "Help Requested",
        description: "Community volunteers and family will be notified.",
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
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'offered': return 'bg-yellow-100 text-yellow-700';
      case 'needed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'reception': return <Users className="h-4 w-4" />;
      case 'family_meals': return <Heart className="h-4 w-4" />;
      case 'volunteers': return <ChefHat className="h-4 w-4" />;
      case 'community': return <ShoppingCart className="h-4 w-4" />;
      default: return <Utensils className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'reception': return 'bg-purple-100 text-purple-700';
      case 'family_meals': return 'bg-blue-100 text-blue-700';
      case 'volunteers': return 'bg-green-100 text-green-700';
      case 'community': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const neededMeals = mealPlans.filter(meal => meal.status === 'needed');
  const todayMeals = mealPlans.filter(meal => meal.date === 'Today');

  const handleAddMeal = () => {
    if (newMeal.title && newMeal.date && newMeal.peopleCount) {
      addMealMutation.mutate({
        ...newMeal,
        peopleCount: parseInt(newMeal.peopleCount),
        type: 'family_meals',
        status: 'needed'
      });
    }
  };

  return (
    <Card className="compassionate-shadow border-green-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Utensils className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Meal Coordination</h3>
              <p className="text-sm text-muted-foreground">Food support during this time</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {neededMeals.length > 0 && (
              <Badge variant="destructive" className="text-xs">
                {neededMeals.length} Needed
              </Badge>
            )}
            <Button
              onClick={() => setShowAddMeal(!showAddMeal)}
              size="sm"
              variant="outline"
            >
              Add Need
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Today's Meals Alert */}
        {todayMeals.length > 0 && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <Clock className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-700 mb-1">Today's Meals</p>
                <p className="text-blue-600">
                  {todayMeals.map(meal => `${meal.title} (${meal.time || 'Time TBD'})`).join(', ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Add Meal Form */}
        {showAddMeal && (
          <div className="space-y-3 p-3 bg-green-50 rounded-lg">
            <h4 className="font-medium text-sm">Add Meal Need</h4>
            <Input
              placeholder="Meal description (e.g., Family lunch)"
              value={newMeal.title}
              onChange={(e) => setNewMeal({...newMeal, title: e.target.value})}
            />
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Date"
                value={newMeal.date}
                onChange={(e) => setNewMeal({...newMeal, date: e.target.value})}
              />
              <Input
                placeholder="People count"
                type="number"
                value={newMeal.peopleCount}
                onChange={(e) => setNewMeal({...newMeal, peopleCount: e.target.value})}
              />
            </div>
            <Input
              placeholder="Special details or dietary needs"
              value={newMeal.details}
              onChange={(e) => setNewMeal({...newMeal, details: e.target.value})}
            />
            <div className="flex space-x-2">
              <Button onClick={handleAddMeal} size="sm" disabled={addMealMutation.isPending}>
                Add to List
              </Button>
              <Button onClick={() => setShowAddMeal(false)} size="sm" variant="ghost">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Meal Plans */}
        <div className="space-y-3">
          {mealPlans
            .sort((a, b) => {
              if (a.date === 'Today' && b.date !== 'Today') return -1;
              if (a.date !== 'Today' && b.date === 'Today') return 1;
              return 0;
            })
            .map((meal) => (
            <div key={meal.id} className="p-3 bg-background rounded-lg border">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {getTypeIcon(meal.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{meal.title}</span>
                    <Badge className={`text-xs ${getStatusColor(meal.status)}`}>
                      {meal.status}
                    </Badge>
                    <Badge className={`text-xs ${getTypeColor(meal.type)}`}>
                      {meal.type.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{meal.date}</span>
                    </div>
                    {meal.time && (
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{meal.time}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{meal.peopleCount} people</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{meal.details}</p>
                  
                  {meal.coordinator && (
                    <p className="text-xs text-blue-600 mb-1">
                      👤 Coordinator: {meal.coordinator}
                    </p>
                  )}
                  
                  {meal.location && (
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground mb-1">
                      <MapPin className="h-3 w-3" />
                      <span>{meal.location}</span>
                    </div>
                  )}
                  
                  {meal.dietaryNotes && (
                    <p className="text-xs text-amber-600 mb-2">
                      🥗 Dietary notes: {meal.dietaryNotes}
                    </p>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => updateMealMutation.mutate({ 
                        mealId: meal.id, 
                        status: meal.status === 'confirmed' ? 'needed' : 'confirmed' 
                      })}
                      size="sm"
                      variant="outline"
                      disabled={updateMealMutation.isPending}
                    >
                      {meal.status === 'confirmed' ? 'Mark as Needed' : 'Confirm'}
                    </Button>
                    
                    {meal.status === 'needed' && (
                      <Button
                        onClick={() => requestHelpMutation.mutate(meal.id)}
                        size="sm"
                        disabled={requestHelpMutation.isPending}
                      >
                        Request Help
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Meal Support Guidance */}
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-700">
            🍽️ <strong>Community Support:</strong> Don't hesitate to accept meal offers from friends and community. 
            It's one less thing to worry about and allows others to show their care and support.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}