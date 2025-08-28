import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "wouter";
import { useCountryDetection } from "@/hooks/use-country-detection";

interface Category {
  id: string;
  name: string;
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

  // Hierarchical category structure
  const categories: Category[] = [
    {
      id: "business",
      name: "Business",
      subcategories: [
        {
          id: "accounting",
          name: "Accounting",
          subcategories: [
            { id: "tax-preparation", name: "Tax Preparation" },
            { id: "bookkeeping", name: "Bookkeeping" },
            { id: "financial-planning", name: "Financial Planning" }
          ]
        },
        {
          id: "business-consultation",
          name: "Business Consultation",
          subcategories: [
            { id: "startup-consulting", name: "Startup Consulting" },
            { id: "marketing-strategy", name: "Marketing Strategy" },
            { id: "hr-consulting", name: "HR Consulting" }
          ]
        },
        {
          id: "legal-services",
          name: "Legal Services",
          subcategories: [
            { id: "business-law", name: "Business Law" },
            { id: "contract-review", name: "Contract Review" },
            { id: "intellectual-property", name: "Intellectual Property" }
          ]
        }
      ]
    },
    {
      id: "health-wellness",
      name: "Health & Wellness",
      subcategories: [
        {
          id: "fitness",
          name: "Fitness",
          subcategories: [
            { id: "personal-training", name: "Personal Training" },
            { id: "yoga-instruction", name: "Yoga Instruction" },
            { id: "nutrition-coaching", name: "Nutrition Coaching" }
          ]
        },
        {
          id: "therapy",
          name: "Therapy & Counseling",
          subcategories: [
            { id: "life-coaching", name: "Life Coaching" },
            { id: "marriage-counseling", name: "Marriage Counseling" },
            { id: "therapy", name: "Therapy" }
          ]
        },
        {
          id: "massage",
          name: "Massage & Bodywork",
          subcategories: [
            { id: "massage-therapy", name: "Massage Therapy" },
            { id: "physiotherapy", name: "Physiotherapy" },
            { id: "chiropractic", name: "Chiropractic" }
          ]
        }
      ]
    },
    {
      id: "house-home",
      name: "House & Home",
      subcategories: [
        {
          id: "cleaning",
          name: "Cleaning",
          subcategories: [
            { id: "house-cleaning", name: "House Cleaning" },
            { id: "carpet-cleaning", name: "Carpet Cleaning" },
            { id: "window-cleaning", name: "Window Cleaning" }
          ]
        },
        {
          id: "home-improvement",
          name: "Home Improvement",
          subcategories: [
            { id: "plumbing", name: "Plumbing" },
            { id: "electrical", name: "Electrical" },
            { id: "painting", name: "Painting" }
          ]
        },
        {
          id: "gardening",
          name: "Gardening & Landscaping",
          subcategories: [
            { id: "lawn-care", name: "Lawn Care" },
            { id: "tree-service", name: "Tree Service" },
            { id: "landscape-design", name: "Landscape Design" }
          ]
        }
      ]
    },
    {
      id: "technology",
      name: "Technology",
      subcategories: [
        {
          id: "web-development",
          name: "Web Development",
          subcategories: [
            { id: "web-design", name: "Web Design" },
            { id: "app-development", name: "App Development" },
            { id: "ecommerce", name: "E-commerce Development" }
          ]
        },
        {
          id: "it-support",
          name: "IT Support",
          subcategories: [
            { id: "computer-repair", name: "Computer Repair" },
            { id: "network-setup", name: "Network Setup" },
            { id: "data-recovery", name: "Data Recovery" }
          ]
        }
      ]
    }
  ];

  // Popular cities by country
  const citiesByCountry: Record<string, string[]> = {
    us: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia"],
    uk: ["London", "Manchester", "Birmingham", "Liverpool", "Bristol", "Sheffield"],
    ca: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton"],
    au: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast"],
    de: ["Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt", "Stuttgart"],
    fr: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes"],
    in: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata"]
  };

  const cities = citiesByCountry[currentCountry?.code || 'us'] || citiesByCountry.us;

  const handleCategoryClick = (category: Category) => {
    if (category.subcategories) {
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
              // Leaf category - show cities
              return (
                <div key={category.id} className="px-4 py-2">
                  <div className="text-sm font-medium text-gray-900 mb-2">{category.name}</div>
                  <div className="grid grid-cols-1 gap-1">
                    {cities.slice(0, 6).map((city) => (
                      <Link
                        key={city}
                        href={`/location/${currentCountry?.code}/${city.toLowerCase().replace(/\s+/g, '-')}/${category.id}`}
                        onClick={() => handleOpenChange(false)}
                        className="text-sm text-primary hover:underline py-1"
                        data-testid={`menu-city-${city}-${category.id}`}
                      >
                        {category.name} in {city}
                      </Link>
                    ))}
                  </div>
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