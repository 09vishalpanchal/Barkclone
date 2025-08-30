import { useState, useEffect } from "react";
import { MapPin, Search, Navigation, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useLocationDetection } from "@/hooks/useLocationDetection";
import { useQuery } from "@tanstack/react-query";

export default function LocationSelector() {
  const {
    selectedCity,
    selectedLocation,
    isDetecting,
    cities,
    detectLocation,
    selectLocation,
    getRecentLocations,
    getTrendingAreas,
    getLocationDisplayName
  } = useLocationDetection();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const recentLocations = getRecentLocations();
  const trendingAreas = getTrendingAreas();

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search locations via API
  const { data: searchResults = [], isLoading: isSearching } = useQuery({
    queryKey: ["/api/locations/search", debouncedQuery],
    queryFn: async () => {
      const response = await fetch(`/api/locations/search?q=${encodeURIComponent(debouncedQuery)}`);
      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  // Fallback to local filtering if no search query
  const filteredCities = searchQuery.length < 2 
    ? cities.filter(city => city.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleCitySelect = (city: any) => {
    // Ensure we have proper country data when selecting from search results
    const cityWithCountry = {
      ...city,
      country: city.country || selectedCity?.country,
      isActive: city.isActive ?? true,
      createdAt: city.createdAt || new Date(),
      updatedAt: city.updatedAt || new Date()
    };
    
    selectLocation({
      type: 'city',
      city: cityWithCountry
    });
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleDetectLocation = () => {
    detectLocation();
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="justify-start text-left font-normal w-48 hidden lg:flex"
          data-testid="location-selector"
        >
          <MapPin className="mr-2 h-4 w-4 text-gray-400" />
          <span className="truncate">
            {selectedLocation ? getLocationDisplayName() : "Select Location"}
          </span>
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-80 p-0" align="start">
        <div className="space-y-4 p-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search for a city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="location-search"
            />
          </div>

          {/* Detect Location */}
          <Button
            onClick={handleDetectLocation}
            variant="ghost"
            className="w-full justify-start text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            disabled={isDetecting}
            data-testid="detect-location"
          >
            <Navigation className="mr-2 h-4 w-4" />
            {isDetecting ? "Detecting..." : "Detect Location"}
          </Button>

          {/* Recent Locations */}
          {!searchQuery && recentLocations.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-700">Recent Locations</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-blue-600 hover:text-blue-700 h-auto p-0"
                  onClick={() => {
                    localStorage.removeItem('recentLocations');
                    window.location.reload();
                  }}
                >
                  Clear All
                </Button>
              </div>
              <div className="space-y-1">
                {recentLocations.map((city) => (
                  <Button
                    key={city.id}
                    variant="ghost"
                    onClick={() => handleCitySelect(city)}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50"
                    data-testid={`recent-city-${city.id}`}
                  >
                    <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                    {city.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results or Trending Areas */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-700">
                {debouncedQuery ? "Search Results" : "Trending Areas"}
              </h4>
              {isSearching && (
                <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
              )}
            </div>
            
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {debouncedQuery.length >= 2 && Array.isArray(searchResults) && searchResults.length > 0 && (
                searchResults.map((location: any) => (
                  <Button
                    key={location.id}
                    variant="ghost"
                    onClick={() => handleCitySelect({
                      id: location.id,
                      name: location.name,
                      countryId: location.country.id,
                      country: location.country,
                      isActive: true,
                      createdAt: new Date(),
                      updatedAt: new Date()
                    })}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50"
                    data-testid={`search-result-${location.id}`}
                  >
                    <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                    <div className="text-left">
                      <div className="font-medium">{location.name}</div>
                      <div className="text-xs text-gray-500">{location.country.name}</div>
                    </div>
                  </Button>
                ))
              )}

              {debouncedQuery.length >= 2 && Array.isArray(searchResults) && searchResults.length === 0 && !isSearching && (
                <div className="py-4 text-center">
                  <p className="text-sm text-gray-500">No locations found</p>
                  <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
                </div>
              )}

              {debouncedQuery.length < 2 && (
                trendingAreas.map((city) => (
                  <Button
                    key={city.id}
                    variant="ghost"
                    onClick={() => handleCitySelect(city)}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50"
                    data-testid={`trending-city-${city.id}`}
                  >
                    <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                    {city.name}
                  </Button>
                ))
              )}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}