import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, ChevronRight, Check, User, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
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
  const [currentStep, setCurrentStep] = useState(() => {
    // Restore step from localStorage
    const saved = localStorage.getItem(`form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).step || 0 : 0;
  });
  
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    // Restore form data from localStorage
    const saved = localStorage.getItem(`form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).formData || {} : {};
  });
  
  const [contactData, setContactData] = useState(() => {
    // Restore contact data from localStorage
    const saved = localStorage.getItem(`form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).contactData || {
      name: "",
      email: "",
      phone: "",
      location: ""
    } : {
      name: "",
      email: "",
      phone: "",
      location: ""
    };
  });
  // Removed leadId tracking since form only saves at final submission
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // State for exit confirmation dialog
  const [showExitDialog, setShowExitDialog] = useState(false);
  
  // Check if user has made progress in the form
  const hasProgress = currentStep > 0 || Object.keys(formData).length > 0 || 
    contactData.name || contactData.email || contactData.phone || contactData.location;
  
  // Handle close with confirmation if there's progress
  const handleClose = () => {
    if (hasProgress) {
      setShowExitDialog(true);
    } else {
      onClose();
    }
  };

  // Fetch form fields for this category
  const { data: formFields = [], isLoading } = useQuery<LeadFormField[]>({
    queryKey: ["/api/categories", categoryId, "form-fields"],
    enabled: !!categoryId,
  });

  // Group fields by step
  const steps = formFields.reduce((acc, field) => {
    const stepNum = field.stepNumber || 1;
    if (!acc[stepNum]) {
      acc[stepNum] = [];
    }
    acc[stepNum].push(field);
    return acc;
  }, {} as Record<number, LeadFormField[]>);

  const stepNumbers = Object.keys(steps).map(Number).sort();
  const totalSteps = stepNumbers.length + 1; // +1 for contact info step
  const currentStepFields = steps[stepNumbers[currentStep]] || [];

  // Create validation schema for current step
  const createStepSchema = (fields: LeadFormField[]) => {
    const schemaObject: Record<string, any> = {};
    
    fields.forEach(field => {
      let validator = z.string();
      
      if (field.fieldType === "email") {
        validator = z.string().email("Please enter a valid email");
      } else if (field.fieldType === "phone") {
        validator = z.string().min(10, "Please enter a valid phone number");
      }
      
      if (field.required) {
        validator = validator.min(1, `${field.label} is required`);
      } else {
        validator = validator.optional();
      }
      
      schemaObject[field.fieldName] = validator;
    });

    return z.object(schemaObject);
  };

  // Contact info schema for final step
  const contactSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    location: z.string().min(1, "Location is required")
  });

  const isContactStep = currentStep >= stepNumbers.length;
  const currentSchema = isContactStep ? contactSchema : createStepSchema(currentStepFields);

  const form = useForm({
    resolver: zodResolver(currentSchema),
    defaultValues: isContactStep ? contactData : {},
    mode: "onChange" // Enable real-time validation
  });

  // Reset form when step changes
  useEffect(() => {
    if (isContactStep) {
      form.reset(contactData);
    } else {
      form.reset();
    }
  }, [currentStep, isContactStep, contactData, form]);

  // Submit lead mutation - single clean database save
  const submitLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/leads", {
        categoryId: data.categoryId || categoryId,
        formData: data.formData,
        contactInfo: data.contactInfo,
        status: data.status || "new",
        priority: data.priority || "medium"
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Quote Request Submitted!",
        description: "We'll connect you with qualified professionals soon.",
      });
      // Clear saved progress after successful submission
      localStorage.removeItem(`form_progress_${categoryId}`);
      onComplete?.(data.id);
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  // Removed incomplete lead tracking - form only saves at final submission

  const handleNext = () => {
    form.handleSubmit((data) => {
      if (isContactStep) {
        // Final submission - update existing lead to completed status
        const finalContactData = { ...contactData, ...data };
        setContactData(finalContactData);
        
        // Single final submission - no need to track leadId since no intermediate saves
        console.log("Final form submission - creating single lead");
        submitLeadMutation.mutate({
          categoryId,
          formData,
          contactInfo: finalContactData,
          status: "new",
          priority: "medium"
        });
      } else {
        // Save current step data and move to next
        const updatedFormData = { ...formData, ...data };
        setFormData(updatedFormData);
        
        // Save progress both locally AND to database with deduplication
        const newStep = currentStep + 1;
        const progressData = {
          step: newStep,
          formData: updatedFormData,
          contactData,
          categoryId,
          timestamp: new Date().toISOString()
        };
        
        // Save locally
        localStorage.setItem(`form_progress_${categoryId}`, JSON.stringify(progressData));
        
        // Progress saved locally only - no database calls until final submission
        
        console.log("Progress saved locally");
        setCurrentStep(newStep);
        form.reset(); // Reset form for next step
      }
    })();
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const renderField = (field: LeadFormField) => {
    const commonProps = {
      id: field.fieldName,
      placeholder: field.placeholder || "",
    };

    switch (field.fieldType) {
      case "text":
      case "email":
      case "phone":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>{field.label}</Label>
            <Input
              {...commonProps}
              type={field.fieldType}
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
              {...commonProps}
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
            <Select onValueChange={(value) => form.setValue(field.fieldName, value)}>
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
              onValueChange={(value) => form.setValue(field.fieldName, value)}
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

      case "checkbox":
        return (
          <div key={field.id} className="space-y-2">
            <Label>{field.label}</Label>
            <div className="space-y-2">
              {(field.options || []).map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${field.fieldName}-${index}`}
                    onCheckedChange={(checked) => {
                      const currentValues = form.getValues(field.fieldName) || [];
                      if (checked) {
                        form.setValue(field.fieldName, [...currentValues, option]);
                      } else {
                        form.setValue(field.fieldName, currentValues.filter((v: string) => v !== option));
                      }
                    }}
                  />
                  <Label htmlFor={`${field.fieldName}-${index}`}>{option}</Label>
                </div>
              ))}
            </div>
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

  // Check if current step is valid
  const isCurrentStepValid = form.formState.isValid;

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
        <h3 className="text-lg font-semibold mb-4 text-center">
          {isContactStep ? "Contact Information" : `${categoryName} Details`}
        </h3>

        <div className="max-h-[40vh] overflow-y-auto">
          <form className="space-y-4">
          {isContactStep ? (
            // Contact information fields
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <User className="w-5 h-5 text-primary" />
                <span className="font-medium">Your Contact Details</span>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  {...form.register("name")}
                  data-testid="input-name"
                />
                {form.formState.errors.name && (
                  <p className="text-sm text-red-600">{form.formState.errors.name.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...form.register("email")}
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-red-600">{form.formState.errors.email.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  {...form.register("phone")}
                  data-testid="input-phone"
                />
                {form.formState.errors.phone && (
                  <p className="text-sm text-red-600">{form.formState.errors.phone.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="City, State or Postal Code"
                  {...form.register("location")}
                  data-testid="input-location"
                />
                {form.formState.errors.location && (
                  <p className="text-sm text-red-600">{form.formState.errors.location.message as string}</p>
                )}
              </div>
            </div>
          ) : (
            // Dynamic form fields based on category
            currentStepFields.map(renderField)
          )}
          </form>
        </div>

        {/* Validation Message */}
        {!isCurrentStepValid && Object.keys(form.formState.errors).length > 0 && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">
              Please fill in all required fields to continue.
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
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
              {isContactStep 
                ? submitLeadMutation.isPending 
                  ? "Submitting..." 
                  : "Get Quotes"
                : "Next"
              }
            </span>
            {isContactStep ? (
              <Check className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure that you want to leave?</AlertDialogTitle>
            <AlertDialogDescription>
              We're asking a few questions so we can find you the right pros, and send you quotes fast and free!
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowExitDialog(false)}>
              Continue
            </AlertDialogCancel>
            <AlertDialogAction onClick={onClose}>
              Quit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}