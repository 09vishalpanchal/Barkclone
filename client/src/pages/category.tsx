import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Phone, Clock, CheckCircle, ArrowLeft } from "lucide-react";
import { Link, useParams } from "wouter";
import { useLocationDetection } from "@/hooks/useLocationDetection";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

// Static listing data for demonstration
const staticListings = {
  restaurants: [
    {
      id: 1,
      name: "Pasta Palace",
      rating: 4.8,
      reviews: 156,
      category: "Italian Cuisine",
      price: "₹₹",
      distance: "0.5 km",
      image: "🍝",
      phone: "+91 98765 43210",
      hours: "11:00 AM - 11:00 PM",
      verified: true,
      description: "Authentic Italian pasta and pizza made with fresh ingredients"
    },
    {
      id: 2,
      name: "Spice Garden",
      rating: 4.6,
      reviews: 89,
      category: "Indian Cuisine",
      price: "₹₹₹",
      distance: "1.2 km",
      image: "🌶️",
      phone: "+91 98765 43211",
      hours: "12:00 PM - 10:30 PM",
      verified: true,
      description: "Traditional Indian flavors with modern presentation"
    },
    {
      id: 3,
      name: "Burger Junction",
      rating: 4.4,
      reviews: 234,
      category: "Fast Food",
      price: "₹",
      distance: "0.8 km",
      image: "🍔",
      phone: "+91 98765 43212",
      hours: "10:00 AM - 12:00 AM",
      verified: false,
      description: "Juicy burgers and crispy fries made to order"
    }
  ],
  hotels: [
    {
      id: 1,
      name: "Grand Plaza Hotel",
      rating: 4.7,
      reviews: 342,
      category: "Luxury Hotel",
      price: "₹₹₹₹",
      distance: "2.1 km",
      image: "🏨",
      phone: "+91 98765 43213",
      hours: "24/7",
      verified: true,
      description: "Five-star luxury hotel with world-class amenities"
    },
    {
      id: 2,
      name: "Budget Stay Inn",
      rating: 4.2,
      reviews: 178,
      category: "Budget Hotel",
      price: "₹",
      distance: "1.5 km",
      image: "🏠",
      phone: "+91 98765 43214",
      hours: "24/7",
      verified: true,
      description: "Clean and comfortable rooms at affordable prices"
    }
  ],
  contractors: [
    {
      id: 1,
      name: "BuildRight Construction",
      rating: 4.9,
      reviews: 67,
      category: "General Contractor",
      price: "₹₹₹",
      distance: "3.2 km",
      image: "👷",
      phone: "+91 98765 43215",
      hours: "8:00 AM - 6:00 PM",
      verified: true,
      description: "Professional construction and renovation services"
    },
    {
      id: 2,
      name: "QuickFix Services",
      rating: 4.5,
      reviews: 123,
      category: "Home Repair",
      price: "₹₹",
      distance: "1.8 km",
      image: "🔧",
      phone: "+91 98765 43216",
      hours: "9:00 AM - 7:00 PM",
      verified: true,
      description: "Fast and reliable home repair and maintenance"
    }
  ]
};

// Category metadata
const categoryInfo = {
  restaurants: {
    title: "Restaurants",
    description: "Discover the best dining experiences in your city",
    icon: "🍽️"
  },
  hotels: {
    title: "Hotels",
    description: "Find comfortable accommodations for your stay",
    icon: "🏨"
  },
  contractors: {
    title: "Contractors",
    description: "Professional construction and renovation services",
    icon: "👷"
  },
  "beauty-spa": {
    title: "Beauty & Spa",
    description: "Relax and rejuvenate with our beauty services",
    icon: "💄"
  },
  "home-decor": {
    title: "Home Decor",
    description: "Transform your space with beautiful decor",
    icon: "🏠"
  },
  "wedding-planning": {
    title: "Wedding Planning",
    description: "Make your special day perfect with our planners",
    icon: "💒"
  },
  education: {
    title: "Education",
    description: "Quality educational services and institutions",
    icon: "🎓"
  },
  "rent-hire": {
    title: "Rent & Hire",
    description: "Rent vehicles and equipment for your needs",
    icon: "🚗"
  },
  hospitals: {
    title: "Hospitals",
    description: "Quality healthcare services when you need them",
    icon: "🏥"
  },
  "pet-shops": {
    title: "Pet Shops",
    description: "Everything you need for your furry friends",
    icon: "🐕"
  }
};

