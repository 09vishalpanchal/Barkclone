import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, Grid, List, ChevronRight, Star, Users, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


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

export default function AllServices() {
  const { country } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch categories
  const { data: categories = [], isLoading: categoriesLoading } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Fetch country info
  const { data: countryData } = useQuery<Country>({
    queryKey: ["/api/countries", country],
    enabled: !!country,
  });

  // Organize categories into parent-child structure
  const organizeCategories = (cats: ServiceCategory[]) => {
    const parentCategories = cats.filter(cat => cat.level === 1);
    const childCategories = cats.filter(cat => cat.level === 2);
    
    return parentCategories.map(parent => ({
      ...parent,
      children: childCategories.filter(child => child.parentId === parent.id),
      subcategoryCount: childCategories.filter(child => child.parentId === parent.id).length,
      professionalCount: Math.floor(Math.random() * 150) + 50, // Mock data for now
    }));
  };

  const organizedCategories = organizeCategories(categories);
  
  // Filter categories based on search
  const filteredCategories = organizedCategories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.children?.some(child => 
      child.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const popularCategories = [
    { name: "Home Cleaning", icon: "🧹", professionalCount: 245 },
    { name: "Plumbing", icon: "🔧", professionalCount: 189 },
    { name: "Electrical Work", icon: "⚡", professionalCount: 156 },
    { name: "Gardening", icon: "🌱", professionalCount: 234 },
    { name: "Pet Care", icon: "🐕", professionalCount: 178 },
    { name: "Photography", icon: "📸", professionalCount: 167 },
  ];

  const featuredServices = [
    {
      title: "Emergency Services",
      description: "24/7 emergency repair services",
      categories: ["Plumbing", "Electrical", "Locksmith"],
      urgent: true
    },
    {
      title: "Wedding Services", 
      description: "Complete wedding planning solutions",
      categories: ["Photography", "Catering", "Event Planning"],
      popular: true
    },
    {
      title: "Home Maintenance",
      description: "Regular home upkeep services", 
      categories: ["Cleaning", "Gardening", "Handyman"],
      trending: true
    }
  ];

  if (categoriesLoading) {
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              All Services in {countryData?.flag} {countryData?.name || country?.toUpperCase()}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Find trusted professionals for any service you need. From home repairs to special events, we've got you covered.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 h-12 text-lg border-2 border-gray-200 focus:border-primary"
                data-testid="input-service-search"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{categories.length}</div>
              <div className="text-sm text-gray-600">Service Categories</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">1,250+</div>
              <div className="text-sm text-gray-600">Professionals</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </CardContent>
          </Card>
        </div>

        {/* Popular Services */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularCategories.map((service, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{service.icon}</div>
                  <h3 className="font-semibold text-sm mb-1">{service.name}</h3>
                  <div className="text-xs text-gray-600 flex items-center justify-center">
                    <Users className="w-3 h-3 mr-1" />
                    {service.professionalCount}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Service Collections */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Service Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((collection, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg">{collection.title}</h3>
                    {collection.urgent && <Badge variant="destructive">Urgent</Badge>}
                    {collection.popular && <Badge className="bg-orange-100 text-orange-800">Popular</Badge>}
                    {collection.trending && <Badge className="bg-green-100 text-green-800">Trending</Badge>}
                  </div>
                  <p className="text-gray-600 mb-4">{collection.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {collection.categories.map((cat, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Categories Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">All Service Categories</h2>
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

          {/* Categories Display */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category) => (
                <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{category.icon || "🔧"}</div>
                        <div>
                          <h3 className="font-semibold text-lg">{category.name}</h3>
                          <p className="text-sm text-gray-600">
                            {category.subcategoryCount || 0} subcategories
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                    
                    {category.description && (
                      <p className="text-gray-600 mb-4 text-sm">{category.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        {category.professionalCount || 0} professionals
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                        4.8
                      </div>
                    </div>

                    {/* Subcategories Preview */}
                    {category.children && category.children.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap gap-1">
                          {category.children.slice(0, 3).map((child) => (
                            <Badge key={child.id} variant="secondary" className="text-xs">
                              {child.name}
                            </Badge>
                          ))}
                          {category.children.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{category.children.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCategories.map((category) => (
                <Card key={category.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1">
                        <div className="text-2xl">{category.icon || "🔧"}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                          <p className="text-gray-600 text-sm mb-2">{category.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {category.professionalCount || 0} professionals
                            </span>
                            <span className="flex items-center">
                              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                              4.8 rating
                            </span>
                            <span>{category.subcategoryCount || 0} subcategories</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                    
                    {/* Subcategories in List View */}
                    {category.children && category.children.length > 0 && (
                      <div className="mt-4 ml-12 pt-4 border-t border-gray-100">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                          {category.children.map((child) => (
                            <div key={child.id} className="text-sm text-gray-600 hover:text-primary cursor-pointer">
                              {child.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* How It Works */}
        <section className="bg-white rounded-lg border p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">1. Search & Compare</h3>
              <p className="text-gray-600">Browse categories and find the perfect professional for your needs.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">2. Get Quotes</h3>
              <p className="text-gray-600">Receive free quotes from up to 5 qualified professionals.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">3. Choose & Book</h3>
              <p className="text-gray-600">Compare quotes, read reviews, and book your preferred professional.</p>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Verified Professionals</h3>
              <p className="text-sm text-gray-600">All professionals are background checked and verified</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">5-Star Reviews</h3>
              <p className="text-sm text-gray-600">Read genuine reviews from real customers</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Fast Response</h3>
              <p className="text-sm text-gray-600">Get quotes within 24 hours or less</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                <Search className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Free to Use</h3>
              <p className="text-sm text-gray-600">No hidden fees - completely free for customers</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}