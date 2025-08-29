import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, ChevronRight, Check, Phone, Mail, MapPin, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface SimpleContactFormProps {
  categoryName: string;
  onClose: () => void;
  onComplete?: () => void;
}

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Phone number is required"),
  location: z.string().min(1, "Location is required"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const steps = [
  {
    id: "name",
    title: "What's your name?",
    subtitle: "We'll use this to personalize your experience",
    icon: User,
    field: "name" as keyof ContactFormData,
    type: "text",
    placeholder: "Enter your full name"
  },
  {
    id: "email",
    title: "What's your email address?",
    subtitle: "We'll send you quotes and updates here",
    icon: Mail,
    field: "email" as keyof ContactFormData,
    type: "email",
    placeholder: "Enter your email address"
  },
  {
    id: "phone",
    title: "What's your phone number?",
    subtitle: "Professionals may call to discuss your project",
    icon: Phone,
    field: "phone" as keyof ContactFormData,
    type: "tel",
    placeholder: "Enter your phone number"
  },
  {
    id: "location",
    title: "Where are you located?",
    subtitle: "We'll find professionals in your area",
    icon: MapPin,
    field: "location" as keyof ContactFormData,
    type: "text",
    placeholder: "Enter your city or postcode"
  }
];

export default function SimpleContactForm({ categoryName, onClose, onComplete }: SimpleContactFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    trigger
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange"
  });

  const watchedValues = watch();
  const currentStepData = steps[currentStep];

  const submitMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("/api/simple-leads", "POST", {
        ...data,
        serviceCategory: categoryName,
        source: "contact_form"
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your contact information has been submitted. We'll be in touch soon!",
      });
      onComplete?.();
      onClose();
    },
    onError: (error) => {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Error",
        description: "Failed to submit your information. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNext = async () => {
    const isValid = await trigger(currentStepData.field);
    if (isValid) {
      if (!hasStarted) setHasStarted(true);
      
      if (currentStep === steps.length - 1) {
        // Last step - submit the form
        handleSubmit((data) => {
          submitMutation.mutate(data);
        })();
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    if (hasStarted) {
      const confirmExit = window.confirm(
        "Are you sure you want to close? Your progress will be lost."
      );
      if (!confirmExit) return;
    }
    onClose();
  };

  const currentValue = watchedValues[currentStepData.field] || "";
  const isCurrentStepValid = currentValue.length > 0 && !errors[currentStepData.field];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center relative">
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            data-testid="button-close-form"
          >
            ×
          </button>
          <CardTitle className="text-xl font-semibold">
            Get quotes for {categoryName}
          </CardTitle>
          
          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Step {currentStep + 1} of {steps.length}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
              <currentStepData.icon className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold mb-2">{currentStepData.title}</h2>
            <p className="text-gray-600 text-sm">{currentStepData.subtitle}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor={currentStepData.field} className="text-sm font-medium">
              {currentStepData.title}
            </Label>
            <Input
              id={currentStepData.field}
              type={currentStepData.type}
              placeholder={currentStepData.placeholder}
              {...register(currentStepData.field)}
              className="text-center text-lg py-3"
              autoFocus
              data-testid={`input-${currentStepData.field}`}
            />
            {errors[currentStepData.field] && (
              <p className="text-red-500 text-sm text-center">
                {errors[currentStepData.field]?.message}
              </p>
            )}
          </div>

          <div className="flex justify-between pt-4">
            {currentStep > 0 ? (
              <Button
                variant="outline"
                onClick={handlePrevious}
                className="flex items-center gap-2"
                data-testid="button-previous"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
            ) : (
              <div />
            )}

            <Button
              onClick={handleNext}
              disabled={!isCurrentStepValid || submitMutation.isPending}
              className="flex items-center gap-2"
              data-testid="button-next"
            >
              {submitMutation.isPending ? (
                "Submitting..."
              ) : currentStep === steps.length - 1 ? (
                <>
                  Submit
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}