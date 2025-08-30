import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCountryDetection } from "@/hooks/use-country-detection";
import { useSEO, generateBreadcrumbSchema, generateOrganizationSchema, generateServiceSchema } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { 
  Search, 
  MapPin, 
  Star, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Home as HomeIcon,
  Wrench,
  Heart,
  Briefcase,
  GraduationCap,
  Car,
  Palette,
  Music
} from "lucide-react";
import { ReviewSection } from "@/components/ReviewSection";

export default function CountryHome() {
  const { country } = useParams<{ country: string }>();
  const { currentCountry, supportedCountries } = useCountryDetection();
  const [, setLocation] = useLocation();

  // Get all categories
  const { data: categories = [] } = useQuery<Array<{
    id: string;
    name: string;
    slug: string;
    description?: string;
  }>>({
    queryKey: ["/api/categories"]
  });

  // Get popular categories (limit to 9)
  const { data: popularCategories = [] } = useQuery<Array<{
    id: string;
    name: string;
    slug: string;
    description?: string;
    isPopular: boolean;
  }>>({
    queryKey: ["/api/categories/popular"]
  });

  // Get country details
  const { data: countryDetails } = useQuery<{
    id: string;
    name: string;
    code: string;
  }>({
    queryKey: [`/api/countries/${country}`],
    enabled: !!country
  });

  // Verify country exists
  const countryInfo = supportedCountries.find(c => c.code === country);
  
  // If invalid country, redirect to main page
  useEffect(() => {
    if (country && !countryInfo) {
      setLocation('/');
    }
  }, [country, countryInfo, setLocation]);

  // SEO implementation
  useSEO({
    title: countryInfo ? `Professional Services in ${countryInfo.name} | BarkClone` : 'Professional Services | BarkClone',
    description: countryInfo 
      ? `Find trusted local professionals in ${countryInfo.name}. Connect with verified service providers for home improvement, business services, lessons, and more. Get free quotes from top-rated professionals.`
      : 'Find trusted local professionals for any service. Connect with verified providers for home improvement, business services, lessons, and more.',
    keywords: countryInfo 
      ? `professional services ${countryInfo.name.toLowerCase()}, local professionals ${countryInfo.name.toLowerCase()}, service providers ${countryInfo.name.toLowerCase()}, home improvement, business services, freelancers`
      : 'professional services, local professionals, service providers, home improvement, business services, freelancers',
    canonicalUrl: `${window.location.origin}/${country || ''}`,
    ogTitle: countryInfo ? `Professional Services in ${countryInfo.name}` : 'Professional Services',
    ogDescription: countryInfo 
      ? `Connect with verified professionals in ${countryInfo.name}. Get free quotes for any service.`
      : 'Connect with verified professionals. Get free quotes for any service.',
    ogType: 'website',
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        generateOrganizationSchema(),
        generateBreadcrumbSchema([
          { name: "Home", url: window.location.origin },
          ...(countryInfo ? [{ name: countryInfo.name, url: `${window.location.origin}/${country}` }] : [])
        ]),
        ...(countryInfo ? [generateServiceSchema(
          `Professional Services in ${countryInfo.name}`,
          `Complete marketplace for professional services in ${countryInfo.name}. Find verified providers for any service need.`,
          countryInfo.name
        )] : [])
      ]
    }
  });

  // Icon mapping for categories
  const getServiceIcon = (categoryName: string) => {
    const name = categoryName.toLowerCase();
    if (name.includes('home') || name.includes('house') || name.includes('property')) return HomeIcon;
    if (name.includes('handyman') || name.includes('repair') || name.includes('maintenance')) return Wrench;
    if (name.includes('health') || name.includes('wellness') || name.includes('fitness') || name.includes('personal training')) return Heart;
    if (name.includes('business') || name.includes('office') || name.includes('professional')) return Briefcase;
    if (name.includes('tutor') || name.includes('lesson') || name.includes('education') || name.includes('academic')) return GraduationCap;
    if (name.includes('car') || name.includes('automotive') || name.includes('vehicle')) return Car;
    if (name.includes('design') || name.includes('creative') || name.includes('art')) return Palette;
    if (name.includes('music') || name.includes('audio') || name.includes('sound')) return Music;
    return Briefcase; // Default icon
  };

  // Color mapping for categories
  const getServiceColor = (index: number) => {
    const colors = [
      "bg-blue-100 text-blue-700",
      "bg-green-100 text-green-700", 
      "bg-pink-100 text-pink-700",
      "bg-purple-100 text-purple-700",
      "bg-orange-100 text-orange-700",
      "bg-red-100 text-red-700",
      "bg-yellow-100 text-yellow-700",
      "bg-indigo-100 text-indigo-700",
      "bg-teal-100 text-teal-700",
      "bg-cyan-100 text-cyan-700",
      "bg-emerald-100 text-emerald-700",
      "bg-rose-100 text-rose-700"
    ];
    return colors[index % colors.length];
  };

  const handleServiceClick = (categorySlug: string) => {
    setLocation(`/${country}/${categorySlug}`);
  };

  if (!countryInfo) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <span className="text-4xl mr-3">{countryInfo.flag}</span>
            <h1 className="text-5xl font-bold text-gray-900">
              Find Local Professionals in {countryInfo.name}
            </h1>
          </div>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with trusted local service providers. Get free quotes and reviews from verified professionals in your area.
          </p>

          {/* Call to Action */}
          <div className="max-w-2xl mx-auto mb-8">
            <Button 
              onClick={() => setLocation("/contact")}
              className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white"
              data-testid="get-quote-cta"
            >
              Get Free Quotes Now
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">10,000+</h3>
              <p className="text-gray-600">Verified Professionals</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">4.8/5</h3>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">50,000+</h3>
              <p className="text-gray-600">Projects Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Services in {countryInfo.name}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our most requested services and find the perfect professional for your project
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularCategories.slice(0, 12).map((category, index) => {
              const IconComponent = getServiceIcon(category.name);
              const colorClass = getServiceColor(index);
              return (
                <Card 
                  key={category.id} 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleServiceClick(category.slug)}
                  data-testid={`service-card-${category.slug}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 rounded-lg ${colorClass} flex items-center justify-center mx-auto mb-3`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-gray-600">
              Get connected with local professionals in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Tell us what you need</h3>
              <p className="text-gray-600">
                Describe your project and we'll match you with qualified professionals
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Get free quotes</h3>
              <p className="text-gray-600">
                Receive personalized quotes from up to 5 professionals in your area
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Choose the best fit</h3>
              <p className="text-gray-600">
                Compare quotes, read reviews, and hire the right professional for your job
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse All Services - More Popular Categories */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse All Services
            </h2>
            <p className="text-gray-600">
              Find professionals for any project, big or small
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularCategories.slice(12, 27).map((category) => (
              <Card 
                key={category.id} 
                className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary/20 group"
                onClick={() => setLocation(`/${country}/${category.slug}`)}
                data-testid={`browse-service-${category.slug}`}
              >
                <CardContent className="p-4 h-32 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      Find professional {category.name.toLowerCase()} services
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center text-green-600 text-sm">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>Available in {countryInfo.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={() => setLocation(`/${country}/services`)}
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
              data-testid="view-all-services"
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      {countryDetails && (
        <ReviewSection 
          title={`What Our ${countryInfo?.name} Customers Say`}
          countryId={countryDetails.id}
          limit={9}
        />
      )}
    </div>
  );
}