import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, ChevronRight, Check, User, Mail, Phone, MapPin, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { LeadFormField } from "@shared/schema";

interface AdvancedQuoteFormProps {
  categoryId: string;
  categoryName: string;
  onClose: () => void;
  onComplete?: (leadId: string) => void;
}

// Enhanced LeadFormField type with conditional logic
interface EnhancedFormField extends LeadFormField {
  rules?: Array<{
    condition: string;
    action: 'show_question' | 'hide_question' | 'append_question';
    target: string;
    value?: string;
  }>;
  isConditional?: boolean;
  labelExtra?: string;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    customMessage?: string;
  };
}

// Form Engine for handling conditional logic
class FormEngine {
  static processRules(currentAnswers: Record<string, any>, allFields: EnhancedFormField[]): string[] {
    const visibleFields: string[] = [];
    const fieldsWithRules = allFields.filter(field => field.rules && field.rules.length > 0);
    
    fieldsWithRules.forEach(field => {
      field.rules?.forEach(rule => {
        const fieldValue = currentAnswers[field.fieldName];
        const conditionMet = this.evaluateCondition(fieldValue, rule.condition, rule.value);
        
        if (conditionMet) {
          if (rule.action === 'show_question' || rule.action === 'append_question') {
            if (!visibleFields.includes(rule.target)) {
              visibleFields.push(rule.target);
            }
          }
          if (rule.action === 'hide_question') {
            const index = visibleFields.indexOf(rule.target);
            if (index > -1) {
              visibleFields.splice(index, 1);
            }
          }
        }
      });
    });
    
    return visibleFields;
  }
  
  static evaluateCondition(fieldValue: any, condition: string, ruleValue?: string): boolean {
    if (ruleValue) {
      return fieldValue === ruleValue;
    }
    return fieldValue === condition;
  }
  
  static getVisibleFields(currentAnswers: Record<string, any>, allFields: EnhancedFormField[]): EnhancedFormField[] {
    const conditionallyVisible = this.processRules(currentAnswers, allFields);
    
    return allFields.filter(field => {
      // Always show non-conditional fields
      if (!field.isConditional) return true;
      
      // Show conditional fields only if rules make them visible
      return conditionallyVisible.includes(field.fieldName);
    });
  }
  
  static calculateSmartProgress(currentAnswers: Record<string, any>, totalPossibleFields: number, currentStep: number, totalSteps: number): number {
    const answeredCount = Object.keys(currentAnswers).length;
    const stepProgress = (currentStep / totalSteps) * 60; // 60% weight for step progression
    const answerProgress = (answeredCount / Math.max(totalPossibleFields, 1)) * 40; // 40% weight for answers
    return Math.min(100, Math.round(stepProgress + answerProgress));
  }
}

