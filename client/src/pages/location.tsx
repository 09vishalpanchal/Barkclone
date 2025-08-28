import { useRoute } from "wouter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Star, Users, Search, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import AutocompleteSearch from "@/components/autocomplete-search";
import Footer from "@/components/footer";
import { useCountryDetection } from "@/hooks/use-country-detection";

interface LocationPageProps {
  match: {
    country?: string;
    state?: string;
    city?: string;
  };
}

export default function LocationPage() {
  const [match] = useRoute<LocationPageProps["match"]>("/location/:country/:state?/:city?");
  const { country, state, city } = match || {};
  const { currentCountry, supportedCountries } = useCountryDetection();

  const { data: professionals = [] } = useQuery({
    queryKey: ["/api/professionals", { location: city || state || country }],
    staleTime: 5 * 60 * 1000,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Get country info
  const countryInfo = supportedCountries.find(c => c.code === country) || currentCountry;
  const locationName = city || state || countryInfo?.name || "Location";
  const isCountryPage = !state && !city; // This is the main country page

  // Popular services for the location
  const popularServices = [
    { name: "House Cleaning", icon: "🏠", count: "2,500+" },
    { name: "Web Design", icon: "💻", count: "1,800+" },
    { name: "Personal Training", icon: "💪", count: "3,200+" },
    { name: "Gardening", icon: "🌱", count: "1,400+" },
    { name: "Accounting", icon: "📊", count: "900+" },
    { name: "Counseling", icon: "🧠", count: "1,100+" },
    { name: "Massage Therapy", icon: "💆", count: "800+" },
    { name: "Photography", icon: "📸", count: "1,600+" }
  ];

  const breadcrumb = [
    { name: "Home", href: "/" },
    ...(country ? [{ name: country, href: `/location/${country}` }] : []),
    ...(state ? [{ name: state, href: `/location/${country}/${state}` }] : []),
    ...(city ? [{ name: city, href: `/location/${country}/${state}/${city}` }] : [])
  ];

  if (isCountryPage) {
    // Show country homepage with hero section
    return (
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="hero-gradient py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Find the best <span className="text-primary">professionals</span> in {countryInfo?.name}
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Get free quotes within minutes from verified professionals for any project, large or small
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <AutocompleteSearch className="w-full" placeholder="What service do you need?" />
              </div>
              
              <p className="text-sm text-gray-500 mb-8">
                Popular in {countryInfo?.name}: <span className="text-primary">House Cleaning</span>, <span className="text-primary">Web Design</span>, <span className="text-primary">Personal Trainers</span>
              </p>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  Free quotes
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  Verified professionals
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  No obligation
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Popular Services */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Services in {countryInfo?.name}</h2>
              <p className="text-gray-600">Browse our most requested professional services</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {popularServices.map((service, index) => (
                <Link
                  key={index}
                  href={`/services/${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group"
                >
                  <Card className="text-center p-6 hover:shadow-lg transition-all">
                    <CardContent className="p-0">
                      <div className="text-4xl mb-3">{service.icon}</div>
                      <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-500">{service.count} professionals</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
              <p className="text-gray-600 text-lg">Get connected with professionals in 3 simple steps</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="category-icon">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Tell Us What You Need</h3>
                <p className="text-gray-600">Describe your project and we'll match you with qualified professionals in your area.</p>
              </div>
              
              <div className="text-center">
                <div className="category-icon">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">2. Compare Quotes</h3>
                <p className="text-gray-600">Receive free quotes from up to 5 professionals and compare their profiles and reviews.</p>
              </div>
              
              <div className="text-center">
                <div className="category-icon">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">3. Hire the Best</h3>
                <p className="text-gray-600">Choose the professional that best fits your needs, budget, and schedule.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">50,000+</div>
                <div className="text-primary-foreground/80">Professionals</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">2M+</div>
                <div className="text-primary-foreground/80">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">4.8/5</div>
                <div className="text-primary-foreground/80">Average Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-primary-foreground/80">Customer Support</div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // Show location-specific page for states/cities
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            {/* Breadcrumb */}
            <nav className="flex mb-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                {breadcrumb.map((item, index) => (
                  <li key={item.name} className="inline-flex items-center">
                    {index > 0 && (
                      <svg className="w-6 h-6 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    <Link
                      href={item.href}
                      className={`${
                        index === breadcrumb.length - 1
                          ? "text-gray-500"
                          : "text-primary hover:text-primary/80"
                      } text-sm font-medium`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Professional Services in {locationName}
                </h1>
                <p className="text-gray-600 text-lg">
                  Find qualified professionals for any project{parentLocation && ` in ${parentLocation}`}
                </p>
              </div>
              <div className="mt-4 lg:mt-0 lg:ml-8">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {professionals.length} professionals available
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400" />
                    4.8 average rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search Section */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Find Services in {locationName}</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder={`Search for services in ${locationName}...`}
                    className="pl-10"
                    data-testid="input-location-search"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Popular Services */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Popular Services in {locationName}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {popularServices.map((service, index) => (
                  <Link
                    key={service}
                    href={`/services/${service.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group"
                  >
                    <Card className="h-full hover:shadow-md transition-shadow">
                      <CardContent className="p-4 text-center">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                          <div className="w-6 h-6 bg-primary/20 rounded" />
                        </div>
                        <h3 className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                          {service}
                        </h3>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* Local Professionals */}
            {professionals.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Top Professionals in {locationName}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {professionals.slice(0, 6).map((professional: any) => (
                    <Card key={professional.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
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
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                              {professional.services?.slice(0, 2).map((service: string, idx: number) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>
                            <Link href={`/professional/${professional.id}`}>
                              <Button size="sm" className="w-full">
                                View Profile
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Location Stats */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">About {locationName}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Professionals</span>
                    <span className="font-medium">{professionals.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Categories</span>
                    <span className="font-medium">{categories.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Response Time</span>
                    <span className="font-medium">2 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer Satisfaction</span>
                    <span className="font-medium">98%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nearby Locations */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Nearby Areas</h3>
                <div className="space-y-2">
                  {city ? (
                    // Show other cities in the state
                    ["Springfield", "Riverside", "Franklin", "Georgetown"].map((nearbyCity) => (
                      <Link
                        key={nearbyCity}
                        href={`/location/${country}/${state}/${nearbyCity.toLowerCase()}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {nearbyCity}, {state}
                      </Link>
                    ))
                  ) : state ? (
                    // Show cities in the state
                    ["New York City", "Albany", "Buffalo", "Rochester"].map((cityName) => (
                      <Link
                        key={cityName}
                        href={`/location/${country}/${state}/${cityName.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {cityName}
                      </Link>
                    ))
                  ) : (
                    // Show states in the country
                    ["California", "Texas", "Florida", "New York"].map((stateName) => (
                      <Link
                        key={stateName}
                        href={`/location/${country}/${stateName.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block text-sm text-primary hover:text-primary/80 py-1"
                      >
                        {stateName}
                      </Link>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full" size="sm">
                    Post a Job Request
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    Browse All Categories
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    View Top Rated Pros
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <div className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose max-w-none">
            <h2>Professional Services in {locationName}</h2>
            <p>
              Find trusted professionals for any project in {locationName}. Our platform connects you with 
              verified service providers who are ready to help with your home improvement, business, 
              wellness, and educational needs. All professionals are background-checked and customer-reviewed 
              to ensure quality service delivery.
            </p>
            
            <h3>Why Choose Local Professionals in {locationName}?</h3>
            <ul>
              <li>Quick response times and local availability</li>
              <li>Knowledge of local building codes and regulations</li>
              <li>Support for your local economy</li>
              <li>Easy follow-up and ongoing service relationships</li>
            </ul>

            <h3>Popular Service Categories</h3>
            <p>
              The most requested services in {locationName} include home cleaning, web design, 
              personal training, gardening, and business consulting. Our professionals cover 
              over 100 different service categories to meet any need.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}