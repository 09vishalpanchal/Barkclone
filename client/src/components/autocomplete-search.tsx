import { useState, useRef, useEffect } from "react";
import { Search, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import QuoteForm from "@/components/quote-form";

interface SearchSuggestion {
  id: string;
  name: string;
  type: "service" | "location";
  category?: string;
}

interface AutocompleteSearchProps {
  onSearch?: (query: string) => void;
  className?: string;
  placeholder?: string;
}

export default function AutocompleteSearch({ onSearch, className = "", placeholder = "Search for a service" }: AutocompleteSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState<SearchSuggestion | null>(null);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: suggestions = [] } = useQuery({
    queryKey: ["/api/search/suggestions", query],
    enabled: query.length > 2,
    staleTime: 5 * 60 * 1000,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    staleTime: 30 * 60 * 1000,
  });

  // Service categories for autocomplete
  const serviceCategories = [
    { id: "house-cleaning", name: "House Cleaning", category: "Home & Garden" },
    { id: "web-design", name: "Web Design", category: "Technology" },
    { id: "personal-training", name: "Personal Training", category: "Health & Wellness" },
    { id: "accounting", name: "Accounting", category: "Business" },
    { id: "plumbing", name: "Plumbing", category: "Home & Garden" },
    { id: "photography", name: "Photography", category: "Events" },
    { id: "massage-therapy", name: "Massage Therapy", category: "Health & Wellness" },
    { id: "tutoring", name: "Tutoring", category: "Education" },
    { id: "catering", name: "Catering", category: "Events" },
    { id: "gardening", name: "Gardening", category: "Home & Garden" },
    { id: "graphic-design", name: "Graphic Design", category: "Technology" },
    { id: "legal-services", name: "Legal Services", category: "Business" }
  ];

  // Filter categories based on search query
  const filteredSuggestions = query.length > 0 
    ? serviceCategories
        .filter((cat) => cat.name.toLowerCase().includes(query.toLowerCase()))
        .map((cat) => ({
          id: cat.id,
          name: cat.name,
          type: "service" as const,
          category: cat.category
        }))
        .slice(0, 6)
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    if (suggestion.type === "service") {
      setSelectedSuggestion(suggestion);
      setShowQuoteForm(true);
    } else {
      onSearch?.(suggestion.name);
    }
    setQuery(suggestion.name);
    setIsOpen(false);
  };

  const handleSearch = () => {
    if (query.trim()) {
      // If it matches a service category, show quote form
      const serviceMatch = serviceCategories.find((cat) => 
        cat.name.toLowerCase().includes(query.toLowerCase())
      );
      
      if (serviceMatch) {
        setSelectedSuggestion({
          id: serviceMatch.id,
          name: serviceMatch.name,
          type: "service",
          category: serviceMatch.category
        });
        setShowQuoteForm(true);
      } else {
        onSearch?.(query);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <>
      <div ref={searchRef} className={`relative w-full ${className}`}>
        <div className="relative flex items-center">
          <Input
            type="text"
            placeholder="What service do you need? (e.g., house cleaning, web design)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(e.target.value.length > 2);
            }}
            onKeyPress={handleKeyPress}
            onFocus={() => query.length > 2 && setIsOpen(true)}
            className="pl-10 pr-20 h-12 text-lg border-2 border-gray-200 focus:border-primary"
            data-testid="input-search"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Button
            onClick={handleSearch}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 px-4 bg-primary hover:bg-primary/90"
            data-testid="button-search"
          >
            Search
          </Button>
        </div>

        {isOpen && filteredSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
            {filteredSuggestions.map((suggestion) => (
              <button
                key={`${suggestion.type}-${suggestion.id}`}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100 last:border-b-0"
                data-testid={`suggestion-${suggestion.type}-${suggestion.id}`}
              >
                {suggestion.type === "service" ? (
                  <Search className="w-4 h-4 text-primary" />
                ) : (
                  <MapPin className="w-4 h-4 text-gray-400" />
                )}
                <div>
                  <div className="font-medium text-gray-900">{suggestion.name}</div>
                  <div className="text-sm text-gray-500">
                    {suggestion.type === "service" ? "Service category" : "Location"}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showQuoteForm} onOpenChange={setShowQuoteForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto search-popup">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">
              Get Free Quotes for {selectedSuggestion?.name}
            </DialogTitle>
            <p className="text-gray-600">
              Tell us about your project and we'll connect you with up to 5 qualified professionals
            </p>
          </DialogHeader>
          {selectedSuggestion && (
            <QuoteForm
              serviceCategoryId={selectedSuggestion.id}
              onSuccess={() => setShowQuoteForm(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}