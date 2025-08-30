import { useState, useEffect } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import { useLocationDetection } from "@/hooks/useLocationDetection";
import { useQuery } from "@tanstack/react-query";

interface LocationSelectionModalProps {
  isOpen: boolean;
  onLocationSelected: () => void;
}

// Custom DialogContent without close button
const ModalDialogContent = ({ className, children, ...props }: any) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
    <DialogPrimitive.Content
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      onPointerDownOutside={(e) => e.preventDefault()}
      onEscapeKeyDown={(e) => e.preventDefault()}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);

export function LocationSelectionModal({ isOpen, onLocationSelected }: LocationSelectionModalProps) {
  const {
    selectedCity,
    cities,
    selectLocation,
    getTrendingAreas
  } = useLocationDetection();

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const trendingAreas = getTrendingAreas();

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search locations via API
  const { data: searchResults = [] } = useQuery({
    queryKey: ["/api/locations/search", debouncedQuery],
    queryFn: async () => {
      const response = await fetch(`/api/locations/search?q=${encodeURIComponent(debouncedQuery)}`);
      if (!response.ok) throw new Error('Search failed');
      return response.json();
    },
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  const handleLocationSelect = (location: any) => {
    try {
      // Check if this is a city or locality
      if (location.type === 'city') {
        const cityWithCountry = {
          ...location,
          country: location.country || selectedCity?.country || { id: '', name: 'India', code: 'in' },
          isActive: location.isActive ?? true,
          createdAt: location.createdAt || new Date(),
          updatedAt: location.updatedAt || new Date()
        };
        
        selectLocation({
          type: 'city',
          city: cityWithCountry
        });
      } else if (location.type === 'locality') {
        // For locality, we need both city and locality data
        const cityData = location.city || {};
        const cityWithCountry = {
          ...cityData,
          country: cityData.country || location.country || { id: '', name: 'India', code: 'in' },
          isActive: cityData.isActive ?? true,
          createdAt: cityData.createdAt || new Date(),
          updatedAt: cityData.updatedAt || new Date()
        };
        
        selectLocation({
          type: 'locality',
          city: cityWithCountry,
          locality: {
            id: location.id,
            name: location.name,
            cityId: cityData.id || location.cityId,
            city: cityWithCountry
          }
        });
      }
      
      setSearchQuery("");
      onLocationSelected();
    } catch (error) {
      console.error('Error selecting location:', error);
    }
  };

  // Fallback to local filtering if no search query
  const filteredCities = searchQuery.length < 2 
    ? cities.filter(city => city.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={() => {}} // Prevent closing by clicking outside or ESC
    >
      <ModalDialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold">
            Select Your Location
          </DialogTitle>
          <p className="text-center text-gray-600 text-sm mt-2">
            Choose your city to see local services and get relevant quotes
          </p>
        </DialogHeader>

        <div className="space-y-4 mt-6">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search for your city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="location-search-input"
            />
          </div>

          {/* Search Results or Popular Cities */}
          <div className="max-h-64 overflow-y-auto space-y-1">
            {/* Show search results when searching */}
            {debouncedQuery.length >= 2 && searchResults.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Search Results
                </h4>
                {searchResults.map((location: any) => (
                  <Button
                    key={location.id}
                    variant="ghost"
                    onClick={() => handleLocationSelect(location)}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50 h-auto py-3"
                    data-testid={`search-result-${location.id}`}
                  >
                    <MapPin className="mr-3 h-4 w-4 text-gray-400" />
                    <div className="text-left">
                      <div className="font-medium">
                        {location.type === 'locality' 
                          ? `${location.name}, ${location.city?.name || 'Unknown City'}`
                          : location.name
                        }
                      </div>
                      <div className="text-xs text-gray-500">
                        {location.type === 'locality' ? 'Locality' : 'City'} in {location.country?.name || 'India'}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {/* Show no results message */}
            {debouncedQuery.length >= 2 && searchResults.length === 0 && (
              <div className="py-8 text-center">
                <p className="text-sm text-gray-500">No locations found</p>
                <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
              </div>
            )}

            {/* Show trending areas when not searching */}
            {debouncedQuery.length < 2 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Popular Cities
                </h4>
                {trendingAreas.map((city) => (
                  <Button
                    key={city.id}
                    variant="ghost"
                    onClick={() => handleLocationSelect({ ...city, type: 'city', country: city.country })}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50 h-auto py-3"
                    data-testid={`popular-city-${city.id}`}
                  >
                    <MapPin className="mr-3 h-4 w-4 text-gray-400" />
                    <span className="font-medium">{city.name}</span>
                  </Button>
                ))}
              </div>
            )}

            {/* Show filtered local cities for short queries */}
            {searchQuery.length > 0 && searchQuery.length < 2 && filteredCities.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Suggestions
                </h4>
                {filteredCities.slice(0, 5).map((city) => (
                  <Button
                    key={city.id}
                    variant="ghost"
                    onClick={() => handleLocationSelect({ ...city, type: 'city', country: city.country })}
                    className="w-full justify-start text-gray-700 hover:bg-gray-50 h-auto py-3"
                    data-testid={`suggestion-city-${city.id}`}
                  >
                    <MapPin className="mr-3 h-4 w-4 text-gray-400" />
                    <span className="font-medium">{city.name}</span>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </ModalDialogContent>
    </Dialog>
  );
}