export default function Category() {
  const params = useParams();
  const { selectedCity, selectedLocation, detectLocationFromUrl, selectLocation, cities, countries } = useLocationDetection();
  
  // Parse the new URL structure: category-slug-in-city-name or category-slug-in-locality-at-city
  const parseUrlParams = (urlParam: string) => {
    if (!urlParam) return { categorySlug: 'restaurants', locationSlug: '', locationType: 'city' };
    
    const inIndex = urlParam.lastIndexOf('-in-');
    if (inIndex === -1) return { categorySlug: urlParam, locationSlug: '', locationType: 'city' };
    
    const categorySlug = urlParam.substring(0, inIndex);
    const locationSlug = urlParam.substring(inIndex + 4); // Remove '-in-'
    
    // Check if this is a locality (has '-at-' indicating locality-at-city pattern)
    const locationType = locationSlug.includes('-at-') ? 'locality' : 'city';
    
    return { categorySlug, locationSlug, locationType };
  };
  
  const { categorySlug, locationSlug, locationType } = parseUrlParams(params.categoryAndLocation || '');
  
  // Location detection is now handled in App.tsx
  
  // For backward compatibility, also handle old format
  const finalCategorySlug = categorySlug || params.categorySlug || "restaurants";
  const cityName = params.cityName || selectedCity?.name || "Your City";
  
  const category = categoryInfo[finalCategorySlug as keyof typeof categoryInfo] || categoryInfo.restaurants;
  const listings = staticListings[finalCategorySlug as keyof typeof staticListings] || staticListings.restaurants;

  // Get localities for city if this is a city page
  const { data: cityLocalities } = useQuery({
    queryKey: ['/api/admin/localities', selectedLocation?.city?.id],
    enabled: !!selectedLocation?.city?.id && locationType === 'city'
  });

  const locationName = selectedLocation ? 
    (selectedLocation.type === 'locality' && selectedLocation.locality ? 
      `${selectedLocation.locality.name}, ${selectedLocation.city.name}` :
      selectedLocation.city.name
    ) : cityName;

  useSEO({
    title: `${category.title} in ${locationName} - BarkClone`,
    description: `Find the best ${category.title.toLowerCase()} in ${locationName}. ${category.description}`,
    keywords: `${category.title.toLowerCase()}, ${locationName}, local services, professionals, quotes, reviews`
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-4xl">{category.icon}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {category.title} in {locationName}
              </h1>
              <p className="text-lg text-gray-600 mt-1">
                {category.description}
              </p>
              {locationType === 'city' && (
                <p className="text-sm text-blue-600 mt-1">
                  City-wide services • Browse localities below
                </p>
              )}
              {locationType === 'locality' && (
                <p className="text-sm text-green-600 mt-1">
                  Locality-specific services • {selectedLocation?.locality?.name} area
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {locationName}
            </span>
            <span>{listings.length} services found</span>
            {locationType === 'city' && cityLocalities && (
              <span>• {cityLocalities.filter((l: any) => l.isActive).length} localities available</span>
            )}
          </div>
        </div>
      </div>

      {/* City Page: Show Localities Section */}
      {locationType === 'city' && cityLocalities && cityLocalities.length > 0 && (
        <div className="bg-blue-50 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Browse {category.title} by Locality in {selectedLocation?.city?.name}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {cityLocalities.filter((locality: any) => locality.isActive).map((locality: any) => (
                <Link 
                  key={locality.id}
                  href={`/${finalCategorySlug}-in-${locality.name.toLowerCase().replace(/\s+/g, '-')}-at-${selectedLocation?.city?.name.toLowerCase().replace(/\s+/g, '-')}/`}
                >
                  <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 mx-auto group-hover:bg-blue-200 transition-colors">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                        {locality.name}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {locationType === 'locality' ? 'Local Providers' : 'Featured Services'}
          </h2>
          {locationType === 'city' && (
            <p className="text-sm text-gray-600">
              Showing city-wide services • Select a locality above for area-specific results
            </p>
          )}
        </div>
        <div className="grid gap-6">
          {listings.map((listing) => (
            <Card key={listing.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  {/* Image/Icon */}
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                    {listing.image}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-semibold text-gray-900">
                            {listing.name}
                          </h3>
                          {listing.verified && (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center gap-1">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < Math.floor(listing.rating) ? 'fill-current' : ''}`} />
                              ))}
                            </div>
                            <span className="text-sm font-medium">{listing.rating}</span>
                            <span className="text-sm text-gray-500">({listing.reviews} reviews)</span>
                          </div>
                          
                          <Badge variant="secondary">{listing.category}</Badge>
                          <span className="text-sm font-medium text-green-600">{listing.price}</span>
                        </div>
                        
                        <p className="text-gray-600 mb-3">
                          {listing.description}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {listing.distance}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {listing.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {listing.hours}
                          </span>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex flex-col gap-2">
                        <Link href="/contact">
                          <Button size="sm" data-testid={`get-quote-${listing.id}`}>
                            Get Quote
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" data-testid={`view-profile-${listing.id}`}>
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg" data-testid="load-more">
            Load More Results
          </Button>
        </div>
      </div>
    </div>
  );
}