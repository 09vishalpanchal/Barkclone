import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCountryDetection } from "@/hooks/use-country-detection";
import { useSEO, generateOrganizationSchema } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { ArrowRight, CheckCircle, Star, Users, Globe, Shield } from "lucide-react";

export default function Landing() {
  const { currentCountry, supportedCountries } = useCountryDetection();
  const [, setLocation] = useLocation();
  const [isDetecting, setIsDetecting] = useState(true);

  // SEO for main landing page
  useSEO({
    title: "Professional Services Marketplace | BarkClone - Find Local Experts",
    description: "Connect with trusted local professionals for any service. Get free quotes from verified experts in home improvement, business services, lessons, and more. Join thousands of satisfied customers.",
    keywords: "professional services, local professionals, service marketplace, home improvement, business services, freelancers, verified experts, get quotes",
    canonicalUrl: window.location.origin,
    ogTitle: "Professional Services Marketplace | BarkClone",
    ogDescription: "Find and hire trusted local professionals for any service. Get free quotes from verified experts.",
    ogType: "website",
    ogImage: `${window.location.origin}/og-image.png`,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        generateOrganizationSchema(),
        {
          "@type": "WebSite",
          "name": "BarkClone",
          "url": window.location.origin,
          "description": "Professional services marketplace connecting customers with local service providers",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${window.location.origin}/search?q={search_term_string}`
            },
            "query-input": "required name=search_term_string"
          }
        }
      ]
    }
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDetecting(false);
      if (currentCountry && supportedCountries.find(c => c.code === currentCountry.code)) {
        setLocation(`/${currentCountry.code}`);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentCountry, supportedCountries, setLocation]);

  if (isDetecting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-lg text-gray-600">Detecting your location...</p>
        </div>
      </div>
    );
  }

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

            {/* Service Information */}
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6">
              <p className="text-lg text-gray-700 mb-4 text-center">
                Popular services: House Cleaning, Web Design, Personal Training, Tutoring, Plumbing, and more
              </p>
              <Button 
                onClick={() => setLocation("/contact")}
                className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-white"
                data-testid="hero-get-quote"
              >
                Get Free Quotes Now
              </Button>
            </div>

            {/* Country Selection */}
            <div className="space-y-6">
              <p className="text-lg text-gray-600">Choose your country to get started:</p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
                {supportedCountries.map((country) => (
                  <Button
                    key={country.code}
                    onClick={() => setLocation(`/${country.code}`)}
                    variant="outline"
                    className="h-16 text-lg border-2 hover:border-primary hover:bg-primary hover:text-white transition-all"
                    data-testid={`country-button-${country.code}`}
                  >
                    <span className="text-2xl mr-2">{country.flag}</span>
                    {country.name}
                  </Button>
                ))}
              </div>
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
                <h3 className="text-xl font-semibold mb-2">Local Experts</h3>
                <p className="text-gray-600">Find professionals in your area who understand local needs and regulations</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
                <p className="text-gray-600">Available in multiple countries with thousands of professionals ready to help</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get matched with the right professional in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Tell us what you need</h3>
              <p className="text-gray-600">Describe your project and we'll match you with the right professionals</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Compare quotes</h3>
              <p className="text-gray-600">Receive free quotes from multiple professionals and compare their offers</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Hire the best</h3>
              <p className="text-gray-600">Choose the professional that best fits your needs and budget</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
              <div className="text-lg opacity-90">Daily Leads</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">£1M+</div>
              <div className="text-lg opacity-90">Business Done</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1,000+</div>
              <div className="text-lg opacity-90">Services</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">500K+</div>
              <div className="text-lg opacity-90">Businesses</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Find Your Perfect Professional?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers who found their ideal service provider
          </p>
          <div className="space-y-4">
            <p className="text-lg text-gray-600">Choose your country to get started:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {supportedCountries.map((country) => (
                <Button
                  key={country.code}
                  onClick={() => setLocation(`/${country.code}`)}
                  size="lg"
                  className="text-lg px-8 py-3"
                  data-testid={`cta-country-button-${country.code}`}
                >
                  <span className="mr-2">{country.flag}</span>
                  Start in {country.name}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}