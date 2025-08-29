import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Wand2, Eye, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface AutoFormGeneratorProps {
  categoryId?: string;
  categoryName?: string;
}

export default function AutoFormGenerator({ categoryId, categoryName }: AutoFormGeneratorProps) {
  const [previewData, setPreviewData] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const generateFormMutation = useMutation({
    mutationFn: async (catId: string) => {
      return await apiRequest(`/api/admin/categories/${catId}/generate-form`, "POST");
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [`/api/categories/${categoryId}/form-fields`] });
      toast({
        title: "Form Generated Successfully",
        description: `Generated ${data.fieldsGenerated} form fields automatically`,
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed", 
        description: "Failed to generate form fields",
        variant: "destructive",
      });
    },
  });

  const previewFormMutation = useMutation({
    mutationFn: async (catId: string) => {
      return await apiRequest(`/api/admin/categories/${catId}/form-preview`, "GET");
    },
    onSuccess: (data) => {
      setPreviewData(data);
      setShowPreview(true);
    },
  });

  const batchGenerateMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/admin/generate-all-forms", "POST");
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({
        title: "Batch Generation Complete",
        description: data.message,
      });
    },
    onError: (error) => {
      toast({
        title: "Batch Generation Failed",
        description: "Failed to generate forms for all categories",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wand2 className="w-5 h-5" />
            <span>Automatic Form Generation</span>
          </CardTitle>
          <CardDescription>
            Generate form fields automatically based on category name and type. 
            Our AI analyzes your service category and creates relevant form fields.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Smart Form Generation:</strong> Forms are automatically created based on service type patterns:
              <ul className="mt-2 space-y-1 text-sm">
                <li>• <strong>Home Services:</strong> Property type, urgency, timeline</li>
                <li>• <strong>Professional Services:</strong> Project size, experience level, location preference</li>
                <li>• <strong>Education:</strong> Student level, subjects, learning format</li>
                <li>• <strong>Events:</strong> Event type, guest count, date</li>
              </ul>
            </AlertDescription>
          </Alert>

          {categoryId ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <Dialog open={showPreview} onOpenChange={setShowPreview}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    onClick={() => previewFormMutation.mutate(categoryId)}
                    disabled={previewFormMutation.isPending}
                  >
                    {previewFormMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Eye className="w-4 h-4 mr-2" />
                    )}
                    Preview Form
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Form Preview - {categoryName}</DialogTitle>
                  </DialogHeader>
                  {previewData && (
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h3 className="font-semibold mb-2">{previewData.formSchema.title}</h3>
                        <div className="space-y-3">
                          {previewData.formSchema.steps[0]?.fields.map((field: any, index: number) => (
                            <div key={index} className="border border-gray-200 p-3 rounded bg-white">
                              <div className="flex justify-between items-start mb-2">
                                <label className="font-medium text-sm">{field.label}</label>
                                <Badge variant="outline" className="text-xs">
                                  {field.type}
                                </Badge>
                              </div>
                              {field.required && (
                                <Badge variant="destructive" className="text-xs mb-2">Required</Badge>
                              )}
                              {field.options && (
                                <div className="text-xs text-gray-600 mt-1">
                                  Options: {field.options.join(", ")}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
              
              <Button
                onClick={() => generateFormMutation.mutate(categoryId)}
                disabled={generateFormMutation.isPending}
                className="flex items-center space-x-2"
              >
                {generateFormMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Wand2 className="w-4 h-4" />
                )}
                <span>Generate Form</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                Generate forms for all categories that don't have forms yet
              </p>
              <Button
                onClick={() => batchGenerateMutation.mutate()}
                disabled={batchGenerateMutation.isPending}
                className="flex items-center space-x-2"
              >
                {batchGenerateMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Wand2 className="w-4 h-4" />
                )}
                <span>Generate All Forms</span>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}