import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, ChevronRight, Check, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { LeadFormField } from "@shared/schema";

interface DynamicQuoteFormProps {
  categoryId: string;
  categoryName: string;
  onClose: () => void;
  onComplete?: (leadId: string) => void;
}

export default function DynamicQuoteForm({ categoryId, categoryName, onClose, onComplete }: DynamicQuoteFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    phone: "",
    location: ""
  });
  const { toast } = useToast();

  // Fetch form fields for this category
  const { data: formFields = [], isLoading } = useQuery<LeadFormField[]>({
    queryKey: ["/api/categories", categoryId, "form-fields"],
    enabled: !!categoryId,
  });

  // Create individual steps - one field per step
  const allFormSteps = formFields.map(field => [field]);
  const totalSteps = formFields.length + 4; // +4 for contact info fields (name, email, phone, location)
  
  // Define contact steps
  const contactSteps = [
    { fieldName: "name", label: "Full Name", type: "text", placeholder: "Enter your full name" },
    { fieldName: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
    { fieldName: "phone", label: "Phone Number", type: "tel", placeholder: "Enter your phone number" },
    { fieldName: "location", label: "Location", type: "text", placeholder: "City, State or Postal Code" }
  ];
  
  const isContactStep = currentStep >= formFields.length;
  const currentStepFields = isContactStep ? [] : allFormSteps[currentStep] || [];
  const currentContactField = isContactStep ? contactSteps[currentStep - formFields.length] : null;

  // Create validation schema for current step (single field)
  const createStepSchema = () => {
    if (isContactStep && currentContactField) {
      // Contact field validation
      let validator: z.ZodString;
      if (currentContactField.fieldName === "email") {
        validator = z.string().email("Please enter a valid email");
      } else if (currentContactField.fieldName === "phone") {
        validator = z.string().min(10, "Please enter a valid phone number");
      } else {
        validator = z.string().min(1, `${currentContactField.label} is required`);
      }
      return z.object({ [currentContactField.fieldName]: validator });
    } else if (currentStepFields.length > 0) {
      // Form field validation
      const field = currentStepFields[0];
      let validator: z.ZodString;
      
      if (field.fieldType === "email") {
        validator = z.string().email("Please enter a valid email");
      } else if (field.fieldType === "phone") {
        validator = z.string().min(10, "Please enter a valid phone number");
      } else {
        validator = z.string();
      }
      
      if (field.required) {
        validator = validator.min(1, `${field.label} is required`);
      }
      
      return z.object({ [field.fieldName]: validator });
    }
    return z.object({});
  };

  const currentSchema = createStepSchema();

  const form = useForm({
    resolver: zodResolver(currentSchema),
    defaultValues: {},
    mode: "onChange"
  }) as any;

  // Reset form when step changes
  useEffect(() => {
    if (isContactStep && currentContactField) {
      form.reset({ [currentContactField.fieldName]: contactData[currentContactField.fieldName as keyof typeof contactData] || "" });
    } else if (currentStepFields.length > 0) {
      const field = currentStepFields[0];
      form.reset({ [field.fieldName]: formData[field.fieldName] || "" });
    } else {
      form.reset({});
    }
  }, [currentStep]);

  // Save incomplete lead data
  const saveIncompleteLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/leads/incomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryId,
          formData: data.formData,
          contactInfo: data.contactInfo,
          currentStep,
          status: "incomplete",
          priority: "low"
        }),
      });
      return response.json();
    },
  });

  // Submit lead mutation
  const submitLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Quote Request Submitted!",
        description: "We'll connect you with qualified professionals soon.",
      });
      onComplete?.(data.id);
      onClose();
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    form.handleSubmit((data) => {
      if (isContactStep && currentContactField) {
        // Update contact data and move to next step
        const updatedContactData = { ...contactData, ...data };
        setContactData(updatedContactData);
        
        // Check if this is the last contact step
        if (currentStep === totalSteps - 1) {
          // Final submission
          submitLeadMutation.mutate({
            categoryId,
            formData,
            contactInfo: updatedContactData,
            status: "new",
            priority: "medium"
          });
        } else {
          // Save incomplete lead and move to next contact step
          saveIncompleteLeadMutation.mutate({
            formData,
            contactInfo: updatedContactData
          });
          setCurrentStep(prev => prev + 1);
        }
      } else {
        // Save current form field data and move to next
        const updatedFormData = { ...formData, ...data };
        setFormData(updatedFormData);
        
        // Save incomplete lead data
        saveIncompleteLeadMutation.mutate({
          formData: updatedFormData,
          contactInfo: contactData
        });
        
        setCurrentStep(prev => prev + 1);
      }
    })();
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const renderField = (field: LeadFormField) => {
    switch (field.fieldType) {
      case "text":
      case "email":
      case "phone":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>{field.label}</Label>
            <Input
              id={field.fieldName}
              type={field.fieldType}
              placeholder={field.placeholder || ""}
              {...form.register(field.fieldName)}
              data-testid={`input-${field.fieldName}`}
            />
            {form.formState.errors[field.fieldName] && (
              <p className="text-sm text-red-600">
                {form.formState.errors[field.fieldName]?.message as string}
              </p>
            )}
          </div>
        );

      case "textarea":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>{field.label}</Label>
            <Textarea
              id={field.fieldName}
              placeholder={field.placeholder || ""}
              {...form.register(field.fieldName)}
              rows={3}
              data-testid={`textarea-${field.fieldName}`}
            />
            {form.formState.errors[field.fieldName] && (
              <p className="text-sm text-red-600">
                {form.formState.errors[field.fieldName]?.message as string}
              </p>
            )}
          </div>
        );

      case "select":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>{field.label}</Label>
            <Select onValueChange={(value) => {
              form.setValue(field.fieldName as any, value);
              form.trigger(); // Trigger validation after selection
            }}>
              <SelectTrigger data-testid={`select-${field.fieldName}`}>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                {(field.options || []).map((option, index) => (
                  <SelectItem key={index} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors[field.fieldName] && (
              <p className="text-sm text-red-600">
                {form.formState.errors[field.fieldName]?.message as string}
              </p>
            )}
          </div>
        );

      case "radio":
        return (
          <div key={field.id} className="space-y-2">
            <Label>{field.label}</Label>
            <RadioGroup
              onValueChange={(value) => {
                form.setValue(field.fieldName as any, value);
                form.trigger(); // Trigger validation after selection
              }}
              data-testid={`radio-group-${field.fieldName}`}
            >
              {(field.options || []).map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`${field.fieldName}-${index}`} />
                  <Label htmlFor={`${field.fieldName}-${index}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
            {form.formState.errors[field.fieldName] && (
              <p className="text-sm text-red-600">
                {form.formState.errors[field.fieldName]?.message as string}
              </p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading form...</p>
      </div>
    );
  }

  const isCurrentStepValid = form.formState.isValid && Object.keys(form.formState.errors).length === 0;

  return (
    <div className="w-full max-h-[70vh] overflow-hidden">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(((currentStep + 1) / totalSteps) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-xl font-semibold mb-6 text-center">
          {isContactStep && currentContactField ? currentContactField.label : 
           currentStepFields.length > 0 ? currentStepFields[0].label : `${categoryName} Details`}
        </h3>

        <div className="min-h-[200px] flex flex-col justify-center">
          <form className="space-y-6">
            {isContactStep && currentContactField ? (
              // Single contact field
              <div className="space-y-3">
                <Label htmlFor={currentContactField.fieldName} className="text-base font-medium">
                  {currentContactField.label}
                </Label>
                <Input
                  id={currentContactField.fieldName}
                  type={currentContactField.type}
                  placeholder={currentContactField.placeholder}
                  {...form.register(currentContactField.fieldName)}
                  className="text-base py-3"
                  data-testid={`input-${currentContactField.fieldName}`}
                />
                {form.formState.errors[currentContactField.fieldName] && (
                  <p className="text-sm text-red-600">
                    {form.formState.errors[currentContactField.fieldName]?.message}
                  </p>
                )}
              </div>
            ) : (
              // Single dynamic form field
              currentStepFields.map(renderField)
            )}
          </form>
        </div>



        {/* Navigation Buttons - Fixed position for mobile */}
        <div className="sticky bottom-0 bg-white pt-4 border-t border-gray-200 mt-6">
          <div className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center space-x-2"
              data-testid="button-prev"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>

            <Button
              type="button"
              onClick={handleNext}
              disabled={submitLeadMutation.isPending || !isCurrentStepValid}
              className="flex items-center space-x-2"
              data-testid="button-next"
            >
              <span>
                {currentStep === totalSteps - 1
                  ? submitLeadMutation.isPending 
                    ? "Submitting..." 
                    : "Get Quotes"
                  : "Continue"
                }
              </span>
              {currentStep === totalSteps - 1 ? (
                <Check className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}