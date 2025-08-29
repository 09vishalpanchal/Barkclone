import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, CheckCircle, MapPin, User, Building } from "lucide-react";
import { Link } from "wouter";

// Form validation schemas
const step1Schema = z.object({
  serviceArea: z.enum(["nationwide", "local"]),
  postcode: z.string().optional(),
  serviceRadius: z.coerce.number().optional(),
});

const step2Schema = z.object({
  name: z.string().min(1, "Your name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().optional(),
  hasWebsite: z.boolean().default(false),
  companySize: z.enum(["self-employed", "2-10", "11-50", "51-200", "200+"]),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type FormData = Step1Data & Step2Data;

export default function JoinProfessional() {
  const [currentStep, setCurrentStep] = useState(1);
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const step1Form = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      serviceArea: "nationwide",
    },
  });

  const step2Form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      hasWebsite: false,
      companySize: "self-employed",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("/api/register-professional", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Thank you for joining! We'll review your application and get back to you soon.",
      });
      navigate("/");
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onStep1Submit = (data: Step1Data) => {
    setStep1Data(data);
    setCurrentStep(2);
  };

  const onStep2Submit = (data: Step2Data) => {
    if (!step1Data) return;
    
    const finalData: FormData = {
      ...step1Data,
      ...data,
    };
    
    submitMutation.mutate(finalData);
  };

  const renderStep1 = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <MapPin className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl">Where would you like to see leads from?</CardTitle>
        <p className="text-gray-600">Tell us the area you cover so we can show you leads for your location</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={step1Form.handleSubmit(onStep1Submit)} className="space-y-6">
          <RadioGroup
            value={step1Form.watch("serviceArea")}
            onValueChange={(value) => step1Form.setValue("serviceArea", value as "nationwide" | "local")}
          >
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <RadioGroupItem value="nationwide" id="nationwide" />
              <Label htmlFor="nationwide" className="flex-1 cursor-pointer">
                <div className="font-medium">I serve customers nationwide</div>
              </Label>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <RadioGroupItem value="local" id="local" />
              <Label htmlFor="local" className="flex-1 cursor-pointer">
                <div className="font-medium">I serve customers within</div>
              </Label>
            </div>
          </RadioGroup>

          {step1Form.watch("serviceArea") === "local" && (
            <div className="flex items-center space-x-4 ml-8">
              <div className="flex-1">
                <Input
                  type="number"
                  placeholder="30"
                  defaultValue="30"
                  {...step1Form.register("serviceRadius", { valueAsNumber: true })}
                  className="w-20"
                />
              </div>
              <span className="text-gray-600">miles from</span>
              <div className="flex-1">
                <Input
                  placeholder="Enter your postcode"
                  {...step1Form.register("postcode")}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center text-sm text-gray-500">
              <CheckCircle className="h-4 w-4 mr-2" />
              You can change your location at any time
            </div>
            <Button type="submit" className="px-8">
              Next
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  const renderStep2 = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <User className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl">Some details about you</CardTitle>
        <p className="text-gray-600">You're just a few steps away from viewing leads</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={step2Form.handleSubmit(onStep2Submit)} className="space-y-6">
          <div>
            <Label htmlFor="name">Your name</Label>
            <Input
              id="name"
              {...step2Form.register("name")}
              className="mt-1"
            />
            {step2Form.formState.errors.name && (
              <p className="text-sm text-red-500 mt-1">{step2Form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="companyName">Company name</Label>
            <Input
              id="companyName"
              {...step2Form.register("companyName")}
              className="mt-1"
              placeholder="If you aren't a business or don't have this information, you can leave this blank"
            />
          </div>

          <div>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              {...step2Form.register("email")}
              className="mt-1"
            />
            {step2Form.formState.errors.email && (
              <p className="text-sm text-red-500 mt-1">{step2Form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phoneNumber">Phone number</Label>
            <Input
              id="phoneNumber"
              {...step2Form.register("phoneNumber")}
              className="mt-1"
              placeholder="optional"
            />
          </div>

          <div>
            <Label>Does your company have a website?</Label>
            <RadioGroup
              value={step2Form.watch("hasWebsite") ? "yes" : "no"}
              onValueChange={(value) => step2Form.setValue("hasWebsite", value === "yes")}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="website-yes" />
                <Label htmlFor="website-yes">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="website-no" />
                <Label htmlFor="website-no">No</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label>Company size, employees</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                { value: "self-employed", label: "Self-employed, Sole trader" },
                { value: "2-10", label: "2-10" },
                { value: "11-50", label: "11-50" },
                { value: "51-200", label: "51-200" },
                { value: "200+", label: "200+" },
              ].map((option) => (
                <Badge
                  key={option.value}
                  variant={step2Form.watch("companySize") === option.value ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2"
                  onClick={() => step2Form.setValue("companySize", option.value as any)}
                >
                  {option.label}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrentStep(1)}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="px-8"
            >
              {submitMutation.isPending ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold text-gray-900">bark</span>
            </div>
          </Link>
          <div className="flex justify-center space-x-4 mb-6">
            <div className={`flex items-center ${currentStep >= 1 ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200'
              }`}>
                1
              </div>
              <span className="ml-2 hidden sm:inline">Location</span>
            </div>
            <div className="w-12 border-t-2 border-gray-300 mt-4"></div>
            <div className={`flex items-center ${currentStep >= 2 ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200'
              }`}>
                2
              </div>
              <span className="ml-2 hidden sm:inline">Details</span>
            </div>
          </div>
        </div>

        {/* Form Steps */}
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
      </div>
    </div>
  );
}