import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Users, Mail, Phone, UserPlus, MessageSquare, Calendar } from "lucide-react";

interface FamilyMember {
  id: number;
  name: string;
  relationship: string;
  email?: string;
  phone?: string;
  role: string;
  lastActive?: string;
}

interface FamilyCoordinationProps {
  userId: number;
}

export default function FamilyCoordination({ userId }: FamilyCoordinationProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", email: "", relationship: "" });

  // Mock family members - in real implementation, this would come from database
  const familyMembers: FamilyMember[] = [
    {
      id: 1,
      name: "Michael Johnson",
      relationship: "Son",
      email: "michael@email.com",
      phone: "(555) 123-4567",
      role: "Primary Contact",
      lastActive: "2 hours ago"
    },
    {
      id: 2,
      name: "Emily Rodriguez",
      relationship: "Daughter",
      email: "emily@email.com",
      role: "Financial Tasks",
      lastActive: "1 day ago"
    },
    {
      id: 3,
      name: "Robert Johnson",
      relationship: "Brother",
      email: "robert@email.com",
      role: "Legal Documents",
      lastActive: "3 days ago"
    }
  ];

  const inviteMemberMutation = useMutation({
    mutationFn: async (memberData: any) => {
      return apiRequest('POST', `/api/family/invite/${userId}`, memberData);
    },
    onSuccess: () => {
      toast({
        title: "Family Member Invited",
        description: "Invitation sent successfully. They'll receive access to collaborate.",
      });
      setNewMember({ name: "", email: "", relationship: "" });
      setShowAddMember(false);
    },
    onError: () => {
      toast({
        title: "Invitation Failed",
        description: "Unable to send invitation. Please try again.",
        variant: "destructive",
      });
    }
  });

  const scheduleCallMutation = useMutation({
    mutationFn: async (callData: any) => {
      return apiRequest('POST', `/api/family/schedule-call/${userId}`, callData);
    },
    onSuccess: () => {
      toast({
        title: "Family Call Scheduled",
        description: "All family members will receive calendar invitations.",
      });
    },
    onError: () => {
      toast({
        title: "Scheduling Failed",
        description: "Unable to schedule call. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleAddMember = () => {
    if (newMember.name && newMember.email) {
      inviteMemberMutation.mutate(newMember);
    }
  };

  const handleScheduleCall = () => {
    scheduleCallMutation.mutate({
      title: "Family Coordination Meeting",
      description: "Discuss progress and divide remaining tasks",
      duration: 60
    });
  };

  return (
    <Card className="compassionate-shadow border-purple-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Family Coordination</h3>
              <p className="text-sm text-muted-foreground">Share the workload together</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs">
            {familyMembers.length} Members
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={handleScheduleCall}
            disabled={scheduleCallMutation.isPending}
            size="sm"
            variant="outline"
          >
            <Calendar className="h-4 w-4 mr-1" />
            Schedule Call
          </Button>
          <Button
            onClick={() => setShowAddMember(!showAddMember)}
            size="sm"
            variant="outline"
          >
            <UserPlus className="h-4 w-4 mr-1" />
            Add Member
          </Button>
        </div>

        {/* Add Member Form */}
        {showAddMember && (
          <div className="space-y-3 p-3 bg-purple-50 rounded-lg">
            <Input
              placeholder="Full name"
              value={newMember.name}
              onChange={(e) => setNewMember({...newMember, name: e.target.value})}
            />
            <Input
              placeholder="Email address"
              type="email"
              value={newMember.email}
              onChange={(e) => setNewMember({...newMember, email: e.target.value})}
            />
            <Input
              placeholder="Relationship (e.g., Son, Daughter)"
              value={newMember.relationship}
              onChange={(e) => setNewMember({...newMember, relationship: e.target.value})}
            />
            <div className="flex space-x-2">
              <Button onClick={handleAddMember} size="sm" disabled={inviteMemberMutation.isPending}>
                Send Invite
              </Button>
              <Button onClick={() => setShowAddMember(false)} size="sm" variant="ghost">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Family Members List */}
        <div className="space-y-3">
          {familyMembers.map((member) => (
            <div key={member.id} className="flex items-center space-x-3 p-3 bg-background rounded-lg border">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{member.name}</span>
                  <Badge variant="outline" className="text-xs">{member.relationship}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{member.role}</p>
                {member.lastActive && (
                  <p className="text-xs text-muted-foreground">Active {member.lastActive}</p>
                )}
              </div>
              <div className="flex space-x-1">
                {member.email && (
                  <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                    <Mail className="h-3 w-3" />
                  </Button>
                )}
                {member.phone && (
                  <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                    <Phone className="h-3 w-3" />
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <MessageSquare className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Coordination Tips */}
        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-700">
            💡 <strong>Tip:</strong> Assign specific task categories to different family members. 
            This prevents duplication and ensures nothing falls through the cracks.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}