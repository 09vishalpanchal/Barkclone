import { useQuery } from "@tanstack/react-query";
import Footer from "@/components/footer";
import AutocompleteSearch from "@/components/autocomplete-search";
import ServiceCategories from "@/components/service-categories";
import ProfessionalCard from "@/components/professional-card";
import TestimonialCard from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Handshake, Globe, Search, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import type { ProfessionalWithDetails } from "@shared/schema";

export default function Home() {
  const { data: professionals, isLoading: professionalsLoading } = useQuery({
    queryKey: ["/api/professionals"],
    queryFn: () => fetch("/api/professionals?limit=4").then(res => res.json()),
  });

  const testimonials = [
    {
      rating: 5,
      comment: "I have used BarkClone twice now for two completely different services and I've had a fantastic experience both times!",
      customerName: "Jayne",
      customerImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      rating: 5,
      comment: "One of the most honest experiences I've had on the web, ever! I recommend BarkClone for searching for business professionals.",
      customerName: "Barend",
      customerImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      rating: 5,
      comment: "Excellent service. They responded much faster than I had anticipated and I was left with a wide range of offers. Brilliant work!",
      customerName: "Sunny",
      customerImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    }
  ];

  const popularServices = [
    {
      name: "Personal Trainers",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      name: "House Cleaning", 
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      name: "Web Design",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      name: "Gardening",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      name: "Accounting",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    },
    {
      name: "Counseling",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Search */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Find the best <span className="text-primary">professionals</span> in the US
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Get free quotes within minutes from verified professionals for any project, large or small
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <AutocompleteSearch className="w-full" />
            </div>
            
            <p className="text-sm text-gray-500 mb-8">
              Popular: <span className="text-primary">House Cleaning</span>, <span className="text-primary">Web Design</span>, <span className="text-primary">Personal Trainers</span>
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
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Popular Services</h2>
            <p className="text-muted-foreground">Browse our most requested professional services</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularServices.map((service, index) => (
              <Link
                key={index}
                href={`/services/${service.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div 
                  className="service-card bg-card rounded-lg p-4 text-center cursor-pointer shadow-sm"
                  data-testid={`card-popular-service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <img 
                    src={service.image}
                    alt={service.name} 
                    className="w-full h-24 object-cover rounded-md mb-3"
                  />
                  <h3 className="font-medium text-foreground text-sm">{service.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCategories />

      {/* Featured Professionals */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Featured Professionals</h2>
            <p className="text-muted-foreground text-lg">Connect with top-rated professionals in your area</p>
          </div>
          
          {professionalsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {professionals?.map((professional: ProfessionalWithDetails) => (
                <ProfessionalCard key={professional.id} professional={professional} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Get connected with the right professional in 3 simple steps</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Tell us what you need</h3>
              <p className="text-muted-foreground">Describe your project and we'll find the right professionals for you</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Get free quotes</h3>
              <p className="text-muted-foreground">Receive multiple quotes from qualified professionals within minutes</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Choose your pro</h3>
              <p className="text-muted-foreground">Compare profiles, reviews, and prices to hire the perfect professional</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real reviews from satisfied customers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Professional CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Are You a Professional?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Join thousands of professionals growing their business with BarkClone
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <Users className="text-3xl mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">180,000+ Professionals</h3>
              <p className="text-sm text-primary-foreground/80">Join a thriving community</p>
            </div>
            <div className="text-center">
              <Handshake className="text-3xl mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">7.3M+ Connections</h3>
              <p className="text-sm text-primary-foreground/80">Made annually on our platform</p>
            </div>
            <div className="text-center">
              <Globe className="text-3xl mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">11 Global Markets</h3>
              <p className="text-sm text-primary-foreground/80">Expand your reach worldwide</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 font-medium"
              data-testid="button-join-as-professional"
            >
              Join as a Professional
            </Button>
            <Button 
              variant="outline" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 font-medium"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
