import { useQuery } from "@tanstack/react-query";
import { useSEO, generateOrganizationSchema } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Star, Users, Globe, Shield } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  useSEO({
    title: "BarkClone - Find Local Professional Services",
    description: "Connect with trusted local professionals for any service. Get free quotes, read reviews, and hire verified experts in your area.",
    keywords: "local services, professionals, quotes, reviews, home improvement, business services",
    type: "website",
    url: window.location.origin,
    structuredData: [generateOrganizationSchema()]
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Find Local
              <span className="block bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Professional Services
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Connect with trusted local professionals for any service. Get free quotes, read reviews, and hire verified experts in your area.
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
                <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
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