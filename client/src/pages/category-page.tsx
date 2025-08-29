import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, Grid, List, ChevronRight, Star, Users, Clock, MapPin, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  children?: ServiceCategory[];
  subcategoryCount?: number;
  professionalCount?: number;
}

interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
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
}

interface City {
  id: string;
  name: string;
  slug: string;
  countryId: string;
}

export default function CategoryPage() {
  const { country, category: categorySlug } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Fetch category details
  const { data: category, isLoading: categoryLoading } = useQuery<ServiceCategory>({
    queryKey: ["/api/categories", categorySlug],
    enabled: !!categorySlug,
  });

  // Fetch all categories to build hierarchy
  const { data: allCategories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Fetch country info
  const { data: countryData } = useQuery<Country>({
    queryKey: ["/api/countries", country],
    enabled: !!country,
  });

  // Fetch professionals for this category
  const { data: professionals = [] } = useQuery<Professional[]>({
    queryKey: ["/api/professionals", categorySlug, country],
    enabled: !!categorySlug && !!country,
  });

  // Fetch cities for city links
  const { data: cities = [] } = useQuery<City[]>({
    queryKey: ["/api/admin/cities"],
    retry: false,
  });

  // Get subcategories for this category
  const subcategories = allCategories.filter(cat => 
    cat.parentId === category?.id && cat.level === (category?.level || 0) + 1
  );

  // Filter subcategories based on search
  const filteredSubcategories = subcategories.filter(subcat =>
    subcat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    subcat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isMainCategory = category?.level === 1;
  const hasSubcategories = subcategories.length > 0;

  // SEO implementation - always call hook, but conditionally set data
  useSEO({
    title: category && countryData 
      ? `${category.name} Services in ${countryData.name} | BarkClone`
      : 'Professional Services | BarkClone',
    description: category && countryData
      ? `Find trusted ${category.name.toLowerCase()} professionals in ${countryData.name}. Compare quotes, read reviews, and hire verified experts. ${category.description || `Professional ${category.name.toLowerCase()} services for all your needs.`}`
      : 'Find trusted professional services. Compare quotes and hire verified experts.',
    keywords: category && countryData
      ? `${category.name.toLowerCase()}, ${category.name.toLowerCase()} services, ${category.name.toLowerCase()} professionals, ${countryData.name.toLowerCase()} ${category.name.toLowerCase()}, hire ${category.name.toLowerCase()}`
      : 'professional services, hire experts, get quotes',
    canonicalUrl: `${window.location.origin}/${country}/${categorySlug}`,
    ogTitle: category && countryData 
      ? `${category.name} Services in ${countryData.name}`
      : 'Professional Services',
    ogDescription: category 
      ? `Find and hire verified ${category.name.toLowerCase()} professionals. Get free quotes and compare local experts.`
      : 'Find and hire verified professionals. Get free quotes and compare local experts.',
    ogType: 'website',
    schema: category && countryData ? {
      "@context": "https://schema.org",
      "@graph": [
        generateOrganizationSchema(),
        generateBreadcrumbSchema([
          { name: "Home", url: window.location.origin },
          { name: countryData.name, url: `${window.location.origin}/${country}` },
          { name: "All Services", url: `${window.location.origin}/${country}/services` },
          { name: category.name, url: `${window.location.origin}/${country}/${categorySlug}` }
        ]),
        generateServiceSchema(
          category.name,
          category.description || `Professional ${category.name} services`,
          countryData.name
        )
      ]
    } : generateOrganizationSchema()
  });

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!categoryLoading && !category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-6">The category you're looking for doesn't exist.</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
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
                <BreadcrumbPage>{category?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-6">
              <div className="text-5xl">{category?.icon || "🔧"}</div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  {category?.name} in {countryData?.name || country?.toUpperCase()}
                </h1>
                {category?.description && (
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {category.description}
                  </p>
                )}
              </div>
            </div>

            {/* Category Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{subcategories.length}</div>
                <div className="text-sm text-gray-600">Subcategories</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{professionals.length}+</div>
                <div className="text-sm text-gray-600">Professionals</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">4.9</div>
                <div className="text-sm text-gray-600">Avg Rating</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">24h</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
            </div>

            {/* Search Bar for Subcategories */}
            {hasSubcategories && (
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder={`Search ${category?.name?.toLowerCase()} services...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 h-12 text-lg border-2 border-gray-200 focus:border-primary"
                  data-testid="input-subcategory-search"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Subcategories Section */}
        {hasSubcategories && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {category?.name} Services
              </h2>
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

            {filteredSubcategories.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No services found</h3>
                <p className="text-gray-600">Try adjusting your search terms.</p>
              </div>
            ) : (
              <>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSubcategories.map((subcategory) => (
                      <Card key={subcategory.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="text-2xl">{subcategory.icon || "⚙️"}</div>
                              <div>
                                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                  {subcategory.name}
                                </h3>
                                <div className="text-sm text-gray-600 flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {Math.floor(Math.random() * 50) + 20} professionals
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                          </div>
                          
                          {subcategory.description && (
                            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                              {subcategory.description}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-gray-600">
                              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                              4.{Math.floor(Math.random() * 3) + 7}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-1" />
                              Quick quotes
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredSubcategories.map((subcategory) => (
                      <Card key={subcategory.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 flex-1">
                              <div className="text-2xl">{subcategory.icon || "⚙️"}</div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                                  {subcategory.name}
                                </h3>
                                {subcategory.description && (
                                  <p className="text-gray-600 text-sm mb-2">{subcategory.description}</p>
                                )}
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <span className="flex items-center">
                                    <Users className="w-4 h-4 mr-1" />
                                    {Math.floor(Math.random() * 50) + 20} professionals
                                  </span>
                                  <span className="flex items-center">
                                    <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                                    4.{Math.floor(Math.random() * 3) + 7} rating
                                  </span>
                                  <span className="flex items-center">
                                    <Clock className="w-4 h-4 mr-1" />
                                    Fast response
                                  </span>
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* Featured Professionals Section */}
        {professionals.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Top {category?.name} Professionals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {professionals.slice(0, 6).map((professional) => (
                <Card key={professional.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                        {professional.avatar ? (
                          <img src={professional.avatar} alt={professional.businessName} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <Users className="w-6 h-6 text-gray-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{professional.businessName}</h3>
                          {professional.isVerified && (
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                            {professional.rating} ({professional.reviewCount})
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {professional.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {professional.bio && (
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {professional.bio}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        {professional.experience} years experience
                      </div>
                      <div className="font-semibold text-primary">
                        ${professional.hourlyRate}/hr
                      </div>
                    </div>
                    
                    <Button className="w-full mt-4" size="sm">
                      Get Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {professionals.length > 6 && (
              <div className="text-center mt-6">
                <Button variant="outline">
                  View All {category?.name} Professionals
                </Button>
              </div>
            )}
          </section>
        )}

        {/* How It Works for This Category */}
        <section className="bg-white rounded-lg border p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How to Get {category?.name} Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">1. Describe Your Project</h3>
              <p className="text-gray-600">
                Tell us what {category?.name?.toLowerCase()} service you need and your requirements.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">2. Get Matched</h3>
              <p className="text-gray-600">
                We'll connect you with up to 5 qualified {category?.name?.toLowerCase()} professionals.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">3. Choose & Book</h3>
              <p className="text-gray-600">
                Compare quotes, read reviews, and book your preferred professional.
              </p>
            </div>
          </div>
        </section>

        {/* Related Categories */}
        {isMainCategory && allCategories.filter(cat => cat.level === 1 && cat.id !== category?.id).length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {allCategories
                .filter(cat => cat.level === 1 && cat.id !== category?.id)
                .slice(0, 8)
                .map((relatedCategory) => (
                  <Card key={relatedCategory.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl mb-2">{relatedCategory.icon || "🔧"}</div>
                      <h3 className="font-semibold text-sm">{relatedCategory.name}</h3>
                      <div className="text-xs text-gray-600 mt-1">
                        {allCategories.filter(cat => cat.parentId === relatedCategory.id).length} services
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </section>
        )}

        {/* Popular Cities Section */}
        {category && countryData && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {category.name} Services by City in {countryData.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cities
                .filter(city => city.countryId === countryData.id)
                .slice(0, 8)
                .map((city) => (
                  <Card key={city.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <a 
                        href={`/${country}/${categorySlug}/${city.slug}`}
                        className="block text-center hover:text-primary transition-colors"
                        data-testid={`link-city-${city.slug}`}
                      >
                        <div className="text-2xl mb-2">🏙️</div>
                        <h3 className="font-semibold text-sm mb-1">{city.name}</h3>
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
      </div>

      {/* Customer Reviews Section - Full Width */}
      {category && countryData && (
        <div className="bg-gray-50 border-t pt-16 mt-8">
          <div className="container mx-auto px-4">
            <ReviewSection 
              title={`${category.name} Reviews in ${countryData.name}`}
              categoryId={category.id}
              countryId={countryData.id}
              limit={9}
            />
          </div>
        </div>
      )}
    </div>
  );
}