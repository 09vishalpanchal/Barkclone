import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProfessionalCard from "@/components/professional-card";
import SearchBar from "@/components/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import type { ProfessionalWithDetails } from "@shared/schema";

export default function Professionals() {
  const [location] = useLocation();
  const [sortBy, setSortBy] = useState("rating");
  const [priceRange, setPriceRange] = useState("all");
  const [searchParams, setSearchParams] = useState({
    q: "",
    location: "",
    category: ""
  });

  // Parse URL search params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setSearchParams({
      q: urlParams.get("q") || "",
      location: urlParams.get("location") || "",
      category: urlParams.get("category") || ""
    });
  }, [location]);

  const { data: professionals, isLoading } = useQuery({
    queryKey: ["/api/search", searchParams],
    queryFn: () => {
      const params = new URLSearchParams();
      if (searchParams.q) params.set("q", searchParams.q);
      if (searchParams.location) params.set("location", searchParams.location);
      if (searchParams.category) params.set("category", searchParams.category);
      
      return fetch(`/api/search?${params.toString()}`).then(res => res.json());
    },
  });

  const handleSearch = (service: string, searchLocation: string) => {
    const newParams = {
      q: service,
      location: searchLocation,
      category: searchParams.category
    };
    setSearchParams(newParams);
    
    // Update URL
    const urlParams = new URLSearchParams();
    if (service) urlParams.set("q", service);
    if (searchLocation) urlParams.set("location", searchLocation);
    if (searchParams.category) urlParams.set("category", searchParams.category);
    
    window.history.pushState({}, "", `${window.location.pathname}?${urlParams.toString()}`);
  };

  const filteredProfessionals = professionals?.filter((prof: ProfessionalWithDetails) => {
    if (priceRange === "low" && prof.hourlyRate && prof.hourlyRate > 5000) return false;
    if (priceRange === "medium" && prof.hourlyRate && (prof.hourlyRate <= 5000 || prof.hourlyRate > 10000)) return false;
    if (priceRange === "high" && prof.hourlyRate && prof.hourlyRate <= 10000) return false;
    return true;
  })?.sort((a: ProfessionalWithDetails, b: ProfessionalWithDetails) => {
    switch (sortBy) {
      case "rating":
        return b.avgRating - a.avgRating;
      case "price-low":
        return (a.hourlyRate || 0) - (b.hourlyRate || 0);
      case "price-high":
        return (b.hourlyRate || 0) - (a.hourlyRate || 0);
      case "reviews":
        return b.reviewCount - a.reviewCount;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header Section */}
      <section className="bg-muted/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Find Professional Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Browse qualified professionals ready to help with your project
            </p>
            
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Search Results */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Active Filters */}
          {(searchParams.q || searchParams.location) && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Active Filters:</h3>
              <div className="flex flex-wrap gap-2">
                {searchParams.q && (
                  <Badge variant="secondary" data-testid="badge-search-query">
                    Service: {searchParams.q}
                  </Badge>
                )}
                {searchParams.location && (
                  <Badge variant="secondary" data-testid="badge-search-location">
                    Location: {searchParams.location}
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Filters and Results Count */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              {professionals && (
                <span className="text-muted-foreground" data-testid="text-professionals-count">
                  {filteredProfessionals?.length || 0} professionals found
                </span>
              )}
            </div>
            
            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48" data-testid="select-sort-professionals">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="reviews">Most Reviews</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-48" data-testid="select-price-filter">
                  <SelectValue placeholder="Price range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="low">Under $50/hr</SelectItem>
                  <SelectItem value="medium">$50-$100/hr</SelectItem>
                  <SelectItem value="high">Over $100/hr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Professional Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          ) : filteredProfessionals && filteredProfessionals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfessionals.map((professional: ProfessionalWithDetails) => (
                <ProfessionalCard key={professional.id} professional={professional} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-foreground mb-2">No professionals found</h3>
              <p className="text-muted-foreground mb-6">
                {searchParams.q || searchParams.location 
                  ? "Try adjusting your search criteria or browse all professionals"
                  : "No professionals are currently available"
                }
              </p>
              <div className="flex gap-4 justify-center">
                {(searchParams.q || searchParams.location) && (
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchParams({ q: "", location: "", category: "" });
                      window.history.pushState({}, "", window.location.pathname);
                    }}
                    data-testid="button-clear-search"
                  >
                    Clear Search
                  </Button>
                )}
                <Button 
                  onClick={() => window.location.href = "/"}
                  data-testid="button-browse-categories"
                >
                  Browse Categories
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
