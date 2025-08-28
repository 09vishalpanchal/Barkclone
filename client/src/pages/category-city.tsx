import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Star, Users, Filter, SortAsc } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { useCountryDetection } from "@/hooks/use-country-detection";
import Footer from "@/components/footer";

interface CategoryCityPageProps {
  match: {
    country?: string;
    city?: string;
    category?: string;
  };
}

export default function CategoryCityPage() {
  const [match] = useRoute<CategoryCityPageProps["match"]>("/location/:country/:city/:category");
  const { country, city, category } = match || {};
  const { currentCountry, supportedCountries } = useCountryDetection();

  const { data: professionals = [] } = useQuery({
    queryKey: ["/api/professionals", { city, category }],
    staleTime: 5 * 60 * 1000,
  });

  // Get country and city info
  const countryInfo = supportedCountries.find(c => c.code === country) || currentCountry;
  const cityName = city?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || "City";
  const categoryName = category?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || "Service";

  // Mock data for professionals in this category and city
  const mockProfessionals = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: `${categoryName} Expert`,
      rating: 4.9,
      reviewCount: 127,
      location: cityName,
      price: "$80-120/hr",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      verified: true,
      responseTime: "Usually responds in 2 hours",
      description: `Professional ${categoryName.toLowerCase()} services in ${cityName}. Over 10 years of experience.`
    },
    {
      id: 2,
      name: "Michael Chen",
      title: `Senior ${categoryName} Specialist`,
      rating: 4.8,
      reviewCount: 89,
      location: cityName,
      price: "$60-100/hr",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      verified: true,
      responseTime: "Usually responds in 1 hour",
      description: `Experienced ${categoryName.toLowerCase()} professional serving ${cityName} area.`
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: `${categoryName} Consultant`,
      rating: 4.7,
      reviewCount: 156,
      location: cityName,
      price: "$70-110/hr",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      verified: true,
      responseTime: "Usually responds in 30 minutes",
      description: `Top-rated ${categoryName.toLowerCase()} expert in ${cityName} with proven track record.`
    }
  ];

  const breadcrumbs = [
    { name: countryInfo?.name || "Home", href: `/location/${country}` },
    { name: cityName, href: `/location/${country}/${city}` },
    { name: categoryName, href: `/location/${country}/${city}/${category}` }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            {/* Breadcrumbs */}
            <nav className="flex mb-4" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                {breadcrumbs.map((crumb, index) => (
                  <li key={index} className="inline-flex items-center">
                    {index > 0 && (
                      <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    {index === breadcrumbs.length - 1 ? (
                      <span className="text-gray-500 text-sm font-medium">{crumb.name}</span>
                    ) : (
                      <Link href={crumb.href} className="text-primary hover:text-primary/80 text-sm font-medium">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            {/* Page Title */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {categoryName} in {cityName}
                </h1>
                <p className="text-gray-600 mt-2">
                  Find top-rated {categoryName.toLowerCase()} professionals in {cityName}, {countryInfo?.name}
                </p>
              </div>
              <Button data-testid="button-get-quotes">Get Free Quotes</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {mockProfessionals.length} professionals found
              </span>
              <Badge variant="secondary" className="flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                {cityName}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select defaultValue="rating">
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="reviews">Most Reviews</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Professionals List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {mockProfessionals.map((professional) => (
              <Card key={professional.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={professional.image}
                      alt={professional.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                            {professional.name}
                            {professional.verified && (
                              <Badge variant="secondary" className="ml-2 text-xs">
                                Verified
                              </Badge>
                            )}
                          </h3>
                          <p className="text-gray-600">{professional.title}</p>
                          <div className="flex items-center mt-1">
                            <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                            <span className="text-sm text-gray-500">{professional.location}</span>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-xl font-bold text-primary">{professional.price}</div>
                          <div className="flex items-center mt-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm font-medium ml-1">{professional.rating}</span>
                            <span className="text-sm text-gray-500 ml-1">({professional.reviewCount} reviews)</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mt-3">{professional.description}</p>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-green-600">{professional.responseTime}</span>
                        <div className="space-x-2">
                          <Button variant="outline" size="sm">View Profile</Button>
                          <Button size="sm" data-testid={`button-contact-${professional.id}`}>
                            Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Quote Form */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Get Free Quotes</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Tell us about your {categoryName.toLowerCase()} needs and get quotes from verified professionals in {cityName}.
                </p>
                <Button className="w-full" size="lg">
                  Start Your Project
                </Button>
              </CardContent>
            </Card>

            {/* Local Statistics */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">{categoryName} in {cityName}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Average Price:</span>
                    <span className="text-sm font-medium">$80-110/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Professionals:</span>
                    <span className="text-sm font-medium">150+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Avg. Rating:</span>
                    <span className="text-sm font-medium">4.8/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Response Time:</span>
                    <span className="text-sm font-medium">1-2 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}