import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProfessionalCard from "@/components/professional-card";
import SearchBar from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { ServiceCategory, ProfessionalWithDetails } from "@shared/schema";

export default function Services() {
  const { slug } = useParams();
  const [location] = useLocation();
  const [sortBy, setSortBy] = useState("rating");
  const [priceRange, setPriceRange] = useState("all");

  const { data: category, isLoading: categoryLoading } = useQuery({
    queryKey: ["/api/categories", slug],
  });

  const { data: professionals, isLoading: professionalsLoading } = useQuery({
    queryKey: ["/api/professionals", category?.id],
    queryFn: () => 
      fetch(`/api/professionals?serviceCategory=${category?.id}`).then(res => res.json()),
    enabled: !!category?.id,
  });

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-64 mb-4" />
          <Skeleton className="h-4 w-96 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-80 w-full" />
            ))}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Category Not Found</h1>
            <Link href="/">
              <Button data-testid="button-back-home">Back to Home</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSearch = (service: string, searchLocation: string) => {
    // Filter professionals based on search criteria
    console.log("Search:", service, searchLocation);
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
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-6" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4" data-testid={`text-category-title-${category.slug}`}>
              {category.name}
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid={`text-category-description-${category.slug}`}>
              {category.description}
            </p>
            
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <Badge variant="secondary" className="mr-2">
                {category.name}
              </Badge>
              {professionals && (
                <span className="text-muted-foreground" data-testid="text-results-count">
                  {filteredProfessionals?.length || 0} professionals found
                </span>
              )}
            </div>
            
            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48" data-testid="select-sort-by">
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
                <SelectTrigger className="w-48" data-testid="select-price-range">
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
          {professionalsLoading ? (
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
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search criteria</p>
              <Link href="/">
                <Button data-testid="button-browse-all">Browse All Categories</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
