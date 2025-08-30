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

      {/* Popular Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10 gap-4">
            {/* Row 1 */}
            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/restaurants` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-200 transition-colors">
                  <span className="text-2xl">🍽️</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Restaurants</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/hotels` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
                  <span className="text-2xl">🏨</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Hotels</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/beauty-spa` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-pink-200 transition-colors">
                  <span className="text-2xl">💄</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Beauty Spa</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/home-decor` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-yellow-200 transition-colors">
                  <span className="text-2xl">🏠</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Home Decor</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/wedding-planning` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-200 transition-colors">
                  <span className="text-2xl">💒</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Wedding Planning</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/education` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
                  <span className="text-2xl">🎓</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Education</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/rent-hire` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-teal-200 transition-colors">
                  <span className="text-2xl">🚗</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Rent & Hire</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/hospitals` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-red-200 transition-colors">
                  <span className="text-2xl">🏥</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Hospitals</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/contractors` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-amber-200 transition-colors">
                  <span className="text-2xl">👷</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Contractors</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/pet-shops` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-indigo-200 transition-colors">
                  <span className="text-2xl">🐕</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Pet Shops</span>
              </div>
            </Link>

            {/* Row 2 */}
            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/hostels` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-cyan-200 transition-colors">
                  <span className="text-2xl">🏠</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">PG/Hostels</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/estate-agent` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-emerald-200 transition-colors">
                  <span className="text-2xl">🏢</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Estate Agent</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/dentists` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
                  <span className="text-2xl">🦷</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Dentists</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/gym` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-200 transition-colors">
                  <span className="text-2xl">🏋️</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Gym</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/loans` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
                  <span className="text-2xl">💰</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Loans</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/event-organisers` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-200 transition-colors">
                  <span className="text-2xl">🎉</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Event Organisers</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/driving-schools` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-yellow-200 transition-colors">
                  <span className="text-2xl">🚗</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Driving Schools</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/packers-movers` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-teal-200 transition-colors">
                  <span className="text-2xl">📦</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Packers & Movers</span>
              </div>
            </Link>

            <Link href={selectedCity ? `/${selectedCity.country?.code || 'us'}/${selectedCity.name.toLowerCase()}/courier-service` : '/contact'}>
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-pink-200 transition-colors">
                  <span className="text-2xl">📮</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Courier Service</span>
              </div>
            </Link>

            <Link href="/contact">
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gray-200 transition-colors">
                  <span className="text-2xl">☰</span>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center">Popular Categories</span>
              </div>
            </Link>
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