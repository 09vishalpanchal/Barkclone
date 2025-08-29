import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Check, ChevronLeft, ChevronRight, MapPin, Calendar, DollarSign, MessageCircle, Home as HomeIcon, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Service-specific form schemas
const webDesignSchema = z.object({
  projectType: z.enum(["new-website", "redesign", "maintenance", "ecommerce"]),
  budget: z.enum(["under-1000", "1000-5000", "5000-10000", "10000-plus"]),
  timeline: z.enum(["asap", "1-month", "3-months", "flexible"]),
  features: z.array(z.string()).min(1, "Select at least one feature"),
  description: z.string().min(10, "Please provide more details"),
  location: z.string().min(2, "Location is required"),
  contactInfo: z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    phone: z.string().min(10, "Valid phone number is required")
  })
});

const housecleaningSchema = z.object({
  serviceType: z.enum(["one-time", "weekly", "bi-weekly", "monthly"]),
  homeSize: z.enum(["studio", "1-bedroom", "2-bedroom", "3-bedroom", "4-plus-bedroom"]),
  specialRequests: z.array(z.string()),
  budget: z.enum(["under-100", "100-200", "200-400", "400-plus"]),
  timeline: z.enum(["asap", "this-week", "next-week", "flexible"]),
  description: z.string().min(10, "Please provide more details"),
  location: z.string().min(2, "Location is required"),
  contactInfo: z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    phone: z.string().min(10, "Valid phone number is required")
  })
});

const personalTrainingSchema = z.object({
  fitnessGoals: z.array(z.string()).min(1, "Select at least one goal"),
  experience: z.enum(["beginner", "intermediate", "advanced"]),
  sessionType: z.enum(["in-person", "virtual", "both"]),
  frequency: z.enum(["1-per-week", "2-per-week", "3-per-week", "4-plus-per-week"]),
  budget: z.enum(["under-50", "50-100", "100-150", "150-plus"]),
  timeline: z.enum(["asap", "this-week", "next-week", "this-month"]),
  description: z.string().min(10, "Please provide more details"),
  location: z.string().min(2, "Location is required"),
  contactInfo: z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    phone: z.string().min(10, "Valid phone number is required")
  })
});

interface MultistepQuoteFormProps {
  serviceName: string;
  serviceCategory: string;
  onSuccess?: () => void;
}

// Dynamic steps based on service type
const getStepsForService = (serviceCategory: string) => {
  const baseSteps = [
    { id: 1, name: "Project Type", icon: MessageCircle, field: "projectType" },
    { id: 2, name: "Budget", icon: DollarSign, field: "budget" },
    { id: 3, name: "Timeline", icon: Calendar, field: "timeline" },
    { id: 4, name: "Location", icon: MapPin, field: "location" },
    { id: 5, name: "Description", icon: MessageCircle, field: "description" },
    { id: 6, name: "Contact Info", icon: MessageCircle, field: "contact" }
  ];
  
  // Customize steps based on service
  if (serviceCategory.includes("web") || serviceCategory.includes("design")) {
    baseSteps[0] = { id: 1, name: "Project Type", icon: MessageCircle, field: "projectType" };
    baseSteps.splice(2, 0, { id: 3, name: "Features", icon: MessageCircle, field: "features" });
  } else if (serviceCategory.includes("cleaning")) {
    baseSteps[0] = { id: 1, name: "Service Type", icon: MessageCircle, field: "serviceType" };
    baseSteps.splice(1, 0, { id: 2, name: "Home Size", icon: MessageCircle, field: "homeSize" });
  }
  
  return baseSteps.map((step, index) => ({ ...step, id: index + 1 }));
};

