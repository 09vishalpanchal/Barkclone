import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

interface DetectedLocation {
  city: string;
  country: string;
  countryCode: string;
}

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
  const [detectionError, setDetectionError] = useState<string | null>(null);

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

  // Auto-detect location if no saved city
  useEffect(() => {
    if (!selectedCity && cities.length > 0 && countries.length > 0) {
      detectLocation();
    }
  }, [selectedCity, cities, countries]);

  const detectLocation = async () => {
    setIsDetecting(true);
    setDetectionError(null);

    try {
      // Try to get location from browser geolocation API
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              // Use a free IP geolocation service as fallback
              const response = await fetch('https://ipapi.co/json/');
              const data = await response.json();
              
              if (data.city && data.country_code) {
                const detectedLocation: DetectedLocation = {
                  city: data.city,
                  country: data.country_name,
                  countryCode: data.country_code.toLowerCase()
                };
                
                selectCityFromDetection(detectedLocation);
              } else {
                fallbackToPopularCity();
              }
            } catch (error) {
              console.error('IP geolocation failed:', error);
              fallbackToPopularCity();
            }
            setIsDetecting(false);
          },
          (error) => {
            console.error('Browser geolocation failed:', error);
            // Try IP-based detection as fallback
            detectLocationByIP();
          }
        );
      } else {
        // Browser doesn't support geolocation
        detectLocationByIP();
      }
    } catch (error) {
      console.error('Location detection failed:', error);
      setDetectionError('Unable to detect location');
      fallbackToPopularCity();
      setIsDetecting(false);
    }
  };

  const detectLocationByIP = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      if (data.city && data.country_code) {
        const detectedLocation: DetectedLocation = {
          city: data.city,
          country: data.country_name,
          countryCode: data.country_code.toLowerCase()
        };
        
        selectCityFromDetection(detectedLocation);
      } else {
        fallbackToPopularCity();
      }
    } catch (error) {
      console.error('IP geolocation failed:', error);
      fallbackToPopularCity();
    }
    setIsDetecting(false);
  };

  const selectCityFromDetection = (detectedLocation: DetectedLocation) => {
    // Find matching country
    const country = countries.find(c => 
      c.code.toLowerCase() === detectedLocation.countryCode
    );

    if (!country) {
      fallbackToPopularCity();
      return;
    }

    // Find matching city in the country
    const citiesInCountry = cities.filter(city => city.countryId === country.id);
    const matchingCity = citiesInCountry.find(city => 
      city.name.toLowerCase().includes(detectedLocation.city.toLowerCase()) ||
      detectedLocation.city.toLowerCase().includes(city.name.toLowerCase())
    );

    if (matchingCity) {
      selectCityInternal({ ...matchingCity, country });
    } else {
      // If exact city not found, use the first popular city in the country
      const firstCityInCountry = citiesInCountry[0];
      if (firstCityInCountry) {
        selectCityInternal({ ...firstCityInCountry, country });
      } else {
        fallbackToPopularCity();
      }
    }
  };

  const fallbackToPopularCity = () => {
    // Default to first available city (most popular)
    if (cities.length > 0 && countries.length > 0) {
      const firstCity = cities[0];
      const country = countries.find(c => c.id === firstCity.countryId);
      if (country) {
        selectCityInternal({ ...firstCity, country });
      }
    }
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
    detectionError,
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