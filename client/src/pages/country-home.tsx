import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCountryDetection } from "@/hooks/use-country-detection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AutocompleteSearch from "@/components/autocomplete-search";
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

export default function CountryHome() {
  const { country } = useParams<{ country: string }>();
  const { currentCountry, supportedCountries } = useCountryDetection();
  const [, setLocation] = useLocation();

  // Get popular services
  const { data: categories = [] } = useQuery<Array<{
    id: string;
    name: string;
    slug: string;
    description?: string;
  }>>({
    queryKey: ["/api/categories"]
  });

  // Verify country exists
  const countryInfo = supportedCountries.find(c => c.code === country);
  
  // If invalid country, redirect to main page
  useEffect(() => {
    if (country && !countryInfo) {
      setLocation('/');
    }
  }, [country, countryInfo, setLocation]);

  // Popular service categories with icons
  const popularServices = [
    { name: "Home Improvement", icon: HomeIcon, color: "bg-blue-100 text-blue-700", category: "home" },
    { name: "Handyman", icon: Wrench, color: "bg-green-100 text-green-700", category: "handyman" },
    { name: "Health & Wellness", icon: Heart, color: "bg-pink-100 text-pink-700", category: "health" },
    { name: "Business Services", icon: Briefcase, color: "bg-purple-100 text-purple-700", category: "business" },
    { name: "Tutoring", icon: GraduationCap, color: "bg-orange-100 text-orange-700", category: "education" },
    { name: "Automotive", icon: Car, color: "bg-red-100 text-red-700", category: "automotive" },
    { name: "Design", icon: Palette, color: "bg-yellow-100 text-yellow-700", category: "design" },
    { name: "Music Lessons", icon: Music, color: "bg-indigo-100 text-indigo-700", category: "music" }
  ];

  const handleServiceClick = (categoryName: string) => {
    setLocation(`/${country}/${categoryName.toLowerCase().replace(/\s+/g, '-')}`);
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

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <AutocompleteSearch 
              className="w-full"
              placeholder={`What service do you need in ${countryInfo.name}?`}
            />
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
            {popularServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={index} 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleServiceClick(service.name)}
                  data-testid={`service-card-${service.category}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mx-auto mb-3`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {service.name}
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

      {/* Featured Categories */}
      {categories && categories.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Browse All Services
              </h2>
              <p className="text-gray-600">
                Find professionals for any project, big or small
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(0, 6).map((category) => (
                <Card 
                  key={category.id} 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setLocation(`/${country}/${category.slug}`)}
                  data-testid={`category-card-${category.slug}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">
                        {category.name}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-gray-600 text-sm mb-3">
                      {category.description || `Find professional ${category.name.toLowerCase()} services`}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>Available in {countryInfo.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {categories.length > 6 && (
              <div className="text-center mt-8">
                <Button 
                  variant="outline" 
                  onClick={() => setLocation(`/${country}/services`)}
                  data-testid="button-view-all-services"
                >
                  View All Services
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}