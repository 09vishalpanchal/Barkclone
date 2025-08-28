import { useState } from "react";
import { ChevronDown, ChevronRight, ArrowLeft } from "lucide-react";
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

interface Category {
  id: string;
  name: string;
  slug: string;
  subcategories?: Category[];
}

interface ExploreMenuProps {
  className?: string;
}

export default function ExploreMenu({ className = "" }: ExploreMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [history, setHistory] = useState<Category[]>([]);
  const { currentCountry } = useCountryDetection();

  // Fetch categories from database
  const { data: dbCategories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Convert database categories to menu format with popular subcategories
  const categories: Category[] = dbCategories
    .filter(cat => cat.level === 1 && cat.isActive)
    .map(mainCat => ({
      id: mainCat.slug,
      name: mainCat.name,
      slug: mainCat.slug,
      subcategories: getPopularSubcategories(mainCat.slug)
    }));

  // Popular subcategories for each main category
  function getPopularSubcategories(categorySlug: string): Category[] {
    const popularServices: Record<string, Category[]> = {
      "business-services": [
        { id: "accounting", name: "Accounting", slug: "accounting" },
        { id: "web-design", name: "Web Design", slug: "web-design" },
        { id: "business-consultation", name: "Business Consulting", slug: "business-consulting" },
        { id: "legal-services", name: "Legal Services", slug: "legal-services" },
        { id: "marketing", name: "Marketing", slug: "marketing" },
      ],
      "health-wellbeing": [
        { id: "personal-training", name: "Personal Training", slug: "personal-training" },
        { id: "massage-therapy", name: "Massage Therapy", slug: "massage-therapy" },
        { id: "counseling", name: "Counseling", slug: "counseling" },
        { id: "nutrition", name: "Nutrition Coaching", slug: "nutrition" },
        { id: "yoga", name: "Yoga Instruction", slug: "yoga" },
      ],
      "home-garden": [
        { id: "house-cleaning", name: "House Cleaning", slug: "house-cleaning" },
        { id: "plumbing", name: "Plumbing", slug: "plumbing" },
        { id: "electrical", name: "Electrical", slug: "electrical" },
        { id: "gardening", name: "Gardening", slug: "gardening" },
        { id: "painting", name: "Painting", slug: "painting" },
      ],
      "lessons-training": [
        { id: "music-lessons", name: "Music Lessons", slug: "music-lessons" },
        { id: "tutoring", name: "Tutoring", slug: "tutoring" },
        { id: "language-lessons", name: "Language Lessons", slug: "language-lessons" },
        { id: "driving-lessons", name: "Driving Lessons", slug: "driving-lessons" },
      ],
      "weddings-events": [
        { id: "wedding-photography", name: "Wedding Photography", slug: "wedding-photography" },
        { id: "catering", name: "Catering", slug: "catering" },
        { id: "event-planning", name: "Event Planning", slug: "event-planning" },
        { id: "dj-services", name: "DJ Services", slug: "dj-services" },
      ],
      "other-services": [
        { id: "pet-services", name: "Pet Services", slug: "pet-services" },
        { id: "transportation", name: "Transportation", slug: "transportation" },
        { id: "childcare", name: "Childcare", slug: "childcare" },
        { id: "eldercare", name: "Elder Care", slug: "eldercare" },
      ]
    };

    return popularServices[categorySlug] || [];
  }

  // Popular cities by country
  const citiesByCountry: Record<string, Array<{ name: string; slug: string }>> = {
    us: [
      { name: "New York", slug: "new-york" },
      { name: "Los Angeles", slug: "los-angeles" },
      { name: "Chicago", slug: "chicago" },
      { name: "Houston", slug: "houston" },
      { name: "Phoenix", slug: "phoenix" },
      { name: "Philadelphia", slug: "philadelphia" }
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
    ]
  };

  const cities = citiesByCountry[currentCountry?.code || 'gb'] || citiesByCountry.gb;

  const handleCategoryClick = (category: Category) => {
    if (category.subcategories && category.subcategories.length > 0) {
      setHistory([...history, currentCategory].filter(Boolean));
      setCurrentCategory(category);
    } else {
      // This is a leaf category, close menu
      setIsOpen(false);
      setCurrentCategory(null);
      setHistory([]);
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setCurrentCategory(previous);
      setHistory(history.slice(0, -1));
    } else {
      setCurrentCategory(null);
    }
  };

  const resetMenu = () => {
    setCurrentCategory(null);
    setHistory([]);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      resetMenu();
    }
  };

  const renderCurrentLevel = () => {
    const categoriesToShow = currentCategory?.subcategories || categories;
    
    return (
      <div className="min-w-[280px] max-h-96 overflow-y-auto">
        {/* Header with back button */}
        {currentCategory && (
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
            <span className="font-medium text-sm">{currentCategory.name}</span>
          </div>
        )}

        {/* Categories list */}
        <div className="py-2">
          {categoriesToShow.map((category) => {
            const hasSubcategories = category.subcategories && category.subcategories.length > 0;
            
            if (hasSubcategories) {
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                  data-testid={`menu-category-${category.id}`}
                >
                  <span className="text-sm font-medium">{category.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              );
            } else {
              // Leaf category - show cities with Bark.com URL format
              return (
                <div key={category.id} className="px-4 py-2">
                  <div className="text-sm font-medium text-gray-900 mb-2">{category.name}</div>
                  <div className="grid grid-cols-1 gap-1">
                    {cities.slice(0, 6).map((city) => (
                      <Link
                        key={city.slug}
                        href={`/en/${currentCountry?.code || 'gb'}/${category.slug}/${city.slug}`}
                        onClick={() => handleOpenChange(false)}
                        className="text-sm text-primary hover:underline py-1"
                        data-testid={`menu-city-${city.slug}-${category.id}`}
                      >
                        {category.name} in {city.name}
                      </Link>
                    ))}
                  </div>
                  
                  {/* View all link */}
                  <Link
                    href={`/en/${currentCountry?.code || 'gb'}/${category.slug}`}
                    onClick={() => handleOpenChange(false)}
                    className="text-sm text-primary hover:underline py-1 font-medium mt-2 block"
                    data-testid={`menu-view-all-${category.id}`}
                  >
                    View all {category.name} →
                  </Link>
                </div>
              );
            }
          })}
        </div>
      </div>
    );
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
        {renderCurrentLevel()}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}