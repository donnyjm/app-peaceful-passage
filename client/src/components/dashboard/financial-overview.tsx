import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, Building, CreditCard, TrendingUp, AlertTriangle, Shield, FileText, CheckCircle } from "lucide-react";

interface FinancialAccount {
  id: number;
  institution: string;
  accountType: string;
  status: 'pending' | 'notified' | 'closed';
  priority: 'high' | 'medium' | 'low';
  estimatedValue?: string;
  nextAction: string;
}

interface FinancialOverviewProps {
  userId: number;
}

export default function FinancialOverview({ userId }: FinancialOverviewProps) {
  const { toast } = useToast();
  const [selectedAccount, setSelectedAccount] = useState<number | null>(null);

  // Mock financial accounts - in real implementation, this would come from AI analysis of documents
  const financialAccounts: FinancialAccount[] = [
    {
      id: 1,
      institution: "Chase Bank",
      accountType: "Checking Account",
      status: 'pending',
      priority: 'high',
      estimatedValue: "$12,450",
      nextAction: "Contact bank to freeze account and discuss estate procedures"
    },
    {
      id: 2,
      institution: "Fidelity Investments",
      accountType: "401(k)",
      status: 'notified',
      priority: 'high',
      estimatedValue: "$85,200",
      nextAction: "Submit beneficiary claim forms"
    },
    {
      id: 3,
      institution: "Capital One",
      accountType: "Credit Card",
      status: 'pending',
      priority: 'medium',
      nextAction: "Notify of death and cancel card"
    },
    {
      id: 4,
      institution: "State Farm",
      accountType: "Life Insurance",
      status: 'pending',
      priority: 'high',
      estimatedValue: "$100,000",
      nextAction: "File life insurance claim"
    }
  ];

  const completeTaskMutation = useMutation({
    mutationFn: async (accountId: number) => {
      return apiRequest('POST', `/api/financial/complete-task/${accountId}`, { userId });
    },
    onSuccess: () => {
      toast({
        title: "Task Completed",
        description: "Financial account task marked as complete.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Unable to update account status.",
        variant: "destructive",
      });
    }
  });

  const generateReportMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', `/api/financial/generate-report/${userId}`);
    },
    onSuccess: () => {
      toast({
        title: "Financial Report Generated",
        description: "Comprehensive report ready for estate planning.",
      });
    },
    onError: () => {
      toast({
        title: "Report Generation Failed",
        description: "Unable to generate financial report.",
        variant: "destructive",
      });
    }
  });

  const completedCount = financialAccounts.filter(account => account.status === 'closed').length;
  const totalCount = financialAccounts.length;
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'closed': return 'bg-green-100 text-green-700';
      case 'notified': return 'bg-yellow-100 text-yellow-700';
      case 'pending': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium': return <TrendingUp className="h-4 w-4 text-yellow-500" />;
      case 'low': return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return null;
    }
  };

  const getAccountIcon = (accountType: string) => {
    if (accountType.includes('Insurance')) return <Shield className="h-4 w-4" />;
    if (accountType.includes('401') || accountType.includes('Investment')) return <TrendingUp className="h-4 w-4" />;
    if (accountType.includes('Credit')) return <CreditCard className="h-4 w-4" />;
    return <Building className="h-4 w-4" />;
  };

  return (
    <Card className="compassionate-shadow border-green-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Financial Overview</h3>
              <p className="text-sm text-muted-foreground">Estate financial management</p>
            </div>
          </div>
          <Button
            onClick={() => generateReportMutation.mutate()}
            disabled={generateReportMutation.isPending}
            size="sm"
            variant="outline"
          >
            <FileText className="h-4 w-4 mr-1" />
            Generate Report
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Overview */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Accounts Processed</span>
            <span>{completedCount}/{totalCount}</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {totalCount - completedCount} accounts remaining
          </p>
        </div>

        {/* Account List */}
        <div className="space-y-3">
          {financialAccounts.map((account) => (
            <div 
              key={account.id} 
              className={`p-3 bg-background rounded-lg border cursor-pointer transition-colors ${
                selectedAccount === account.id ? 'border-primary' : 'hover:border-gray-300'
              }`}
              onClick={() => setSelectedAccount(selectedAccount === account.id ? null : account.id)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  {getAccountIcon(account.accountType)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm">{account.institution}</span>
                    {getPriorityIcon(account.priority)}
                  </div>
                  <p className="text-xs text-muted-foreground">{account.accountType}</p>
                  {account.estimatedValue && (
                    <p className="text-xs font-semibold text-green-600">{account.estimatedValue}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={`text-xs ${getStatusColor(account.status)}`}>
                    {account.status}
                  </Badge>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedAccount === account.id && (
                <div className="mt-3 pt-3 border-t space-y-3">
                  <div className="text-sm">
                    <p className="font-medium text-muted-foreground mb-1">Next Action:</p>
                    <p className="text-foreground">{account.nextAction}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        completeTaskMutation.mutate(account.id);
                      }}
                      size="sm"
                      disabled={completeTaskMutation.isPending || account.status === 'closed'}
                    >
                      {account.status === 'closed' ? 'Completed' : 'Mark Complete'}
                    </Button>
                    <Button size="sm" variant="outline">
                      Get Help
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Financial Guidance */}
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <p className="text-sm text-green-700">
            💰 <strong>Estate Planning Tip:</strong> Contact a financial advisor or estate attorney 
            for accounts with significant value. They can help navigate complex inheritance laws and tax implications.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}