export default function AdvancedQuoteForm({ categoryId, categoryName, onClose, onComplete }: AdvancedQuoteFormProps) {
  const [currentStep, setCurrentStep] = useState(() => {
    const saved = localStorage.getItem(`advanced_form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).step || 0 : 0;
  });
  
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    const saved = localStorage.getItem(`advanced_form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).formData || {} : {};
  });
  
  const [contactData, setContactData] = useState(() => {
    const saved = localStorage.getItem(`advanced_form_progress_${categoryId}`);
    return saved ? JSON.parse(saved).contactData || {
      name: "", email: "", phone: "", location: ""
    } : { name: "", email: "", phone: "", location: "" };
  });
  
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Check if user has made progress
  const hasProgress = currentStep > 0 || Object.keys(formData).length > 0 || 
    contactData.name || contactData.email || contactData.phone || contactData.location;
  
  // Fetch enhanced form fields with rules
  const { data: rawFormFields = [], isLoading } = useQuery<EnhancedFormField[]>({
    queryKey: ["/api/categories", categoryId, "advanced-form-fields"],
    enabled: !!categoryId,
  });
  
  // Process visible fields based on current answers
  const visibleFields = useMemo(() => {
    return FormEngine.getVisibleFields(formData, rawFormFields);
  }, [formData, rawFormFields]);
  
  // Group fields by step
  const fieldsByStep = useMemo(() => {
    const grouped: Record<number, EnhancedFormField[]> = {};
    visibleFields.forEach(field => {
      const step = field.stepNumber || 1;
      if (!grouped[step]) grouped[step] = [];
      grouped[step].push(field);
    });
    
    // Sort fields within each step by orderIndex
    Object.keys(grouped).forEach(step => {
      grouped[parseInt(step)].sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
    });
    
    return grouped;
  }, [visibleFields]);
  
  const maxSteps = Math.max(...Object.keys(fieldsByStep).map(k => parseInt(k)), 0);
  const currentStepFields = fieldsByStep[currentStep + 1] || [];
  const totalSteps = maxSteps + 1; // +1 for contact step
  const isContactStep = currentStep >= maxSteps;
  
  // Calculate smart progress
  const progress = FormEngine.calculateSmartProgress(
    { ...formData, ...contactData }, 
    rawFormFields.length + 4, // +4 for contact fields
    currentStep, 
    totalSteps
  );
  
  // Dynamic form validation schema
  const createStepSchema = () => {
    if (isContactStep) {
      return z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Please enter a valid email"),
        phone: z.string().min(1, "Phone number is required"),
        location: z.string().min(1, "Location is required")
      });
    }
    
    const stepSchema: Record<string, any> = {};
    currentStepFields.forEach(field => {
      let validator: any;
      
      switch (field.fieldType) {
        case "email":
          validator = z.string().email("Please enter a valid email");
          break;
        case "phone":
          validator = z.string();
          break;
        case "select":
        case "radio":
          validator = z.string();
          break;
        case "checkbox":
          validator = z.array(z.string());
          break;
        case "postcode":
          validator = z.string().regex(
            /^[A-Z]{1,2}[0-9]{1,2}[A-Z]?\s?[0-9][A-Z]{2}$/i, 
            "Please enter a valid postcode"
          );
          break;
        default:
          validator = z.string();
      }
      
      // Apply custom validation rules
      if (field.validation) {
        if (field.validation.minLength) {
          validator = validator.min(field.validation.minLength, field.validation.customMessage || `Minimum ${field.validation.minLength} characters required`);
        }
        if (field.validation.maxLength) {
          validator = validator.max(field.validation.maxLength);
        }
        if (field.validation.pattern) {
          validator = validator.regex(new RegExp(field.validation.pattern), field.validation.customMessage || "Invalid format");
        }
      }
      
      if (field.required) {
        validator = field.fieldType === 'checkbox' 
          ? validator.min(1, `${field.label} is required`)
          : validator.min(1, `${field.label} is required`);
      }
      
      stepSchema[field.fieldName] = validator;
    });
    
    return z.object(stepSchema);
  };
  
  const form = useForm({
    resolver: zodResolver(createStepSchema()),
    defaultValues: isContactStep ? contactData : {},
    mode: "onChange"
  });
  
  // Reset form when step changes
  useEffect(() => {
    if (isContactStep) {
      form.reset(contactData);
    } else {
      const stepDefaults: Record<string, any> = {};
      currentStepFields.forEach(field => {
        stepDefaults[field.fieldName] = formData[field.fieldName] || 
          (field.fieldType === 'checkbox' ? [] : "");
      });
      form.reset(stepDefaults);
    }
  }, [currentStep, currentStepFields, isContactStep, contactData, formData, form]);
  
  // Submit lead mutation
  const submitLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("/api/leads", "POST", {
        categoryId,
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
      localStorage.removeItem(`advanced_form_progress_${categoryId}`);
      onComplete?.(data.id);
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });
  
  const handleNext = () => {
    form.handleSubmit((data) => {
      if (isContactStep) {
        // Final submission
        const finalContactData = { ...contactData, ...data };
        setContactData(finalContactData);
        setIsSubmitting(true);
        
        submitLeadMutation.mutate({
          categoryId,
          formData,
          contactInfo: finalContactData,
          status: "new",
          priority: "medium"
        });
      } else {
        // Save current step and move to next
        const updatedFormData = { ...formData, ...data };
        setFormData(updatedFormData);
        
        // Save progress locally
        const progressData = {
          step: currentStep + 1,
          formData: updatedFormData,
          contactData,
          categoryId,
          timestamp: new Date().toISOString()
        };
        localStorage.setItem(`advanced_form_progress_${categoryId}`, JSON.stringify(progressData));
        
        setCurrentStep(prev => prev + 1);
        form.reset();
      }
    })();
  };
  
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };
  
  const handleClose = () => {
    if (hasProgress) {
      setShowExitDialog(true);
    } else {
      onClose();
    }
  };
  
  // Render enhanced form field with conditional logic support
  const renderField = (field: EnhancedFormField) => {
    const commonProps = {
      id: field.fieldName,
      placeholder: field.placeholder || "",
    };
    
    const fieldError = form.formState.errors[field.fieldName];
    
    switch (field.fieldType) {
      case "text":
      case "email":
      case "phone":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName} className="flex items-center space-x-2">
              <span>{field.label}</span>
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <Input
              {...commonProps}
              type={field.fieldType}
              {...form.register(field.fieldName)}
              data-testid={`input-${field.fieldName}`}
              className={fieldError ? "border-red-500" : ""}
            />
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
            )}
          </div>
        );
        
      case "postcode":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName} className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{field.label}</span>
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <Input
              {...commonProps}
              type="text"
              {...form.register(field.fieldName)}
              data-testid={`input-postcode-${field.fieldName}`}
              className={fieldError ? "border-red-500" : ""}
            />
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
            )}
          </div>
        );
        
      case "textarea":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <Textarea
              {...commonProps}
              {...form.register(field.fieldName)}
              rows={3}
              data-testid={`textarea-${field.fieldName}`}
              className={fieldError ? "border-red-500" : ""}
            />
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
            )}
          </div>
        );
        
      case "select":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.fieldName}>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <Select onValueChange={(value) => form.setValue(field.fieldName, value)}>
              <SelectTrigger data-testid={`select-${field.fieldName}`} className={fieldError ? "border-red-500" : ""}>
                <SelectValue placeholder="Please select an option" />
              </SelectTrigger>
              <SelectContent>
                {(field.options || []).map((option, index) => (
                  <SelectItem key={index} value={typeof option === 'string' ? option : option.id}>
                    {typeof option === 'string' ? option : option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
            )}
          </div>
        );
        
      case "radio":
        return (
          <div key={field.id} className="space-y-3">
            <Label>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <RadioGroup
              onValueChange={(value) => form.setValue(field.fieldName, value)}
              data-testid={`radio-group-${field.fieldName}`}
            >
              {(field.options || []).map((option, index) => {
                const optionValue = typeof option === 'string' ? option : option.id;
                const optionLabel = typeof option === 'string' ? option : option.label;
                return (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={optionValue} id={`${field.fieldName}-${index}`} />
                    <Label htmlFor={`${field.fieldName}-${index}`}>{optionLabel}</Label>
                  </div>
                );
              })}
            </RadioGroup>
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
            )}
          </div>
        );
        
      case "checkbox":
        return (
          <div key={field.id} className="space-y-3">
            <Label>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </Label>
            {field.labelExtra && (
              <p className="text-sm text-gray-500">{field.labelExtra}</p>
            )}
            <div className="space-y-2">
              {(field.options || []).map((option, index) => {
                const optionValue = typeof option === 'string' ? option : option.id;
                const optionLabel = typeof option === 'string' ? option : option.label;
                return (
                  <div key={index} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${field.fieldName}-${index}`}
                      onCheckedChange={(checked) => {
                        const currentValues = form.getValues(field.fieldName) || [];
                        if (checked) {
                          form.setValue(field.fieldName, [...currentValues, optionValue]);
                        } else {
                          form.setValue(field.fieldName, currentValues.filter((v: string) => v !== optionValue));
                        }
                      }}
                    />
                    <Label htmlFor={`${field.fieldName}-${index}`}>{optionLabel}</Label>
                  </div>
                );
              })}
            </div>
            {fieldError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{fieldError.message as string}</span>
              </div>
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
        <p className="mt-2 text-gray-600">Loading enhanced form...</p>
      </div>
    );
  }
  
  return (
    <div className="w-full max-h-[70vh] overflow-hidden">
      {/* Enhanced Progress Bar with Smart Calculation */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {progress}% Complete
            </Badge>
            <span className="text-xs text-gray-500">
              Smart Progress
            </span>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Form Content with Enhanced Features */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-lg font-semibold mb-4 text-center">
          {isContactStep ? "Your Contact Details" : `${categoryName} - Step ${currentStep + 1}`}
        </h3>

        <div className="max-h-[40vh] overflow-y-auto">
          <form className="space-y-6">
            {isContactStep ? (
              // Contact information fields
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <User className="w-5 h-5 text-primary" />
                  <span className="font-medium">Get Your Quotes</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      {...form.register("name")}
                      data-testid="input-name"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      data-testid="input-email"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...form.register("phone")}
                      data-testid="input-phone"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      type="text"
                      {...form.register("location")}
                      data-testid="input-location"
                      placeholder="City, postcode or address"
                    />
                  </div>
                </div>
              </div>
            ) : (
              // Dynamic form fields with conditional logic
              <div className="space-y-6">
                {currentStepFields.map(renderField)}
              </div>
            )}
          </form>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6 pt-4 border-t">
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
            disabled={isSubmitting || !form.formState.isValid}
            className="flex items-center space-x-2"
            data-testid="button-next"
          >
            <span>
              {isContactStep 
                ? isSubmitting 
                  ? "Getting Quotes..." 
                  : "Get My Quotes"
                : "Continue"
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
      
      {/* Enhanced Exit Confirmation Dialog */}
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