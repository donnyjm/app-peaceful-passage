import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Home, Car, Heart, Utensils, Shield, Phone, MapPin, Clock, AlertCircle } from "lucide-react";

interface CareItem {
  id: number;
  category: 'housing' | 'transportation' | 'medical' | 'childcare' | 'petcare' | 'food';
  title: string;
  status: 'urgent' | 'needed' | 'arranged';
  description: string;
  suggestedAction?: string;
  contactInfo?: string;
}

interface ImmediateCareProps {
  userId: number;
}

export default function ImmediateCare({ userId }: ImmediateCareProps) {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Immediate care needs that families often overlook during grief
  const careItems: CareItem[] = [
    {
      id: 1,
      category: 'housing',
      title: 'Secure the Home',
      status: 'urgent',
      description: 'Change locks, collect mail, ensure home security',
      suggestedAction: 'Contact a locksmith and arrange mail hold',
      contactInfo: 'USPS: 1-800-275-8777'
    },
    {
      id: 2,
      category: 'medical',
      title: 'Medical Equipment Return',
      status: 'needed',
      description: 'Return hospital bed, oxygen, wheelchairs',
      suggestedAction: 'Contact medical equipment providers',
    },
    {
      id: 3,
      category: 'petcare',
      title: 'Pet Care Arrangements',
      status: 'urgent',
      description: 'Ongoing care for deceased\'s pets',
      suggestedAction: 'Arrange temporary care and find permanent homes',
    },
    {
      id: 4,
      category: 'transportation',
      title: 'Vehicle Management',
      status: 'needed',
      description: 'Transfer vehicle ownership, insurance updates',
      suggestedAction: 'Contact DMV and insurance company',
    },
    {
      id: 5,
      category: 'food',
      title: 'Meal Support',
      status: 'arranged',
      description: 'Meals for family during this time',
      suggestedAction: 'Accept help from friends and community',
    },
    {
      id: 6,
      category: 'childcare',
      title: 'Child Support Services',
      status: 'needed',
      description: 'Counseling and care for children affected',
      suggestedAction: 'Contact school counselors and child psychologists',
    }
  ];

  const updateStatusMutation = useMutation({
    mutationFn: async ({ itemId, status }: { itemId: number; status: string }) => {
      return apiRequest('POST', `/api/care/update-status/${itemId}`, { userId, status });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Care item status has been updated.",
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

  const requestHelpMutation = useMutation({
    mutationFn: async (itemId: number) => {
      return apiRequest('POST', `/api/care/request-help/${itemId}`, { userId });
    },
    onSuccess: () => {
      toast({
        title: "Help Requested",
        description: "Community support has been notified and will reach out.",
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
      case 'urgent': return 'bg-red-100 text-red-700 border-red-200';
      case 'needed': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'arranged': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'housing': return <Home className="h-4 w-4" />;
      case 'transportation': return <Car className="h-4 w-4" />;
      case 'medical': return <Heart className="h-4 w-4" />;
      case 'childcare': return <Shield className="h-4 w-4" />;
      case 'petcare': return <Heart className="h-4 w-4" />;
      case 'food': return <Utensils className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const urgentItems = careItems.filter(item => item.status === 'urgent');
  const categories = Array.from(new Set(careItems.map(item => item.category)));

  return (
    <Card className="compassionate-shadow border-orange-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Heart className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Immediate Care</h3>
              <p className="text-sm text-muted-foreground">Essential needs requiring attention</p>
            </div>
          </div>
          {urgentItems.length > 0 && (
            <Badge variant="destructive" className="text-xs animate-pulse">
              {urgentItems.length} Urgent
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Urgent Alert */}
        {urgentItems.length > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-red-700 mb-1">Urgent Items Need Attention</p>
                <p className="text-red-600">
                  {urgentItems.map(item => item.title).join(', ')} require immediate action.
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
            All Items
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

        {/* Care Items */}
        <div className="space-y-3">
          {careItems
            .filter(item => selectedCategory === null || item.category === selectedCategory)
            .map((item) => (
            <div key={item.id} className="p-3 bg-background rounded-lg border">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {getCategoryIcon(item.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{item.title}</span>
                    <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{item.description}</p>
                  
                  {item.suggestedAction && (
                    <p className="text-xs text-blue-600 mb-2">
                      💡 {item.suggestedAction}
                    </p>
                  )}
                  
                  {item.contactInfo && (
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground mb-2">
                      <Phone className="h-3 w-3" />
                      <span>{item.contactInfo}</span>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => updateStatusMutation.mutate({ 
                        itemId: item.id, 
                        status: item.status === 'arranged' ? 'needed' : 'arranged' 
                      })}
                      size="sm"
                      variant="outline"
                      disabled={updateStatusMutation.isPending}
                    >
                      {item.status === 'arranged' ? 'Mark as Needed' : 'Mark as Arranged'}
                    </Button>
                    
                    {item.status !== 'arranged' && (
                      <Button
                        onClick={() => requestHelpMutation.mutate(item.id)}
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

        {/* Support Message */}
        <div className="mt-4 p-3 bg-orange-50 rounded-lg">
          <p className="text-sm text-orange-700">
            🤝 <strong>Community Support:</strong> Many tasks can be handled by friends, family, 
            or community volunteers. Don't hesitate to accept help during this difficult time.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}