import { useSEO, generateOrganizationSchema } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Star, Users, Globe, Shield, MapPin } from "lucide-react";
import { Link } from "wouter";
import { useLocationDetection } from "@/hooks/useLocationDetection";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { selectedCity } = useLocationDetection();
  
  // Fetch location-specific data based on selected city
  const { data: cityReviews = [] } = useQuery<any[]>({
    queryKey: ["/api/reviews/city", selectedCity?.id],
    enabled: !!selectedCity?.id,
    staleTime: 30 * 60 * 1000,
  });

  const { data: popularCategories = [] } = useQuery<any[]>({
    queryKey: ["/api/categories/popular"],
    staleTime: 30 * 60 * 1000,
  });

  useSEO({
    title: selectedCity 
      ? `Find Local Professional Services in ${selectedCity.name} - BarkClone`
      : "BarkClone - Find Local Professional Services",
    description: selectedCity
      ? `Connect with trusted local professionals in ${selectedCity.name}. Get free quotes, read reviews, and hire verified experts in your area.`
      : "Connect with trusted local professionals for any service. Get free quotes, read reviews, and hire verified experts in your area.",
    keywords: `local services, professionals, quotes, reviews, home improvement, business services${selectedCity ? `, ${selectedCity.name}` : ''}`
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Find Local Professionals
              {selectedCity && (
                <span className="block bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent flex items-center justify-center gap-2 mt-2">
                  <MapPin className="w-8 h-8 md:w-12 md:h-12" />
                  in {selectedCity.name}
                </span>
              )}
              {!selectedCity && (
                <span className="block bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                  Near You
                </span>
              )}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              {selectedCity 
                ? `Connect with trusted professionals in ${selectedCity.name}. Get free quotes, read reviews, and hire verified experts in your area.`
                : "Connect with trusted local professionals for any service. Get free quotes, read reviews, and hire verified experts in your area."
              }
            </p>

            {/* Call to Action */}
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6">
              <p className="text-lg text-gray-700 mb-4 text-center">
                Ready to find the perfect professional for your project?
              </p>
              <Link href="/contact">
                <Button 
                  className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white"
                  data-testid="hero-get-quote"
                >
                  Get Free Quotes Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Location-based Content */}
      {selectedCity && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Popular Services in {selectedCity.name}
              </h2>
              <p className="text-xl text-gray-600">
                Most requested professional services in your area
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {popularCategories.slice(0, 8).map((category: any) => (
                <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">{category.icon || '🔧'}</div>
                    <h3 className="font-semibold text-sm">{category.name}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      {selectedCity && cityReviews.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Recent Reviews in {selectedCity.name}
              </h2>
              <p className="text-xl text-gray-600">
                See what customers are saying about local professionals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cityReviews.slice(0, 3).map((review: any) => (
                <Card key={review.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : ''}`} />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {review.rating}/5
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">"{review.comment}"</p>
                    <p className="text-sm text-gray-500">- {review.customerName}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BarkClone?
            </h2>
            <p className="text-xl text-gray-600">
              The trusted way to find and hire local professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Verified Professionals</h3>
                <p className="text-gray-600">All professionals are background checked and verified for your safety</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Reviewed & Rated</h3>
                <p className="text-gray-600">Read authentic reviews from real customers to make informed decisions</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Multiple Quotes</h3>
                <p className="text-gray-600">Compare quotes from multiple professionals to get the best deal</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Local Experts</h3>
                <p className="text-gray-600">Find professionals in your local area for faster service</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their perfect professional through BarkClone
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link href="/contact">
              <Button 
                size="lg" 
                variant="secondary"
                className="w-full sm:w-auto px-8 py-3 text-lg"
                data-testid="cta-get-quotes"
              >
                Get Free Quotes
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}