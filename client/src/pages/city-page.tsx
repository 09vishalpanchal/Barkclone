import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, MapPin, Star, Users, Clock, Filter, Grid, List, ChevronRight, Phone, Award } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ReviewSection } from "@/components/ReviewSection";
import { useSEO, generateBreadcrumbSchema, generateOrganizationSchema, generateServiceSchema } from "@/hooks/useSEO";

interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
  parentId: string | null;
  level: number;
}

interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
}

interface City {
  id: string;
  name: string;
  countryId: string;
}

interface Locality {
  id: string;
  name: string;
  slug: string;
  cityId: string;
}

interface Professional {
  id: string;
  businessName: string;
  bio: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  experience: number;
  location: string;
  avatar: string;
  isVerified: boolean;
  phone?: string;
  responseTime?: string;
  completedJobs?: number;
  specialties?: string[];
}

export default function CityPage() {
  const { country, category: categorySlug, city: cityName } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("rating");
  const [filterBy, setFilterBy] = useState("all");

  // Fetch category details
  const { data: category, isLoading: categoryLoading } = useQuery<ServiceCategory>({
    queryKey: ["/api/categories", categorySlug],
    enabled: !!categorySlug,
  });

  // Fetch country info
  const { data: countryData } = useQuery<Country>({
    queryKey: ["/api/countries", country],
    enabled: !!country,
  });

  // Fetch cities to find the current city
  const { data: cities = [] } = useQuery<City[]>({
    queryKey: ["/api/admin/cities"],
    retry: false,
  });

  // Fetch localities for the current city
  const { data: localities = [] } = useQuery<Locality[]>({
    queryKey: ["/api/admin/localities"],
    retry: false,
  });

  // Find the current city from database
  const currentCity = cities.find(city => city.name.toLowerCase().replace(/\s+/g, '-') === cityName);
  
  // Get city data (either from database or fallback)
  const cityData = currentCity ? {
    id: currentCity.id,
    name: currentCity.name,
    population: "2.5M", // Mock data for display
    avgResponseTime: "2 hours",
    totalProfessionals: 156
  } : {
    id: "city1",
    name: cityName ? cityName.charAt(0).toUpperCase() + cityName.slice(1) : "City",
    population: "2.5M",
    avgResponseTime: "2 hours",
    totalProfessionals: 156
  };

  // Filter localities for the current city
  const cityLocalities = localities.filter(locality => locality.cityId === cityData.id);

  // Fetch professionals for this category and city
  const { data: professionals = [] } = useQuery<Professional[]>({
    queryKey: ["/api/professionals", categorySlug, country, cityName],
    queryFn: () => {
      // Mock data for city-specific professionals
      return Promise.resolve([
        {
          id: "prof1",
          businessName: `${cityData.name} ${category?.name || ''} Experts`,
          bio: `Leading ${category?.name?.toLowerCase() || 'service'} provider in ${cityData.name} with comprehensive local expertise and fast response times.`,
          rating: 4.9,
          reviewCount: 89,
          hourlyRate: 85,
          experience: 12,
          location: `${cityData.name}, ${countryData?.name || country?.toUpperCase()}`,
          avatar: "",
          isVerified: true,
          phone: "+44 20 7946 0958",
          responseTime: "Usually responds within 1 hour",
          completedJobs: 234,
          specialties: ["Emergency repairs", "Consultations", "Maintenance"]
        },
        {
          id: "prof2",
          businessName: `Elite ${category?.name || 'Services'} ${cityData.name}`,
          bio: `Professional ${category?.name?.toLowerCase() || 'service'} specialists serving ${cityData.name} and surrounding areas with 24/7 availability.`,
          rating: 4.8,
          reviewCount: 156,
          hourlyRate: 75,
          experience: 8,
          location: `${cityData.name} City Centre`,
          avatar: "",
          isVerified: true,
          phone: "+44 20 7946 0959",
          responseTime: "Usually responds within 30 minutes",
          completedJobs: 189,
          specialties: ["Quick fixes", "Large projects", "Warranty work"]
        },
        {
          id: "prof3",
          businessName: `${cityData.name} ${category?.name || 'Pro'} Solutions`,
          bio: `Local ${category?.name?.toLowerCase() || 'service'} business with deep community roots and commitment to quality workmanship.`,
          rating: 4.7,
          reviewCount: 67,
          hourlyRate: 65,
          experience: 15,
          location: `Greater ${cityData.name} Area`,
          avatar: "",
          isVerified: false,
          phone: "+44 20 7946 0960",
          responseTime: "Usually responds within 2 hours",
          completedJobs: 145,
          specialties: ["Eco-friendly solutions", "Budget options", "Custom work"]
        }
      ]);
    },
    enabled: !!categorySlug && !!country && !!cityName,
  });

  // Filter and sort professionals
  const filteredProfessionals = professionals
    .filter(prof => {
      if (filterBy === "verified") return prof.isVerified;
      if (filterBy === "fastResponse") return prof.responseTime?.includes("30 minutes") || prof.responseTime?.includes("1 hour");
      return true;
    })
    .filter(prof => 
      searchQuery === "" || 
      prof.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prof.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prof.specialties?.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "rating": return b.rating - a.rating;
        case "price": return a.hourlyRate - b.hourlyRate;
        case "experience": return b.experience - a.experience;
        case "reviews": return b.reviewCount - a.reviewCount;
        default: return 0;
      }
    });

  // SEO implementation - always call hook, but conditionally set data
  useSEO({
    title: category && countryData && cityData
      ? `${category.name} Services in ${cityData.name}, ${countryData.name} | BarkClone`
      : `Professional Services | BarkClone`,
    description: category && countryData && cityData
      ? `Find expert ${category.name.toLowerCase()} professionals in ${cityData.name}, ${countryData.name}. Local verified specialists with great reviews. Compare quotes and hire the best ${category.name.toLowerCase()} services in your area.`
      : 'Find local professional services. Compare quotes and hire verified experts.',
    keywords: category && countryData && cityData
      ? `${category.name.toLowerCase()} ${cityData.name.toLowerCase()}, ${category.name.toLowerCase()} services ${cityData.name.toLowerCase()}, ${cityData.name.toLowerCase()} ${category.name.toLowerCase()} professionals, local ${category.name.toLowerCase()}`
      : 'professional services, local professionals',
    canonicalUrl: `${window.location.origin}/${country}/${categorySlug}/${cityName}`,
    ogTitle: category && countryData && cityData
      ? `${category.name} Services in ${cityData.name}, ${countryData.name}`
      : 'Professional Services',
    ogDescription: category && cityData
      ? `Connect with top-rated ${category.name.toLowerCase()} professionals in ${cityData.name}. Local expertise, verified reviews, instant quotes.`
      : 'Connect with professional services.',
    ogType: 'website',
    schema: category && countryData && cityData ? {
      "@context": "https://schema.org",
      "@graph": [
        generateOrganizationSchema(),
        generateBreadcrumbSchema([
          { name: "Home", url: window.location.origin },
          { name: countryData.name, url: `${window.location.origin}/${country}` },
          { name: category.name, url: `${window.location.origin}/${country}/${categorySlug}` },
          { name: `${category.name} in ${cityData.name}`, url: `${window.location.origin}/${country}/${categorySlug}/${cityName}` }
        ]),
        generateServiceSchema(
          `${category.name} in ${cityData.name}`,
          `Professional ${category.name} services in ${cityData.name}, ${countryData.name}`,
          `${cityData.name}, ${countryData.name}`
        )
      ]
    } : generateOrganizationSchema()
  });

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href={`/${country}`}>
                  {countryData?.flag} {countryData?.name || country?.toUpperCase()}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href={`/${country}/services`}>
                  All Services
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href={`/${country}/${categorySlug}`}>
                  {category?.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{cityData.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-6">
              <div className="text-4xl">{category?.icon || "🔧"}</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {category?.name} in {cityData.name}
                </h1>
                <p className="text-lg text-gray-600">
                  Find trusted {category?.name?.toLowerCase()} professionals in {cityData.name}, {countryData?.name}
                </p>
              </div>
            </div>

            {/* City Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-primary">{cityData.totalProfessionals}+</div>
                <div className="text-sm text-gray-600">Local Professionals</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-primary">{cityData.avgResponseTime}</div>
                <div className="text-sm text-gray-600">Avg Response Time</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-primary">4.8★</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-primary">98%</div>
                <div className="text-sm text-gray-600">Job Completion</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder={`Search ${category?.name?.toLowerCase()} professionals in ${cityData.name}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
                data-testid="input-professional-search"
              />
            </div>
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price">Lowest Price</SelectItem>
                  <SelectItem value="experience">Most Experience</SelectItem>
                  <SelectItem value="reviews">Most Reviews</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Professionals</SelectItem>
                  <SelectItem value="verified">Verified Only</SelectItem>
                  <SelectItem value="fastResponse">Fast Response</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              {filteredProfessionals.length} {category?.name?.toLowerCase()} professionals in {cityData.name}
            </p>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                data-testid="button-grid-view"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                data-testid="button-list-view"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Professionals List/Grid */}
        {filteredProfessionals.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No professionals found</h3>
            <p className="text-gray-600">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProfessionals.map((professional) => (
                  <Card key={professional.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                            {professional.avatar ? (
                              <img src={professional.avatar} alt={professional.businessName} className="w-full h-full rounded-full object-cover" />
                            ) : (
                              <Users className="w-6 h-6 text-gray-600" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{professional.businessName}</h3>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <span className="flex items-center">
                                <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                                {professional.rating} ({professional.reviewCount})
                              </span>
                              {professional.isVerified && (
                                <Badge variant="secondary" className="text-xs">
                                  <Award className="w-3 h-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {professional.bio}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Experience</span>
                          <span className="font-medium">{professional.experience} years</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Completed Jobs</span>
                          <span className="font-medium">{professional.completedJobs}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Response Time</span>
                          <span className="font-medium text-green-600">{professional.responseTime}</span>
                        </div>
                      </div>

                      {professional.specialties && (
                        <div className="mb-4">
                          <p className="text-xs text-gray-600 mb-2">Specialties:</p>
                          <div className="flex flex-wrap gap-1">
                            {professional.specialties.slice(0, 3).map((specialty, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="font-semibold text-primary text-lg">
                          £{professional.hourlyRate}/hr
                        </div>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Get Quote
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProfessionals.map((professional) => (
                  <Card key={professional.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                            {professional.avatar ? (
                              <img src={professional.avatar} alt={professional.businessName} className="w-full h-full rounded-full object-cover" />
                            ) : (
                              <Users className="w-8 h-8 text-gray-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-semibold text-xl">{professional.businessName}</h3>
                              {professional.isVerified && (
                                <Badge variant="secondary">
                                  <Award className="w-3 h-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-4 mb-3">
                              <span className="flex items-center text-sm">
                                <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                                {professional.rating} ({professional.reviewCount} reviews)
                              </span>
                              <span className="flex items-center text-sm text-gray-600">
                                <MapPin className="w-4 h-4 mr-1" />
                                {professional.location}
                              </span>
                              <span className="flex items-center text-sm text-gray-600">
                                <Clock className="w-4 h-4 mr-1" />
                                {professional.experience} years exp
                              </span>
                            </div>
                            
                            <p className="text-gray-600 mb-3">{professional.bio}</p>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                              <div>
                                <span className="text-gray-600">Completed Jobs:</span>
                                <span className="font-medium ml-1">{professional.completedJobs}</span>
                              </div>
                              <div>
                                <span className="text-gray-600">Response:</span>
                                <span className="font-medium ml-1 text-green-600">Fast</span>
                              </div>
                              {professional.phone && (
                                <div>
                                  <span className="text-gray-600">Phone:</span>
                                  <span className="font-medium ml-1">{professional.phone}</span>
                                </div>
                              )}
                            </div>

                            {professional.specialties && (
                              <div className="flex flex-wrap gap-2">
                                {professional.specialties.map((specialty, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {specialty}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <div className="font-bold text-xl text-primary mb-2">
                            £{professional.hourlyRate}/hr
                          </div>
                          <Button className="bg-primary hover:bg-primary/90 mb-2">
                            Get Quote
                          </Button>
                          <div className="text-xs text-gray-600">
                            {professional.responseTime}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}

        {/* Local Area Information */}
        <section className="mt-12 bg-white rounded-lg border p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {category?.name} Services in {cityData.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Why Choose Local Professionals?</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  <span>Fast response times in {cityData.name} area</span>
                </li>
                <li className="flex items-start">
                  <Users className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  <span>Deep knowledge of local regulations and requirements</span>
                </li>
                <li className="flex items-start">
                  <Award className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  <span>Established reputation in the local community</span>
                </li>
                <li className="flex items-start">
                  <Clock className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  <span>Same-day service availability</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Popular {category?.name} Areas in {cityData.name}</h3>
              <div className="grid grid-cols-2 gap-3">
                {cityLocalities.length > 0 ? (
                  cityLocalities.slice(0, 6).map((locality) => (
                    <a 
                      key={locality.id}
                      href={`/${country}/${categorySlug}/${cityName}/${locality.slug}`}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-primary/10 transition-colors"
                      data-testid={`link-locality-${locality.slug}`}
                    >
                      <span className="text-sm font-medium">{locality.name}</span>
                      <span className="text-xs text-gray-600">{Math.floor(Math.random() * 30) + 10}+ pros</span>
                    </a>
                  ))
                ) : (
                  ["City Centre", "North District", "South District", "East Side", "West End", "Suburbs"].map((area, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium">{area}</span>
                      <span className="text-xs text-gray-600">{Math.floor(Math.random() * 30) + 10}+ pros</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Localities Section */}
        {cityLocalities.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {category?.name} Services by Area in {cityData.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cityLocalities.map((locality) => (
                <Card key={locality.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <a 
                      href={`/${country}/${categorySlug}/${cityName}/${locality.slug}`}
                      className="block text-center hover:text-primary transition-colors"
                      data-testid={`link-locality-card-${locality.slug}`}
                    >
                      <div className="text-2xl mb-2">📍</div>
                      <h3 className="font-semibold text-sm mb-1">{locality.name}</h3>
                      <div className="text-xs text-gray-600">
                        {category?.name} Services
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Customer Reviews Section */}
        {category && countryData && (
          <ReviewSection 
            title={`${category.name} Reviews in ${cityData.name}, ${countryData.name}`}
            categoryId={category.id}
            countryId={countryData.id}
            limit={9}
          />
        )}
      </div>
    </div>
  );
}