import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, CheckCircle, MapPin, User, Building, Search, Home, Paintbrush, Camera, Hammer, Users, Wrench, Sparkles, Shield, Building2, Target, Award, TrendingUp, Clock, Phone, Mail, Play, Star } from "lucide-react";
import { Link } from "wouter";

// Form validation schemas
const serviceSelectionSchema = z.object({
  selectedService: z.string().min(1, "Please select a service"),
});

const step2Schema = z.object({
  serviceArea: z.enum(["nationwide", "local"]),
  postcode: z.string().optional(),
  serviceRadius: z.coerce.number().optional(),
});

const step3Schema = z.object({
  name: z.string().min(1, "Your name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().optional(),
  hasWebsite: z.boolean().default(false),
  companySize: z.enum(["self-employed", "2-10", "11-50", "51-200", "200+"]),
});

const step4Schema = z.object({
  additionalServices: z.array(z.string()).default([]),
});

type ServiceSelectionData = z.infer<typeof serviceSelectionSchema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;
type Step4Data = z.infer<typeof step4Schema>;
type FormData = ServiceSelectionData & Step2Data & Step3Data & Step4Data;

export default function JoinProfessional() {
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceSelectionData, setServiceSelectionData] = useState<ServiceSelectionData | null>(null);
  const [step2Data, setStep2Data] = useState<Step2Data | null>(null);
  const [step3Data, setStep3Data] = useState<Step3Data | null>(null);
  const [, navigate] = useLocation();
  const { toast } = useToast();

  // Fetch categories for service selection
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const serviceForm = useForm<ServiceSelectionData>({
    resolver: zodResolver(serviceSelectionSchema),
    defaultValues: {
      selectedService: "",
    },
  });

  const step2Form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      serviceArea: "nationwide",
    },
  });

  const step3Form = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      hasWebsite: false,
      companySize: "self-employed",
    },
  });

  const step4Form = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      additionalServices: [],
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      // Generate random password
      const password = Math.random().toString(36).slice(-10) + Math.random().toString(36).slice(-10).toUpperCase();
      
      const registrationData = {
        ...data,
        password,
        // Store the selected service
        services: data.selectedService,
        additionalServices: data.additionalServices.join(', '),
      };

      return apiRequest("/api/register-professional", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      });
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Thank you for joining! We'll review your application and get back to you soon. Check your email for login details.",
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

  const onServiceSelectionSubmit = (data: ServiceSelectionData) => {
    setServiceSelectionData(data);
    setCurrentStep(2);
  };

  const onStep2Submit = (data: Step2Data) => {
    setStep2Data(data);
    setCurrentStep(3);
  };

  const onStep3Submit = (data: Step3Data) => {
    setStep3Data(data);
    setCurrentStep(4);
  };

  const onStep4Submit = (data: Step4Data) => {
    if (!serviceSelectionData || !step2Data || !step3Data) return;
    
    const finalData: FormData = {
      ...serviceSelectionData,
      ...step2Data,
      ...step3Data,
      ...data,
    };
    
    submitMutation.mutate(finalData);
  };

  // Popular services with icons
  const popularServices = [
    { name: "House Cleaning", icon: Home },
    { name: "Life Coaching", icon: Users },
    { name: "Web Design", icon: Paintbrush },
    { name: "General Photography", icon: Camera },
    { name: "Web Development", icon: Building2 },
    { name: "Social Media Marketing", icon: Sparkles },
    { name: "Graphic Design", icon: Paintbrush },
    { name: "Bookkeeping Services", icon: Building },
    { name: "General Builders", icon: Hammer },
    { name: "Personal Trainers", icon: Users },
    { name: "Gardening", icon: Sparkles },
    { name: "Commercial & Office Cleaning", icon: Building },
  ];

  // Get subcategories for autocomplete
  const subcategories = categories.filter(cat => cat.parentId !== null);
  
  // Filter subcategories based on search query
  const filteredSubcategories = subcategories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 10); // Limit to 10 results

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.search-container')) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDropdown]);

  const renderServiceSelection = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Service Selection */}
          <div className="bg-white p-8 rounded-lg shadow-sm border">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Secure jobs and grow your business
            </h1>
            <p className="text-gray-600 mb-8">
              1000's of local and remote clients are already waiting for your services
            </p>

            <form onSubmit={serviceForm.handleSubmit(onServiceSelectionSubmit)} className="space-y-6">
              <div>
                <Label htmlFor="service-search" className="text-sm font-medium text-gray-700">
                  What service do you provide?
                </Label>
                <div className="mt-2 relative search-container">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    id="service-search"
                    placeholder="e.g. Web Design, Photography, Cleaning..."
                    className="pl-10 py-3 text-lg"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowDropdown(e.target.value.length > 0);
                    }}
                    onFocus={() => setShowDropdown(searchQuery.length > 0)}
                    data-testid="input-service-search"
                  />
                  
                  {/* Autocomplete Dropdown */}
                  {showDropdown && filteredSubcategories.length > 0 && (
                    <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-60 overflow-y-auto">
                      {filteredSubcategories.map((subcategory) => (
                        <div
                          key={subcategory.id}
                          className="px-4 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          onClick={() => {
                            serviceForm.setValue("selectedService", subcategory.name);
                            setSearchQuery(subcategory.name);
                            setShowDropdown(false);
                          }}
                        >
                          <div className="font-medium text-gray-900">{subcategory.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-4">Popular services</h3>
                <div className="grid grid-cols-1 gap-3">
                  {popularServices.map((service, index) => {
                    const IconComponent = service.icon;
                    const isSelected = serviceForm.watch("selectedService") === service.name;
                    
                    return (
                      <div
                        key={index}
                        className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                          isSelected 
                            ? "border-blue-500 bg-blue-50" 
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => {
                          serviceForm.setValue("selectedService", service.name);
                          setSearchQuery(service.name);
                          setShowDropdown(false);
                        }}
                        data-testid={`service-option-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className="mr-3 p-2 bg-gray-100 rounded-lg">
                          <IconComponent className="h-5 w-5 text-gray-600" />
                        </div>
                        <span className="flex-1 text-gray-900">{service.name}</span>
                        {isSelected && (
                          <CheckCircle className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full py-3 text-lg bg-blue-600 hover:bg-blue-700"
                disabled={!serviceForm.watch("selectedService")}
                data-testid="button-get-started"
              >
                Get started
              </Button>

              {serviceForm.formState.errors.selectedService && (
                <p className="text-red-500 text-sm">
                  {serviceForm.formState.errors.selectedService.message}
                </p>
              )}
            </form>
          </div>

          {/* Right Column - Trust Indicators */}
          <div className="hidden lg:block">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional working"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Bark is rated</p>
                      <p className="font-bold text-lg">Great</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className="w-4 h-4 bg-green-500 rounded-sm"></div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-gray-600" />
                      <span className="text-xs text-gray-600">Trustpilot</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      TrustScore 4.1 | 163,718 reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <MapPin className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl">Where would you like to see leads from?</CardTitle>
        <p className="text-gray-600">Tell us the area you cover so we can show you leads for your location</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={step2Form.handleSubmit(onStep2Submit)} className="space-y-6">
          <RadioGroup
            value={step2Form.watch("serviceArea")}
            onValueChange={(value) => step2Form.setValue("serviceArea", value as "nationwide" | "local")}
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

          {step2Form.watch("serviceArea") === "local" && (
            <div className="flex items-center space-x-4 ml-8">
              <div className="flex-1">
                <Input
                  type="number"
                  placeholder="30"
                  defaultValue="30"
                  {...step2Form.register("serviceRadius", { valueAsNumber: true })}
                  className="w-20"
                />
              </div>
              <span className="text-gray-600">miles from</span>
              <div className="flex-1">
                <Input
                  placeholder="Enter your postcode"
                  {...step2Form.register("postcode")}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setCurrentStep(1)}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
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

  const renderStep3 = () => (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <User className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl">Some details about you</CardTitle>
        <p className="text-gray-600">You're just a few steps away from viewing leads</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={step3Form.handleSubmit(onStep3Submit)} className="space-y-6">
          <div>
            <Label htmlFor="name">Your name</Label>
            <Input
              id="name"
              {...step3Form.register("name")}
              className="mt-1"
              data-testid="input-name"
            />
            {step3Form.formState.errors.name && (
              <p className="text-sm text-red-500 mt-1">{step3Form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="companyName">Company name</Label>
            <Input
              id="companyName"
              {...step3Form.register("companyName")}
              className="mt-1"
              placeholder="If you aren't a business or don't have this information, you can leave this blank"
              data-testid="input-company-name"
            />
          </div>

          <div>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              {...step3Form.register("email")}
              className="mt-1"
              data-testid="input-email"
            />
            {step3Form.formState.errors.email && (
              <p className="text-sm text-red-500 mt-1">{step3Form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phoneNumber">Phone number</Label>
            <Input
              id="phoneNumber"
              type="tel"
              {...step3Form.register("phoneNumber")}
              className="mt-1"
              placeholder="Optional"
              data-testid="input-phone"
            />
          </div>

          <div>
            <Label>Do you have a website?</Label>
            <RadioGroup
              value={step3Form.watch("hasWebsite") ? "yes" : "no"}
              onValueChange={(value) => step3Form.setValue("hasWebsite", value === "yes")}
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
            <Label htmlFor="companySize">Company size</Label>
            <RadioGroup
              value={step3Form.watch("companySize")}
              onValueChange={(value) => step3Form.setValue("companySize", value as any)}
              className="mt-2 space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="self-employed" id="self-employed" />
                <Label htmlFor="self-employed">Self-employed</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="2-10" id="2-10" />
                <Label htmlFor="2-10">2-10 employees</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="11-50" id="11-50" />
                <Label htmlFor="11-50">11-50 employees</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="51-200" id="51-200" />
                <Label htmlFor="51-200">51-200 employees</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="200+" id="200+" />
                <Label htmlFor="200+">200+ employees</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-center justify-between pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setCurrentStep(2)}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button 
              type="submit" 
              className="px-8"
              data-testid="button-next-step3"
            >
              Next
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  const renderStep4 = () => {
    // Get suggested services based on primary services selected
    const suggestedServices = [
      "Counselling", "Web Development", "Graphic Design", "Social Media Marketing", 
      "Photography", "Video Production", "Content Writing", "Business Consulting",
      "Digital Marketing", "SEO Services", "Branding", "Training & Workshops"
    ].filter(service => service !== serviceSelectionData?.selectedService);

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Maximise your leads</CardTitle>
          <p className="text-gray-600">Add other services you can provide</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={step4Form.handleSubmit(onStep4Submit)} className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">You've signed up for</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-gray-200 text-gray-800">
                  {serviceSelectionData?.selectedService}
                </Badge>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-700">We will also show you leads from</p>
                <Button
                  type="button"
                  variant="link"
                  className="text-blue-600 p-0 h-auto text-sm"
                  onClick={() => {
                    // Toggle all suggested services
                    const currentServices = step4Form.getValues("additionalServices");
                    const allSelected = suggestedServices.every(service => 
                      currentServices.includes(service)
                    );
                    
                    if (allSelected) {
                      step4Form.setValue("additionalServices", []);
                    } else {
                      step4Form.setValue("additionalServices", [...suggestedServices]);
                    }
                  }}
                >
                  Restore suggested categories
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {step4Form.watch("additionalServices").map((service, index) => (
                  <Badge 
                    key={index} 
                    variant="default" 
                    className="bg-gray-800 text-white cursor-pointer"
                    onClick={() => {
                      const currentServices = step4Form.getValues("additionalServices");
                      const newServices = currentServices.filter(s => s !== service);
                      step4Form.setValue("additionalServices", newServices);
                    }}
                  >
                    {service} ×
                  </Badge>
                ))}
              </div>

              <div className="relative mb-6">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search for more services..."
                  className="pl-10"
                  data-testid="input-additional-services-search"
                />
              </div>

              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">252</div>
                <div className="text-sm text-gray-600 mb-4">current available leads</div>
                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  disabled={submitMutation.isPending}
                  data-testid="button-see-leads"
                >
                  {submitMutation.isPending ? "Creating Account..." : "See leads"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            {currentStep > 1 && (
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Step {currentStep} of 4</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`w-2 h-2 rounded-full ${
                        step <= currentStep ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Show beautiful sections only on first step, then show form steps */}
      {currentStep === 1 ? (
        <div>
          {/* Hero Section */}
          {renderServiceSelection()}
          
          {/* Features Section */}
          <div className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                    <Target className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Get quality leads</h3>
                  <ul className="text-gray-600 space-y-2 text-left">
                    <li>• View leads locally or nationwide</li>
                    <li>• Review leads for free</li>
                    <li>• Get leads sent to you in real time</li>
                  </ul>
                  <Button variant="link" className="text-blue-600 mt-4 p-0">
                    How it works
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4">
                    <Award className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Win new clients</h3>
                  <ul className="text-gray-600 space-y-2 text-left">
                    <li>• Pick the best leads for your business</li>
                    <li>• Unlock verified contact details</li>
                    <li>• Call or email them to win the job</li>
                  </ul>
                  <Button variant="link" className="text-blue-600 mt-4 p-0">
                    See an example lead
                  </Button>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Grow your business</h3>
                  <ul className="text-gray-600 space-y-2 text-left">
                    <li>• Keep 100% of what you earn</li>
                    <li>• No commission or hidden fees</li>
                    <li>• Get Hired Guarantee on first leads</li>
                  </ul>
                  <Button variant="link" className="text-blue-600 mt-4 p-0">
                    See more about pricing
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Marketplace Stats Section */}
          <div className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Join a buzzing marketplace
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Hundreds of thousands of small businesses have found new customers on Bark
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Join them
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3">
                      <Clock className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900">10,000s</div>
                    <div className="text-gray-600">leads a day</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-3">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900">£1M+</div>
                    <div className="text-gray-600">daily business done on Bark</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                      <Building className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900">1,000+</div>
                    <div className="text-gray-600">services offered</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-3">
                      <Users className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900">500K+</div>
                    <div className="text-gray-600">small businesses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Success Stories */}
          <div className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Customer success stories</h2>
                <p className="text-gray-600">
                  See what other small businesses have to say about Bark
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg relative">
                  <div className="flex items-center mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                      alt="Stefan Wesley"
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <Play className="h-4 w-4 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "Our biggest client contacted us through Bark and we'll continue to bring on new clients through the platform."
                  </blockquote>
                  <div className="border-b-2 border-blue-500 w-12 mb-2"></div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Stefan Wesley</div>
                    <div className="text-gray-600">Sigma Digital</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg relative">
                  <div className="flex items-center mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                      alt="Leanne Osbourne"
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                        <Play className="h-4 w-4 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "We get 82% of our clients through Bark. They are coming to us and we can choose who we want to take on."
                  </blockquote>
                  <div className="border-b-2 border-orange-500 w-12 mb-2"></div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Leanne Osbourne</div>
                    <div className="text-gray-600">Paradigm Cleaning Solution</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg relative">
                  <div className="flex items-center mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                      alt="Richard Gray"
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div className="absolute top-4 right-4">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Play className="h-4 w-4 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "Bark has been far the most effective website I've used. It gives me a solid flow of potential work."
                  </blockquote>
                  <div className="border-b-2 border-green-500 w-12 mb-2"></div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Richard Gray</div>
                    <div className="text-gray-600">Ragfoot Photography</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Logos Section */}
          <div className="bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Larger businesses use Bark too
                </h2>
              </div>
              
              <div className="flex justify-center items-center space-x-12 opacity-60">
                <div className="text-2xl font-bold text-gray-400 tracking-wider">CAPITA</div>
                <div className="text-xl text-gray-400 flex items-center">
                  <Building2 className="h-6 w-6 mr-2" />
                  <span>Home Office</span>
                </div>
                <div className="text-xl font-bold text-gray-400">deliveroo</div>
                <div className="text-xl text-gray-400 tracking-wider">VERANDI GROUP</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Show form steps
        <div className="bg-gray-50 py-8">
          {currentStep === 2 && (
            <div className="max-w-4xl mx-auto px-4">
              {renderStep2()}
            </div>
          )}
          {currentStep === 3 && (
            <div className="max-w-4xl mx-auto px-4">
              {renderStep3()}
            </div>
          )}
          {currentStep === 4 && (
            <div className="max-w-4xl mx-auto px-4">
              {renderStep4()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}