export default function MultistepQuoteForm({ serviceName, serviceCategory, onSuccess }: MultistepQuoteFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const steps = getStepsForService(serviceCategory);

  // Choose schema based on service type
  const getSchema = () => {
    switch (serviceCategory) {
      case "web-design":
        return webDesignSchema;
      case "house-cleaning":
        return housecleaningSchema;
      case "personal-training":
        return personalTrainingSchema;
      default:
        return webDesignSchema; // Default fallback
    }
  };

  const form = useForm({
    resolver: zodResolver(getSchema()),
    defaultValues: {
      projectType: undefined,
      serviceType: undefined,
      fitnessGoals: [],
      features: [],
      specialRequests: [],
      description: "",
      location: "",
      contactInfo: {
        name: "",
        email: "",
        phone: ""
      }
    }
  });

  const mutation = useMutation({
    mutationFn: (data: any) => apiRequest("/api/quotes", "POST", data),
    onSuccess: () => {
      toast({
        title: "Quote request submitted!",
        description: "We'll connect you with up to 5 qualified professionals shortly.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
      onSuccess?.();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit quote request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    const quoteData = {
      serviceCategoryId: serviceCategory,
      description: data.description,
      location: data.location,
      budget: data.budget,
      timeline: data.timeline,
      ...data
    };
    mutation.mutate(quoteData);
  };

  const nextStep = async () => {
    const fields = getFieldsForStep(currentStep);
    const isValid = await form.trigger(fields);
    
    if (isValid) {
      setCurrentStep(Math.min(currentStep + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(Math.max(currentStep - 1, 1));
  };

  const getFieldsForStep = (step: number): string[] => {
    switch (step) {
      case 1:
        return serviceCategory === "web-design" 
          ? ["projectType", "features"] 
          : serviceCategory === "house-cleaning"
          ? ["serviceType", "homeSize"]
          : ["fitnessGoals", "experience"];
      case 2:
        return ["budget", "timeline"];
      case 3:
        return ["location"];
      case 4:
        return ["contactInfo.name", "contactInfo.email", "contactInfo.phone", "description"];
      default:
        return [];
    }
  };

  const renderStepContent = () => {
    const currentStepData = steps[currentStep - 1];
    if (!currentStepData) return null;

    switch (currentStepData.field) {
      case "projectType":
      case "serviceType":
        return renderProjectType();
      case "homeSize":
        return renderHomeSize();
      case "features":
        return renderFeatures();
      case "budget":
        return renderBudget();
      case "timeline":
        return renderTimeline();
      case "location":
        return renderLocation();
      case "description":
        return renderDescription();
      case "contact":
        return renderContactInfo();
      default:
        return null;
    }
  };

  const renderProjectType = () => {
    const isWebDesign = serviceName.toLowerCase().includes("web") || serviceName.toLowerCase().includes("design");
    const isCleaning = serviceName.toLowerCase().includes("clean");
    
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold">
            {isWebDesign ? "What type of project is this?" : 
             isCleaning ? "What type of cleaning service?" : 
             "What type of service do you need?"}
          </h3>
        </div>
        
        <RadioGroup 
          value={form.watch(isWebDesign ? "projectType" : "serviceType")} 
          onValueChange={(value) => form.setValue(isWebDesign ? "projectType" : "serviceType", value as any)}
          className="space-y-3"
        >
          {isWebDesign ? (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="new-website" id="new-website" />
                <Label htmlFor="new-website" className="flex-1 cursor-pointer">Brand new website</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="redesign" id="redesign" />
                <Label htmlFor="redesign" className="flex-1 cursor-pointer">Redesign existing website</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="maintenance" id="maintenance" />
                <Label htmlFor="maintenance" className="flex-1 cursor-pointer">Website maintenance/updates</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="ecommerce" id="ecommerce" />
                <Label htmlFor="ecommerce" className="flex-1 cursor-pointer">E-commerce website</Label>
              </div>
            </>
          ) : isCleaning ? (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="one-time" id="one-time" />
                <Label htmlFor="one-time" className="flex-1 cursor-pointer">One-time cleaning</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="weekly" id="weekly" />
                <Label htmlFor="weekly" className="flex-1 cursor-pointer">Weekly cleaning</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="bi-weekly" id="bi-weekly" />
                <Label htmlFor="bi-weekly" className="flex-1 cursor-pointer">Bi-weekly cleaning</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="monthly" id="monthly" />
                <Label htmlFor="monthly" className="flex-1 cursor-pointer">Monthly cleaning</Label>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="consultation" id="consultation" />
                <Label htmlFor="consultation" className="flex-1 cursor-pointer">Initial consultation</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="project-based" id="project-based" />
                <Label htmlFor="project-based" className="flex-1 cursor-pointer">Project-based work</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="ongoing" id="ongoing" />
                <Label htmlFor="ongoing" className="flex-1 cursor-pointer">Ongoing service</Label>
              </div>
            </>
          )}
        </RadioGroup>
      </div>
    );
  };

  const renderHomeSize = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <HomeIcon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">What's the size of your home?</h3>
      </div>
      
      <RadioGroup 
        value={form.watch("homeSize")} 
        onValueChange={(value) => form.setValue("homeSize", value as any)}
        className="space-y-3"
      >
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="studio" id="studio" />
          <Label htmlFor="studio" className="flex-1 cursor-pointer">Studio apartment</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="1-bedroom" id="1-bedroom" />
          <Label htmlFor="1-bedroom" className="flex-1 cursor-pointer">1 bedroom</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="2-bedroom" id="2-bedroom" />
          <Label htmlFor="2-bedroom" className="flex-1 cursor-pointer">2 bedroom</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="3-bedroom" id="3-bedroom" />
          <Label htmlFor="3-bedroom" className="flex-1 cursor-pointer">3 bedroom</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="4-plus-bedroom" id="4-plus-bedroom" />
          <Label htmlFor="4-plus-bedroom" className="flex-1 cursor-pointer">4+ bedrooms</Label>
        </div>
      </RadioGroup>
    </div>
  );

  const renderFeatures = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">What features do you need?</h3>
      </div>
      
      <div className="space-y-3">
        {["Responsive Design", "SEO Optimization", "Contact Forms", "Blog", "Gallery", "Online Store", "Custom CMS", "Third-party Integrations"].map((feature) => (
          <div key={feature} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
            <Checkbox
              id={feature}
              checked={form.watch("features")?.includes(feature)}
              onCheckedChange={(checked) => {
                const current = form.watch("features") || [];
                if (checked) {
                  form.setValue("features", [...current, feature]);
                } else {
                  form.setValue("features", current.filter(f => f !== feature));
                }
              }}
            />
            <Label htmlFor={feature} className="flex-1 cursor-pointer">{feature}</Label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBudget = () => {
    const isWebDesign = serviceName.toLowerCase().includes("web") || serviceName.toLowerCase().includes("design");
    const isCleaning = serviceName.toLowerCase().includes("clean");
    
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-semibold">What's your budget range?</h3>
        </div>
        
        <RadioGroup 
          value={form.watch("budget")} 
          onValueChange={(value) => form.setValue("budget", value as any)}
          className="space-y-3"
        >
          {isWebDesign ? (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="under-1000" id="under-1000" />
                <Label htmlFor="under-1000" className="flex-1 cursor-pointer">Under $1,000</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="1000-5000" id="1000-5000" />
                <Label htmlFor="1000-5000" className="flex-1 cursor-pointer">$1,000 - $5,000</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="5000-10000" id="5000-10000" />
                <Label htmlFor="5000-10000" className="flex-1 cursor-pointer">$5,000 - $10,000</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="10000-plus" id="10000-plus" />
                <Label htmlFor="10000-plus" className="flex-1 cursor-pointer">$10,000+</Label>
              </div>
            </>
          ) : isCleaning ? (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="under-100" id="under-100" />
                <Label htmlFor="under-100" className="flex-1 cursor-pointer">Under $100</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="100-200" id="100-200" />
                <Label htmlFor="100-200" className="flex-1 cursor-pointer">$100 - $200</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="200-400" id="200-400" />
                <Label htmlFor="200-400" className="flex-1 cursor-pointer">$200 - $400</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="400-plus" id="400-plus" />
                <Label htmlFor="400-plus" className="flex-1 cursor-pointer">$400+</Label>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="under-50" id="under-50" />
                <Label htmlFor="under-50" className="flex-1 cursor-pointer">Under $50/session</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="50-100" id="50-100" />
                <Label htmlFor="50-100">$50 - $100/session</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="100-150" id="100-150" />
                <Label htmlFor="100-150">$100 - $150/session</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="150-plus" id="150-plus" />
                <Label htmlFor="150-plus">$150+/session</Label>
              </div>
            </>
          )}
        </RadioGroup>
      </div>
    );
  };

  const renderTimeline = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">When do you need this completed?</h3>
      </div>
      
      <RadioGroup 
        value={form.watch("timeline")} 
        onValueChange={(value) => form.setValue("timeline", value as any)}
        className="space-y-3"
      >
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="asap" id="asap" />
          <Label htmlFor="asap" className="flex-1 cursor-pointer">ASAP</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="this-week" id="this-week" />
          <Label htmlFor="this-week" className="flex-1 cursor-pointer">This week</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="next-week" id="next-week" />
          <Label htmlFor="next-week" className="flex-1 cursor-pointer">Next week</Label>
        </div>
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
          <RadioGroupItem value="flexible" id="flexible" />
          <Label htmlFor="flexible" className="flex-1 cursor-pointer">I'm flexible</Label>
        </div>
      </RadioGroup>
    </div>
  );

  const renderDescription = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Tell us more about your project</h3>
        <p className="text-gray-600 mt-2">The more details you provide, the better we can match you with the right professionals.</p>
      </div>
      
      <div>
        <Textarea
          placeholder="Please provide more details about your project, timeline, special requirements, or any other relevant information..."
          {...form.register("description")}
          className="min-h-32 text-base"
          data-testid="textarea-description"
        />
        {form.formState.errors.description && (
          <p className="text-sm text-red-600 mt-1">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>
    </div>
  );

  const renderLocation = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Where do you need this service?</h3>
      </div>
      
      <div>
        <Input
          placeholder="Enter your city and state (e.g., London, UK or New York, NY)"
          {...form.register("location")}
          className="text-base h-12"
          data-testid="input-location"
        />
        {form.formState.errors.location && (
          <p className="text-sm text-red-600 mt-1">
            {form.formState.errors.location.message}
          </p>
        )}
      </div>
    </div>
  );

  const renderContactInfo = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Almost done! How can we contact you?</h3>
        <p className="text-gray-600 mt-2">We'll use this information to connect you with qualified professionals.</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Input
            placeholder="Full Name"
            {...form.register("contactInfo.name")}
            className="text-base h-12"
            data-testid="input-name"
          />
          {form.formState.errors.contactInfo?.name && (
            <p className="text-sm text-red-600 mt-1">
              {form.formState.errors.contactInfo.name.message}
            </p>
          )}
        </div>

        <div>
          <Input
            type="email"
            placeholder="Email Address"
            {...form.register("contactInfo.email")}
            className="text-base h-12"
            data-testid="input-email"
          />
          {form.formState.errors.contactInfo?.email && (
            <p className="text-sm text-red-600 mt-1">
              {form.formState.errors.contactInfo.email.message}
            </p>
          )}
        </div>

        <div>
          <Input
            type="tel"
            placeholder="Phone Number"
            {...form.register("contactInfo.phone")}
            className="text-base h-12"
            data-testid="input-phone"
          />
          {form.formState.errors.contactInfo?.phone && (
            <p className="text-sm text-red-600 mt-1">
              {form.formState.errors.contactInfo.phone.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;
            
            return (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    isCompleted
                      ? "bg-primary text-white border-primary"
                      : isCurrent
                      ? "border-primary text-primary bg-white"
                      : "border-gray-300 text-gray-400 bg-white"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <StepIcon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={`text-xs mt-2 text-center ${
                    isCurrent ? "text-primary font-medium" : "text-gray-500"
                  }`}
                >
                  {step.name}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div
            className="multistep-progress h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="min-h-96">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center"
            data-testid="button-prev"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentStep < steps.length ? (
            <Button
              type="button"
              onClick={nextStep}
              className="flex items-center"
              data-testid="button-next"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={mutation.isPending}
              className="flex items-center"
              data-testid="button-submit"
            >
              {mutation.isPending ? "Submitting..." : "Get My Quotes"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}