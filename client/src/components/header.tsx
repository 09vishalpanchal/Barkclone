import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Search, 
  Menu, 
  X, 
  User, 
  ChevronDown,
  MapPin,
  ArrowRight
} from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useLocation();

  // Fetch data for dynamic menu
  const { data: categories } = useQuery({
    queryKey: ["/api/categories"]
  });

  const { data: cities } = useQuery({
    queryKey: ["/api/admin/cities"]
  });

  const { data: countries } = useQuery({
    queryKey: ["/api/admin/countries"]
  });

  // Group categories by main category for better organization
  const mainCategories = [
    { name: "Home & Garden", slug: "home", emoji: "🏠", subcategories: ["Cleaning", "Gardening", "Handyman", "Interior Design"] },
    { name: "Health & Wellbeing", slug: "health", emoji: "💪", subcategories: ["Personal Training", "Massage", "Nutrition", "Mental Health"] },
    { name: "Weddings & Events", slug: "events", emoji: "🎉", subcategories: ["Wedding Planning", "Photography", "Catering", "Entertainment"] },
    { name: "Business Services", slug: "business", emoji: "💼", subcategories: ["Accounting", "Legal", "Marketing", "Web Design"] },
    { name: "Lessons & Training", slug: "lessons", emoji: "📚", subcategories: ["Music", "Language", "Tutoring", "Sports"] },
    { name: "Other Services", slug: "more", emoji: "⚡", subcategories: ["Pet Care", "Transport", "Tech Support", "Repair"] }
  ];

  // Get popular cities for quick access
  const popularCities = Array.isArray(cities) ? cities.slice(0, 8) : [];

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Bark</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* Explore Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="text-gray-600 hover:text-blue-600 font-normal"
                  data-testid="explore-menu-trigger"
                >
                  Explore
                  <ChevronDown className="ml-1 w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80 p-4 dropdown-enter" data-testid="explore-menu-content">
                <div className="grid grid-cols-2 gap-2">
                  {mainCategories.map((category) => (
                    <DropdownMenuSub key={category.slug}>
                      <DropdownMenuSubTrigger 
                        className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer category-parent"
                        data-testid={`category-${category.slug}`}
                      >
                        <span className="text-xl mr-3">{category.emoji}</span>
                        <div>
                          <div className="font-medium text-sm">{category.name}</div>
                        </div>
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent className="w-64 p-2 animate-fadeSlideIn">
                        <div className="mb-2">
                          <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            Services
                          </div>
                          {category.subcategories.map((subcategory) => (
                            <DropdownMenuItem 
                              key={subcategory}
                              className="cursor-pointer menu-item-hover"
                              onClick={() => setLocation(`/gb/${category.slug}/${subcategory.toLowerCase().replace(/\s+/g, '-')}`)}
                              data-testid={`subcategory-${subcategory.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              <span className="text-sm">{subcategory}</span>
                            </DropdownMenuItem>
                          ))}
                        </div>
                        
                        <DropdownMenuSeparator />
                        
                        <div className="mt-2">
                          <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            Popular Cities
                          </div>
                          {popularCities.slice(0, 4).map((city: any) => (
                            <DropdownMenuItem 
                              key={city.id}
                              className="cursor-pointer menu-item-hover"
                              onClick={() => setLocation(`/gb/${category.slug}/${city.slug}`)}
                              data-testid={`city-${city.slug}`}
                            >
                              <MapPin className="w-3 h-3 mr-2" />
                              <span className="text-sm">{city.name}</span>
                            </DropdownMenuItem>
                          ))}
                        </div>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  ))}
                </div>
                
                {/* Quick Links at Bottom */}
                <DropdownMenuSeparator className="my-4" />
                <div className="grid grid-cols-2 gap-2">
                  <DropdownMenuItem 
                    className="cursor-pointer p-3 text-center"
                    onClick={() => setLocation('/gb')}
                    data-testid="view-all-services"
                  >
                    <div className="text-blue-600 font-medium text-sm">
                      View All Services
                      <ArrowRight className="w-3 h-3 ml-1 inline" />
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="cursor-pointer p-3 text-center"
                    onClick={() => setLocation('/professionals')}
                    data-testid="browse-professionals"
                  >
                    <div className="text-blue-600 font-medium text-sm">
                      Browse Professionals
                      <ArrowRight className="w-3 h-3 ml-1 inline" />
                    </div>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/professionals" className="text-gray-600 hover:text-blue-600">
              Professionals
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600">
              About
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex items-center max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="What service do you need?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 h-10"
                data-testid="header-search-input"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Join/Login */}
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="sm" data-testid="button-login">
                Log in
              </Button>
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600" data-testid="button-join">
                Join
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="What service do you need?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 h-10 w-full"
              data-testid="mobile-search-input"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white py-4">
            <nav className="flex flex-col space-y-4">
              {/* Mobile Explore Section */}
              <div className="px-2">
                <div className="text-gray-500 font-semibold text-sm mb-3 uppercase tracking-wide">
                  Explore Services
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {mainCategories.map((category) => (
                    <button
                      key={category.slug}
                      onClick={() => {
                        setLocation(`/gb/${category.slug}`);
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center p-2 rounded-lg hover:bg-gray-50 text-left"
                      data-testid={`mobile-category-${category.slug}`}
                    >
                      <span className="text-lg mr-2">{category.emoji}</span>
                      <div className="text-sm font-medium text-gray-700">{category.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <Link 
                  href="/professionals" 
                  className="text-gray-600 hover:text-blue-600 px-2 py-1 block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Professionals
                </Link>
                <Link 
                  href="/about" 
                  className="text-gray-600 hover:text-blue-600 px-2 py-1 block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
              </div>

              {/* Popular Cities Quick Access */}
              <div className="px-2 border-t pt-4">
                <div className="text-gray-500 font-semibold text-sm mb-3 uppercase tracking-wide">
                  Popular Cities
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {popularCities.slice(0, 6).map((city: any) => (
                    <button
                      key={city.id}
                      onClick={() => {
                        setLocation(`/gb/services/${city.slug}`);
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center p-2 rounded-lg hover:bg-gray-50 text-left"
                      data-testid={`mobile-city-${city.slug}`}
                    >
                      <MapPin className="w-3 h-3 mr-2 text-gray-400" />
                      <div className="text-sm text-gray-700">{city.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2 px-2 pt-4 border-t">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Log in
                </Button>
                <Button size="sm" className="w-full justify-start bg-orange-500 hover:bg-orange-600">
                  Join
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}