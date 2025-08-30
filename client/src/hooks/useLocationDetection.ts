import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

interface CityData {
  id: string;
  name: string;
  countryId: string;
  country?: {
    id: string;
    name: string;
    code: string;
  };
}

interface CountryData {
  id: string;
  name: string;
  code: string;
}

export function useLocationDetection() {
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);

  // Fetch countries and cities from database
  const { data: countries = [] } = useQuery<CountryData[]>({
    queryKey: ["/api/admin/countries"],
    staleTime: 30 * 60 * 1000,
  });

  const { data: cities = [] } = useQuery<CityData[]>({
    queryKey: ["/api/admin/cities"],
    staleTime: 30 * 60 * 1000,
  });

  // Load saved city from localStorage on mount
  useEffect(() => {
    const savedCityId = localStorage.getItem('selectedCityId');
    if (savedCityId && cities.length > 0) {
      const savedCity = cities.find(city => city.id === savedCityId);
      if (savedCity) {
        // Add country data to city object
        const country = countries.find(c => c.id === savedCity.countryId);
        setSelectedCity({ ...savedCity, country });
      }
    }
  }, [cities, countries]);

  // Manual location detection only
  const detectLocation = async () => {
    setIsDetecting(false);
  };

  const selectCityInternal = (city: CityData) => {
    const previousCityId = selectedCity?.id;
    const wasFirstSelection = !selectedCity;
    
    // Update state and localStorage immediately
    setSelectedCity(city);
    localStorage.setItem('selectedCityId', city.id);
    localStorage.setItem('selectedCityData', JSON.stringify(city));
    
    // Store complete location info for homepage updates
    const locationInfo = {
      city: city,
      country: city.country,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('currentLocationInfo', JSON.stringify(locationInfo));
    
    // Trigger page refresh only if city changed (not on first selection)
    if (!wasFirstSelection && previousCityId && previousCityId !== city.id) {
      // Small delay to ensure state updates, then refresh to update all content
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
  };

  const clearLocation = () => {
    setSelectedCity(null);
    localStorage.removeItem('selectedCityId');
    localStorage.removeItem('selectedCityData');
    localStorage.removeItem('currentLocationInfo');
  };

  const getRecentLocations = (): CityData[] => {
    const recent = localStorage.getItem('recentLocations');
    if (recent) {
      try {
        const recentIds = JSON.parse(recent) as string[];
        return recentIds
          .map(id => cities.find(city => city.id === id))
          .filter(Boolean)
          .slice(0, 3) as CityData[];
      } catch {
        return [];
      }
    }
    return [];
  };

  const addToRecentLocations = (city: CityData) => {
    const recent = getRecentLocations();
    const cityWithFullData = {
      ...city,
      // Ensure we have country information
      country: city.country || countries.find(c => c.id === city.countryId)
    };
    const newRecent = [cityWithFullData.id, ...recent.filter(r => r.id !== city.id).map(r => r.id)].slice(0, 5);
    localStorage.setItem('recentLocations', JSON.stringify(newRecent));
  };

  const getTrendingAreas = (): CityData[] => {
    // Return popular cities based on database order (first few cities are most popular)
    return cities.slice(0, 6);
  };

  return {
    selectedCity,
    isDetecting,
    cities,
    countries,
    detectLocation,
    selectCity: (city: CityData) => {
      addToRecentLocations(city);
      selectCityInternal(city);
    },
    clearLocation,
    getRecentLocations,
    getTrendingAreas
  };
}