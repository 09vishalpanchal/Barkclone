import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCountryDetection } from "@/hooks/use-country-detection";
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

export default function Home() {
  const { currentCountry, isDetecting } = useCountryDetection();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  // Get popular services
  const { data: categories } = useQuery({
    queryKey: ["/api/categories"]
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && currentCountry) {
      // Redirect to search results with country context
      setLocation(`/${currentCountry.code}?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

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

  if (isDetecting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Finding services in your area...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find trusted professionals near you
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Get quotes from verified local experts for any service you need
            </p>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-2 shadow-xl flex flex-col sm:flex-row gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="What service do you need?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-lg border-none focus:ring-0"
                  />
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">
                    {currentCountry ? currentCountry.name : "Detecting location..."}
                  </span>
                </div>
                <Button type="submit" size="lg" className="bg-orange-500 hover:bg-orange-600 h-14 px-8">
                  Get Quotes
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </form>
            
            <p className="text-blue-200 text-sm mt-4">
              ✓ Free quotes from verified professionals  ✓ No commitment required
            </p>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Services</h2>
            <p className="text-lg text-gray-600">Get quotes for the most requested services</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {popularServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => currentCountry && setLocation(`/${currentCountry.code}/${service.category}`)}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${service.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-600">Getting quotes is simple and free</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Tell us what you need</h3>
              <p className="text-gray-600">Answer a few questions about your project to help us find the right professionals.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Get free quotes</h3>
              <p className="text-gray-600">Receive quotes from verified local professionals who match your requirements.</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Choose the best</h3>
              <p className="text-gray-600">Compare quotes, read reviews, and hire the professional that's right for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">500K+</div>
              <p className="text-gray-600">Happy customers</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
              <p className="text-gray-600">Verified professionals</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2M+</div>
              <p className="text-gray-600">Quotes sent</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">4.8★</div>
              <p className="text-gray-600">Average rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What our customers say</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"Found an amazing plumber within hours. Great service and very competitive prices!"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-sm text-gray-500">London</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"The decorator did an incredible job on our living room. Highly recommend!"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold">Mark Thompson</p>
                    <p className="text-sm text-gray-500">Manchester</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"Easy to use platform, got multiple quotes quickly and found the perfect tutor for my daughter."</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                  <div>
                    <p className="font-semibold">Emma Wilson</p>
                    <p className="text-sm text-gray-500">Birmingham</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to get quotes?</h2>
          <p className="text-xl mb-8 text-orange-100">Join thousands of satisfied customers who found their perfect professional</p>
          <Button 
            size="lg" 
            className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg"
            onClick={() => currentCountry && setLocation(`/${currentCountry.code}`)}
          >
            Get Started Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}