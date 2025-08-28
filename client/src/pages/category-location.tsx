import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Clock, Phone, Globe, ArrowRight } from "lucide-react";
import type { ServiceCategory, Professional, ProfessionalWithDetails, Country, City, Locality } from "@shared/schema";

export default function CategoryLocationPage() {
  const params = useParams();
  const { category, country, city, locality } = params;

  // Fetch category data
  const { data: categoryData } = useQuery<ServiceCategory>({
    queryKey: ["/api/categories", category],
    enabled: !!category,
  });

  // Fetch location data
  const { data: countries = [] } = useQuery<Country[]>({
    queryKey: ["/api/admin/countries"],
  });

  const { data: cities = [] } = useQuery<City[]>({
    queryKey: ["/api/admin/cities"],
  });

  const { data: localities = [] } = useQuery<Locality[]>({
    queryKey: ["/api/admin/localities"],
  });

  // Fetch professionals for this category and location
  const { data: professionals = [] } = useQuery<ProfessionalWithDetails[]>({
    queryKey: ["/api/professionals"],
    select: (data) => {
      let filtered = data;
      
      // Filter by category if specified
      if (categoryData?.id) {
        filtered = filtered.filter(prof => 
          prof.serviceCategories?.some(cat => cat.id === categoryData.id)
        );
      }
      
      // Filter by location if specified
      if (locality) {
        const localityData = localities.find(l => l.slug === locality);
        if (localityData) {
          filtered = filtered.filter(prof => 
            prof.location?.toLowerCase().includes(localityData.name.toLowerCase())
          );
        }
      } else if (city) {
        const cityData = cities.find(c => c.slug === city);
        if (cityData) {
          filtered = filtered.filter(prof => 
            prof.location?.toLowerCase().includes(cityData.name.toLowerCase())
          );
        }
      } else if (country) {
        const countryData = countries.find(c => c.code.toLowerCase() === country);
        if (countryData) {
          filtered = filtered.filter(prof => 
            prof.location?.toLowerCase().includes(countryData.name.toLowerCase())
          );
        }
      }
      
      return filtered;
    }
  });

  // Get location names for breadcrumb
  const getLocationName = () => {
    if (locality) {
      const localityData = localities.find(l => l.slug === locality);
      return localityData?.name;
    }
    if (city) {
      const cityData = cities.find(c => c.slug === city);
      return cityData?.name;
    }
    if (country) {
      const countryData = countries.find(c => c.code.toLowerCase() === country);
      return countryData?.name;
    }
    return "";
  };

  const locationName = getLocationName();
  const pageTitle = categoryData 
    ? `${categoryData.name}${locationName ? ` in ${locationName}` : ""}`
    : `Services${locationName ? ` in ${locationName}` : ""}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <span>Home</span>
            <ArrowRight className="h-4 w-4" />
            {country && (
              <>
                <span>{countries.find(c => c.code.toLowerCase() === country)?.name}</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
            {categoryData && (
              <>
                <span>{categoryData.name}</span>
                {(city || locality) && <ArrowRight className="h-4 w-4" />}
              </>
            )}
            {city && (
              <>
                <span>{cities.find(c => c.slug === city)?.name}</span>
                {locality && <ArrowRight className="h-4 w-4" />}
              </>
            )}
            {locality && (
              <span>{localities.find(l => l.slug === locality)?.name}</span>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{pageTitle}</h1>
          {categoryData?.description && (
            <p className="text-lg text-gray-600 max-w-3xl">{categoryData.description}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Professionals List */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Top Professionals {locationName && `in ${locationName}`}
                </h2>
                <span className="text-gray-600">{professionals.length} professionals found</span>
              </div>

              <div className="grid gap-6">
                {professionals.map((professional) => (
                  <Card key={professional.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {professional.avatar && (
                          <img
                            src={professional.avatar}
                            alt={professional.businessName || professional.user.firstName}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900">
                                {professional.businessName || `${professional.user.firstName} ${professional.user.lastName}`}
                              </h3>
                              <div className="flex items-center gap-2 text-gray-600 text-sm">
                                <MapPin className="h-4 w-4" />
                                <span>{professional.location}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 mb-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium">{professional.avgRating.toFixed(1)}</span>
                                <span className="text-gray-600">({professional.reviewCount} reviews)</span>
                              </div>
                              {professional.hourlyRate && (
                                <p className="text-lg font-semibold text-green-600">
                                  ${(professional.hourlyRate / 100).toFixed(0)}/hr
                                </p>
                              )}
                            </div>
                          </div>

                          {professional.bio && (
                            <p className="text-gray-600 mb-3 line-clamp-2">{professional.bio}</p>
                          )}

                          <div className="flex items-center gap-4 mb-3">
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>{professional.experience} years experience</span>
                            </div>
                            {professional.isVerified && (
                              <Badge variant="secondary" className="bg-green-100 text-green-800">
                                Verified
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                              {professional.serviceCategories?.slice(0, 3).map((cat) => (
                                <Badge key={cat.id} variant="outline">
                                  {cat.name}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Phone className="h-4 w-4 mr-1" />
                                Contact
                              </Button>
                              <Button size="sm">Get Quote</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {professionals.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No professionals found</h3>
                    <p className="text-gray-600 mb-4">
                      We couldn't find any professionals for this category and location.
                    </p>
                    <Button>Post Your Job</Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Get Started</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" size="lg">
                    Post Your Job
                  </Button>
                  <Button variant="outline" className="w-full">
                    Browse All Services
                  </Button>
                </CardContent>
              </Card>

              {/* Location Filter */}
              {!locality && cities.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Popular Cities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {cities.slice(0, 8).map((cityItem) => (
                        <a
                          key={cityItem.id}
                          href={`/en/${country}/${category ? `${category}/` : ''}${cityItem.slug}/`}
                          className="block text-sm text-blue-600 hover:underline"
                        >
                          {cityItem.name}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Related Services */}
              <Card>
                <CardHeader>
                  <CardTitle>Related Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <a href="#" className="block text-sm text-blue-600 hover:underline">
                      Business Consulting
                    </a>
                    <a href="#" className="block text-sm text-blue-600 hover:underline">
                      Marketing Services
                    </a>
                    <a href="#" className="block text-sm text-blue-600 hover:underline">
                      Legal Services
                    </a>
                    <a href="#" className="block text-sm text-blue-600 hover:underline">
                      Financial Planning
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}