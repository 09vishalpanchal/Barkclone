import { useRoute } from "wouter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Star, Users, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "wouter";
import MultistepQuoteForm from "@/components/multistep-quote-form";

export default function ServiceDetailPage() {
  const [match] = useRoute("/services/:category/:service?");
  const { category, service } = match || {};
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  const { data: professionals = [] } = useQuery({
    queryKey: ["/api/professionals", { category }],
    staleTime: 5 * 60 * 1000,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Find the specific service category
  const serviceCategory = categories.find((cat: any) => cat.slug === category);
  const serviceName = service 
    ? service.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : serviceCategory?.name || "Service";

  // Mock service data based on category
  const getServiceDetails = () => {
    if (category === "web-design" || service === "web-design") {
      return {
        name: "Web Design",
        description: "Professional website design and development services for businesses of all sizes.",
        averagePrice: "$2,500 - $10,000",
        timeframe: "2-8 weeks",
        topFeatures: ["Responsive Design", "SEO Optimization", "Content Management", "Mobile-First", "Custom Development"],
        faqs: [
          { q: "How long does a website take to build?", a: "Most websites take 2-8 weeks depending on complexity." },
          { q: "Do you provide hosting?", a: "We can recommend hosting providers or help set up hosting." },
          { q: "Will my website be mobile-friendly?", a: "Yes, all our websites are responsive and mobile-optimized." }
        ]
      };
    } else if (category === "house-cleaning" || service === "house-cleaning") {
      return {
        name: "House Cleaning",
        description: "Professional residential cleaning services for homes and apartments.",
        averagePrice: "$100 - $300",
        timeframe: "2-4 hours",
        topFeatures: ["Deep Cleaning", "Regular Maintenance", "Eco-Friendly Products", "Insured & Bonded", "Flexible Scheduling"],
        faqs: [
          { q: "Do I need to provide cleaning supplies?", a: "Most cleaners bring their own professional supplies." },
          { q: "How often should I schedule cleaning?", a: "Weekly, bi-weekly, or monthly depending on your needs." },
          { q: "Are your cleaners insured?", a: "Yes, all our cleaning professionals are insured and bonded." }
        ]
      };
    } else if (category === "personal-training") {
      return {
        name: "Personal Training",
        description: "One-on-one fitness training and wellness coaching for all fitness levels.",
        averagePrice: "$50 - $150 per session",
        timeframe: "1 hour sessions",
        topFeatures: ["Customized Workouts", "Nutrition Guidance", "Progress Tracking", "Flexible Scheduling", "In-Home or Gym"],
        faqs: [
          { q: "Do I need gym equipment?", a: "Trainers can work with equipment you have or provide their own." },
          { q: "How often should I train?", a: "2-3 sessions per week is recommended for best results." },
          { q: "Can training be done virtually?", a: "Yes, many trainers offer virtual sessions via video call." }
        ]
      };
    }
    
    return {
      name: serviceName,
      description: `Professional ${serviceName.toLowerCase()} services from verified providers.`,
      averagePrice: "Varies by project",
      timeframe: "1-4 weeks",
      topFeatures: ["Professional Service", "Experienced Providers", "Customer Support", "Quality Guarantee", "Local Experts"],
      faqs: [
        { q: "How do I get started?", a: "Simply request quotes and we'll connect you with professionals." },
        { q: "Are the professionals verified?", a: "Yes, all professionals are background-checked and reviewed." },
        { q: "What if I'm not satisfied?", a: "We have a satisfaction guarantee and customer support team." }
      ]
    };
  };

  const serviceDetails = getServiceDetails();
  const serviceSlug = service || category;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            {/* Breadcrumb */}
            <nav className="flex mb-6" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <Link href="/" className="text-primary hover:text-primary/80 text-sm font-medium">
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <svg className="w-6 h-6 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    <Link href="/services" className="text-primary hover:text-primary/80 text-sm font-medium">
                      Services
                    </Link>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <svg className="w-6 h-6 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-500 text-sm font-medium">{serviceDetails.name}</span>
                  </div>
                </li>
              </ol>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {serviceDetails.name} Services
                </h1>
                <p className="text-xl text-gray-600 mb-6">
                  {serviceDetails.description}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Typical cost: {serviceDetails.averagePrice}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Timeframe: {serviceDetails.timeframe}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {professionals.length} professionals available
                  </div>
                </div>
              </div>
              <div className="mt-6 lg:mt-0">
                <Dialog open={showQuoteForm} onOpenChange={setShowQuoteForm}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      className="w-full lg:w-auto px-8 py-3 text-lg"
                      data-testid="button-get-quotes"
                    >
                      Get Free Quotes
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">Get Quotes for {serviceDetails.name}</DialogTitle>
                    </DialogHeader>
                    <MultistepQuoteForm
                      serviceName={serviceDetails.name}
                      serviceCategory={serviceSlug || "general"}
                      onSuccess={() => setShowQuoteForm(false)}
                    />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* What's Included */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">What's Included in {serviceDetails.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceDetails.topFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Professionals */}
            {professionals.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Top {serviceDetails.name} Professionals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {professionals.slice(0, 3).map((professional: any) => (
                      <div key={professional.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary">
                            {professional.businessName?.charAt(0) || 'P'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-900 mb-1">
                            {professional.businessName}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2">{professional.bio}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 mr-1" />
                              {professional.rating}/5
                            </div>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {professional.reviewCount} reviews
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {professional.location}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {professional.services?.slice(0, 3).map((service: string, idx: number) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Link href={`/professional/${professional.id}`}>
                          <Button size="sm">View Profile</Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 text-center">
                    <Link href="/professionals">
                      <Button variant="outline">View All Professionals</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviceDetails.faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                      <h4 className="font-medium text-gray-900 mb-2">{faq.q}</h4>
                      <p className="text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Quote */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Get Started Today</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Get free quotes from up to 5 qualified professionals in your area.
                </p>
                <Button 
                  onClick={() => setShowQuoteForm(true)}
                  className="w-full"
                  data-testid="button-sidebar-quote"
                >
                  Request Free Quotes
                </Button>
                <div className="text-xs text-gray-500 text-center">
                  ✓ No obligation ✓ Compare prices ✓ Choose the best
                </div>
              </CardContent>
            </Card>

            {/* Service Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Professionals</span>
                    <span className="font-medium">{professionals.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Rating</span>
                    <span className="font-medium">4.8/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completed Projects</span>
                    <span className="font-medium">2,500+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Response Time</span>
                    <span className="font-medium">&lt; 2 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Services */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Related Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category === "web-design" ? (
                    ["SEO Services", "Graphic Design", "App Development", "Digital Marketing"].map((relatedService) => (
                      <Link
                        key={relatedService}
                        href={`/services/${relatedService.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {relatedService}
                      </Link>
                    ))
                  ) : category === "house-cleaning" ? (
                    ["Carpet Cleaning", "Window Cleaning", "Pressure Washing", "Organization Services"].map((relatedService) => (
                      <Link
                        key={relatedService}
                        href={`/services/${relatedService.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {relatedService}
                      </Link>
                    ))
                  ) : (
                    ["Fitness Training", "Nutrition Coaching", "Yoga Instruction", "Health Coaching"].map((relatedService) => (
                      <Link
                        key={relatedService}
                        href={`/services/${relatedService.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {relatedService}
                      </Link>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}