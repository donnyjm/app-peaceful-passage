import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageCircle, Heart, Clock, Users, AlertTriangle } from "lucide-react";

interface EmergencySupportProps {
  userId: number;
}

export default function EmergencySupport({ userId }: EmergencySupportProps) {
  const handleEmergencyCall = () => {
    // In real implementation, this would connect to actual emergency services
    window.open('tel:988', '_self'); // National Suicide Prevention Lifeline
  };

  const handleCrisisChat = () => {
    // In real implementation, this would open crisis chat
    window.open('https://www.crisistextline.org', '_blank');
  };

  const handleGriefSupport = () => {
    // In real implementation, this would connect to grief counselors
    window.open('tel:1-800-445-4808', '_self'); // GriefShare helpline
  };

  return (
    <Card className="compassionate-shadow border-red-200 bg-red-50">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <Heart className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
              <span>Emotional Support</span>
              <Badge variant="destructive" className="text-xs">
                24/7 Available
              </Badge>
            </h3>
            <p className="text-sm text-muted-foreground">
              You're not alone during this difficult time
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          onClick={handleEmergencyCall}
          className="w-full justify-start bg-red-600 hover:bg-red-700"
          size="sm"
        >
          <Phone className="h-4 w-4 mr-2" />
          Crisis Hotline (988)
        </Button>

        <Button
          onClick={handleGriefSupport}
          className="w-full justify-start"
          variant="outline"
          size="sm"
        >
          <Heart className="h-4 w-4 mr-2" />
          Grief Counselor
        </Button>

        <Button
          onClick={handleCrisisChat}
          className="w-full justify-start"
          variant="outline"
          size="sm"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          Text Support
        </Button>

        <div className="mt-4 p-3 bg-white rounded-lg border">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium mb-1">If you're having thoughts of self-harm:</p>
              <p>Call 988 immediately or go to your nearest emergency room. You matter, and help is available.</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}