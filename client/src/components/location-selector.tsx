import { useState } from "react";
import { MapPin, Search, Navigation, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useLocationDetection } from "@/hooks/useLocationDetection";

export default function LocationSelector() {
  const {
    selectedCity,
    isDetecting,
    cities,
    detectLocation,
    selectCity,
    getRecentLocations,
    getTrendingAreas
  } = useLocationDetection();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const recentLocations = getRecentLocations();
  const trendingAreas = getTrendingAreas();

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCitySelect = (city: any) => {
    selectCity(city);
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
            {selectedCity ? selectedCity.name : "Select Location"}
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
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {searchQuery ? "Search Results" : "Trending Areas"}
            </h4>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {(searchQuery ? filteredCities : trendingAreas).map((city) => (
                <Button
                  key={city.id}
                  variant="ghost"
                  onClick={() => handleCitySelect(city)}
                  className="w-full justify-start text-gray-700 hover:bg-gray-50"
                  data-testid={`city-option-${city.id}`}
                >
                  <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                  {city.name}
                </Button>
              ))}
              
              {searchQuery && filteredCities.length === 0 && (
                <p className="text-sm text-gray-500 py-2">No cities found</p>
              )}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}