import { useState } from "react";
import { ChevronDown, ChevronRight, ArrowLeft, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useCountryDetection } from "@/hooks/use-country-detection";
import type { ServiceCategory } from "@shared/schema";

interface ExploreMenuProps {
  className?: string;
}

export default function ExploreMenu({ className = "" }: ExploreMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'category' | 'subcategory'>('main');
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<any>(null);
  const { currentCountry } = useCountryDetection();

  // Fetch categories and locations from database
  const { data: dbCategories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  const { data: dbCities = [] } = useQuery({
    queryKey: ["/api/admin/cities"],
    staleTime: 30 * 60 * 1000,
  });

  const { data: dbCountries = [] } = useQuery({
    queryKey: ["/api/admin/countries"], 
    staleTime: 30 * 60 * 1000,
  });

  // Create dynamic categories based on database + fallback structure
  const getMainCategories = () => {
    if (dbCategories && dbCategories.length > 0) {
      // Group by parent categories from database
      const parentCategories = dbCategories.filter((cat: any) => !cat.parentId);
      
      return parentCategories.map((parent: any) => {
        const subcategories = dbCategories
          .filter((cat: any) => cat.parentId === parent.id)
          .map((sub: any) => ({
            id: sub.id,
            name: sub.name,
            slug: sub.slug || sub.name.toLowerCase().replace(/\s+/g, '-')
          }));

        return {
          id: parent.id,
          name: parent.name,
          icon: getCategoryIcon(parent.name),
          subcategories
        };
      });
    }

    // Fallback static categories if database is empty
    return [
      {
        id: "business",
        name: "Business",
        icon: "💼",
        subcategories: [
          { id: "accounting", name: "Accounting", slug: "accounting" },
          { id: "business-consultation", name: "Business Consultation", slug: "business-consultation" },
          { id: "legal-services", name: "Legal Services", slug: "legal-services" },
          { id: "marketing", name: "Marketing", slug: "marketing" },
          { id: "web-design", name: "Web Design", slug: "web-design" }
        ]
      },
      {
        id: "house-home",
        name: "House & Home",
        icon: "🏠",
        subcategories: [
          { id: "house-cleaning", name: "House Cleaning", slug: "house-cleaning" },
          { id: "plumbing", name: "Plumbing", slug: "plumbing" },
          { id: "electrical", name: "Electrical", slug: "electrical" },
          { id: "gardening", name: "Gardening", slug: "gardening" },
          { id: "painting", name: "Painting", slug: "painting" }
        ]
      },
      {
        id: "health-wellness",
        name: "Health & Wellness",
        icon: "🏥",
        subcategories: [
          { id: "personal-training", name: "Personal Training", slug: "personal-training" },
          { id: "massage-therapy", name: "Massage Therapy", slug: "massage-therapy" },
          { id: "counseling", name: "Counseling", slug: "counseling" },
          { id: "nutrition", name: "Nutrition Coaching", slug: "nutrition" }
        ]
      },
      {
        id: "lessons-training",
        name: "Lessons & Training",
        icon: "📚",
        subcategories: [
          { id: "music-lessons", name: "Music Lessons", slug: "music-lessons" },
          { id: "tutoring", name: "Tutoring", slug: "tutoring" },
          { id: "language-lessons", name: "Language Lessons", slug: "language-lessons" },
          { id: "driving-lessons", name: "Driving Lessons", slug: "driving-lessons" }
        ]
      }
    ];
  };

  // Helper function to get category icons
  const getCategoryIcon = (categoryName: string): string => {
    const name = categoryName.toLowerCase();
    if (name.includes('business') || name.includes('professional')) return "💼";
    if (name.includes('home') || name.includes('house') || name.includes('repair')) return "🏠";
    if (name.includes('health') || name.includes('wellness') || name.includes('fitness')) return "🏥";
    if (name.includes('lesson') || name.includes('education') || name.includes('training')) return "📚";
    if (name.includes('wedding') || name.includes('event') || name.includes('party')) return "💐";
    if (name.includes('beauty') || name.includes('personal') || name.includes('care')) return "💅";
    if (name.includes('automotive') || name.includes('car') || name.includes('vehicle')) return "🚗";
    if (name.includes('food') || name.includes('catering') || name.includes('chef')) return "🍽️";
    return "🔧"; // Default icon
  };

  const mainCategories = getMainCategories();

  // Get dynamic cities based on current country and database
  const getCurrentCountryCities = () => {
    if (!currentCountry) return [];

    // Find current country in database
    const dbCountry = dbCountries.find((country: any) => 
      country.code.toLowerCase() === currentCountry.code.toLowerCase()
    );

    if (dbCountry && dbCities) {
      // Filter cities for current country
      const countryCities = dbCities
        .filter((city: any) => city.countryId === dbCountry.id)
        .map((city: any) => ({
          name: city.name,
          slug: city.slug || city.name.toLowerCase().replace(/\s+/g, '-')
        }))
        .slice(0, 8); // Limit to 8 cities

      if (countryCities.length > 0) {
        return countryCities;
      }
    }

    // Fallback to static cities by country
    const fallbackCities: Record<string, Array<{ name: string; slug: string }>> = {
      us: [
        { name: "New York", slug: "new-york" },
        { name: "Los Angeles", slug: "los-angeles" },
        { name: "Chicago", slug: "chicago" },
        { name: "Houston", slug: "houston" },
        { name: "Phoenix", slug: "phoenix" },
        { name: "Philadelphia", slug: "philadelphia" }
      ],
      uk: [
        { name: "London", slug: "london" },
        { name: "Manchester", slug: "manchester" },
        { name: "Birmingham", slug: "birmingham" },
        { name: "Liverpool", slug: "liverpool" },
        { name: "Bristol", slug: "bristol" },
        { name: "Sheffield", slug: "sheffield" }
      ],
      gb: [
        { name: "London", slug: "london" },
        { name: "Manchester", slug: "manchester" },
        { name: "Birmingham", slug: "birmingham" },
        { name: "Liverpool", slug: "liverpool" },
        { name: "Bristol", slug: "bristol" },
        { name: "Sheffield", slug: "sheffield" }
      ],
      ca: [
        { name: "Toronto", slug: "toronto" },
        { name: "Vancouver", slug: "vancouver" },
        { name: "Montreal", slug: "montreal" },
        { name: "Calgary", slug: "calgary" },
        { name: "Ottawa", slug: "ottawa" },
        { name: "Edmonton", slug: "edmonton" }
      ],
      au: [
        { name: "Sydney", slug: "sydney" },
        { name: "Melbourne", slug: "melbourne" },
        { name: "Brisbane", slug: "brisbane" },
        { name: "Perth", slug: "perth" },
        { name: "Adelaide", slug: "adelaide" },
        { name: "Gold Coast", slug: "gold-coast" }
      ],
      de: [
        { name: "Berlin", slug: "berlin" },
        { name: "Munich", slug: "munich" },
        { name: "Hamburg", slug: "hamburg" },
        { name: "Cologne", slug: "cologne" },
        { name: "Frankfurt", slug: "frankfurt" },
        { name: "Stuttgart", slug: "stuttgart" }
      ],
      fr: [
        { name: "Paris", slug: "paris" },
        { name: "Lyon", slug: "lyon" },
        { name: "Marseille", slug: "marseille" },
        { name: "Toulouse", slug: "toulouse" },
        { name: "Nice", slug: "nice" },
        { name: "Bordeaux", slug: "bordeaux" }
      ],
      in: [
        { name: "Mumbai", slug: "mumbai" },
        { name: "Delhi", slug: "delhi" },
        { name: "Bangalore", slug: "bangalore" },
        { name: "Hyderabad", slug: "hyderabad" },
        { name: "Chennai", slug: "chennai" },
        { name: "Kolkata", slug: "kolkata" }
      ]
    };

    return fallbackCities[currentCountry.code] || fallbackCities.us;
  };

  const cities = getCurrentCountryCities();

  const handleCategoryClick = (category: any) => {
    setSelectedCategory(category);
    setCurrentView('category');
  };

  const handleSubcategoryClick = (subcategory: any) => {
    setSelectedSubcategory(subcategory);
    setCurrentView('subcategory');
  };

  const handleBack = () => {
    if (currentView === 'subcategory') {
      setCurrentView('category');
      setSelectedSubcategory(null);
    } else if (currentView === 'category') {
      setCurrentView('main');
      setSelectedCategory(null);
    }
  };

  const resetMenu = () => {
    setCurrentView('main');
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      resetMenu();
    }
  };

  const renderMainCategories = () => (
    <div className="w-[320px] max-h-96 overflow-y-auto">
      <div className="py-2">
        <div className="px-4 py-2">
          <div className="text-sm font-semibold text-gray-900 mb-1">Browse by Category</div>
          <div className="text-xs text-gray-500">
            Find professionals in {currentCountry?.name || 'your area'}
          </div>
        </div>
        {mainCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors group"
            data-testid={`menu-category-${category.id}`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg">{category.icon}</span>
              <span className="text-sm font-medium text-gray-900 group-hover:text-primary">
                {category.name}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary" />
          </button>
        ))}
        
        {/* See all categories link */}
        <div className="px-4 pt-3 border-t mt-3">
          <Link
            href={`/${currentCountry?.code || 'us'}`}
            onClick={() => handleOpenChange(false)}
            className="text-sm text-primary hover:underline font-medium block py-2"
            data-testid="menu-see-all-categories"
          >
            See all categories →
          </Link>
        </div>
      </div>
    </div>
  );

  const renderCategoryView = () => (
    <div className="w-[320px] max-h-96 overflow-y-auto">
      {/* Header with back button */}
      <div className="flex items-center p-3 border-b bg-gray-50">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="mr-2 p-1 h-auto"
          data-testid="menu-back-button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex items-center space-x-2">
          <span className="text-lg">{selectedCategory?.icon}</span>
          <span className="font-medium text-sm">{selectedCategory?.name}</span>
        </div>
      </div>

      {/* Subcategories */}
      <div className="py-2">
        {selectedCategory?.subcategories?.map((subcategory: any) => (
          <button
            key={subcategory.id}
            onClick={() => handleSubcategoryClick(subcategory)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors group"
            data-testid={`menu-subcategory-${subcategory.id}`}
          >
            <span className="text-sm font-medium text-gray-900 group-hover:text-primary">
              {subcategory.name}
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary" />
          </button>
        ))}
        
        {/* See all services in this category */}
        <div className="px-4 pt-3 border-t mt-3">
          <Link
            href={`/${currentCountry?.code || 'us'}/${selectedCategory?.name?.toLowerCase().replace(/\s+/g, '-') || selectedCategory?.id}`}
            onClick={() => handleOpenChange(false)}
            className="text-sm text-primary hover:underline font-medium block py-2"
            data-testid={`menu-see-all-${selectedCategory?.id}`}
          >
            See all {selectedCategory?.name} services →
          </Link>
        </div>
      </div>
    </div>
  );

  const renderSubcategoryView = () => (
    <div className="w-[320px] max-h-96 overflow-y-auto">
      {/* Header with back button */}
      <div className="flex items-center p-3 border-b bg-gray-50">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="mr-2 p-1 h-auto"
          data-testid="menu-back-button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex flex-col">
          <span className="font-medium text-sm">{selectedSubcategory?.name}</span>
          <span className="text-xs text-gray-500">{selectedCategory?.name}</span>
        </div>
      </div>

      {/* Location menu - cities */}
      <div className="py-2">
        <div className="px-4 py-2">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg">{currentCountry?.flag || '🌍'}</span>
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-semibold text-gray-900">
              Popular cities in {currentCountry?.name || 'your country'}
            </span>
          </div>
        </div>
        
        {/* Popular cities */}
        <div className="grid grid-cols-1 gap-1 px-4">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/${currentCountry?.code || 'us'}/${selectedSubcategory?.slug}/${city.slug}`}
              onClick={() => handleOpenChange(false)}
              className="text-sm text-primary hover:underline py-2 px-2 hover:bg-gray-50 rounded transition-colors"
              data-testid={`menu-city-${city.slug}-${selectedSubcategory?.id}`}
            >
              {selectedSubcategory?.name} in {city.name}
            </Link>
          ))}
        </div>
        
        {/* See all in this service category */}
        <div className="px-4 pt-3 border-t mt-3">
          <Link
            href={`/${currentCountry?.code || 'us'}/${selectedSubcategory?.slug}`}
            onClick={() => handleOpenChange(false)}
            className="text-sm text-primary hover:underline font-medium block py-2"
            data-testid={`menu-see-all-${selectedSubcategory?.id}`}
          >
            See all {selectedSubcategory?.name} →
          </Link>
        </div>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case 'category':
        return renderCategoryView();
      case 'subcategory':
        return renderSubcategoryView();
      default:
        return renderMainCategories();
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={`flex items-center space-x-1 ${className}`}
          data-testid="explore-menu-trigger"
        >
          <span>Explore</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="start" 
        className="p-0 overflow-hidden"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <div className="overflow-hidden">
          {renderCurrentView()}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}