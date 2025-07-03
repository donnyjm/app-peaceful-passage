import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import DocumentUpload from "@/components/dashboard/document-upload";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FileText, Download, Trash2, Check, Clock } from "lucide-react";
import { formatTimeAgo } from "@/lib/utils";

interface Document {
  id: number;
  filename: string;
  originalName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  processed: boolean;
}

export default function Documents() {
  const userId = 1;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: dashboardData } = useQuery({
    queryKey: [`/api/dashboard/${userId}`],
  });

  const { data: documents } = useQuery<Document[]>({
    queryKey: [`/api/documents/${userId}`],
    refetchInterval: 30000,
  });

  const deleteMutation = useMutation({
    mutationFn: async (documentId: number) => {
      return apiRequest('DELETE', `/api/documents/${documentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/documents/${userId}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/dashboard/${userId}`] });
      toast({
        title: "Document deleted",
        description: "Document has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Delete failed",
        description: "Failed to delete document. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleDelete = (documentId: number) => {
    deleteMutation.mutate(documentId);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileTypeIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('word') || fileType.includes('document')) return '📝';
    return '📎';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={dashboardData?.user} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-foreground mb-2">
                Document Center
              </h2>
              <p className="text-lg text-muted-foreground">
                Upload and organize important documents. Our AI will help extract key information and suggest relevant tasks.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="compassionate-shadow mb-6">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">Your Documents</h3>
                  </CardHeader>
                  <CardContent>
                    {documents && documents.length > 0 ? (
                      <div className="space-y-4">
                        {documents.map((doc) => (
                          <div
                            key={doc.id}
                            className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <div className="text-2xl">
                              {getFileTypeIcon(doc.fileType)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-foreground truncate">
                                {doc.originalName}
                              </h4>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span>{formatFileSize(doc.fileSize)}</span>
                                <span>•</span>
                                <span>Uploaded {formatTimeAgo(new Date(doc.uploadedAt))}</span>
                                <span>•</span>
                                <div className="flex items-center space-x-1">
                                  {doc.processed ? (
                                    <>
                                      <Check className="h-3 w-3 text-green-500" />
                                      <span className="text-green-600">Processed</span>
                                    </>
                                  ) : (
                                    <>
                                      <Clock className="h-3 w-3 text-yellow-500" />
                                      <span className="text-yellow-600">Processing</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(doc.id)}
                                disabled={deleteMutation.isPending}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-foreground mb-2">No documents yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Upload your first document to get started with AI-powered assistance.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">Document Guidelines</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Recommended Documents:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Death certificates (official copies)</li>
                        <li>• Will and testament documents</li>
                        <li>• Life insurance policies</li>
                        <li>• Bank statements and financial records</li>
                        <li>• Property deeds and titles</li>
                        <li>• Social Security and pension documents</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">AI Processing:</h4>
                      <p className="text-sm text-muted-foreground">
                        Our AI will automatically analyze your documents to extract key information, 
                        identify required actions, and suggest personalized tasks to help streamline 
                        the administrative process.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <DocumentUpload userId={userId} />

                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Document Security</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-muted-foreground">End-to-end encryption</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-muted-foreground">Secure cloud storage</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-muted-foreground">GDPR compliant</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-muted-foreground">Automatic deletion after 1 year</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Need Help?</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Having trouble with document uploads or need guidance on what to submit?
                    </p>
                    <Button variant="outline" className="w-full">
                      Contact Support
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}