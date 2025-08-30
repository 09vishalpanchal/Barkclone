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

interface LocalityData {
  id: string;
  name: string;
  cityId: string;
  city?: CityData;
}

interface LocationData {
  type: 'city' | 'locality';
  city: CityData;
  locality?: LocalityData;
}

interface CountryData {
  id: string;
  name: string;
  code: string;
}

export function useLocationDetection() {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [hasCheckedLocalStorage, setHasCheckedLocalStorage] = useState(false);
  
  // Backward compatibility
  const selectedCity = selectedLocation?.city || null;

  // Fetch countries and cities from database
  const { data: countries = [] } = useQuery<CountryData[]>({
    queryKey: ["/api/admin/countries"],
    staleTime: 30 * 60 * 1000,
  });

  const { data: cities = [] } = useQuery<CityData[]>({
    queryKey: ["/api/admin/cities"],
    staleTime: 30 * 60 * 1000,
  });

  // Load saved location from localStorage on mount
  useEffect(() => {
    if (cities.length === 0 || countries.length === 0) return;
    
    const savedLocationData = localStorage.getItem('selectedLocationData');
    
    if (savedLocationData) {
      try {
        const locationData = JSON.parse(savedLocationData);
        if (locationData) {
          // Find the city and add country data
          const city = cities.find(c => c.id === locationData.city.id);
          if (city) {
            const country = countries.find(c => c.id === city.countryId);
            const location: LocationData = {
              type: locationData.type,
              city: { ...city, country },
              locality: locationData.locality
            };
            setSelectedLocation(location);
          }
        }
      } catch (error) {
        console.error('Error parsing saved location data:', error);
        // Fallback to old city-only format
        const savedCityId = localStorage.getItem('selectedCityId');
        if (savedCityId) {
          const savedCity = cities.find(city => city.id === savedCityId);
          if (savedCity) {
            const country = countries.find(c => c.id === savedCity.countryId);
            setSelectedLocation({
              type: 'city',
              city: { ...savedCity, country }
            });
          }
        }
      }
    }
    
    // Mark that we've checked localStorage
    setHasCheckedLocalStorage(true);
  }, [cities, countries]);

  // Manual location detection only
  const detectLocation = async () => {
    setIsDetecting(false);
  };

  // Function to detect location from URL slug and save to localStorage
  const detectLocationFromUrl = async (locationSlug: string, saveToStorage = true): Promise<LocationData | null> => {
    if (!locationSlug) return null;
    
    console.log('Starting location detection for slug:', locationSlug);
    setIsDetecting(true);
    
    try {
      // First try API call to find location by slug
      console.log('Calling API to find location by slug');
      const response = await fetch(`/api/locations/find-by-slug?slug=${encodeURIComponent(locationSlug)}`);
      if (response.ok) {
        const data = await response.json();
        console.log('API response:', data);
        if (data.success && data.location) {
          const location: LocationData = {
            type: data.location.type,
            city: data.location.city,
            locality: data.location.locality || undefined
          };
          
          console.log('Location found via API:', location);
          if (saveToStorage) {
            console.log('Saving location to storage');
            addToRecentLocations(location.city);
            selectLocationInternal(location);
          }
          setIsDetecting(false);
          return location;
        }
      }
      
      // Fallback to local matching
      console.log('API failed, trying local matching');
      // Check for locality pattern: "city-locality"
      const parts = locationSlug.split('-');
      if (parts.length >= 2) {
        // Try to find locality
        for (const city of cities) {
          if (localities.length > 0) {
            const matchedLocality = localities.find(locality => {
              const cityName = city.name.toLowerCase().replace(/\s+/g, '-');
              const localityName = locality.name.toLowerCase().replace(/\s+/g, '-');
              return locationSlug === `${cityName}-${localityName}`;
            });
            
            if (matchedLocality) {
              const country = countries.find(c => c.id === city.countryId);
              const location: LocationData = {
                type: 'locality',
                city: { ...city, country },
                locality: matchedLocality
              };
              
              console.log('Locality found locally:', location);
              if (saveToStorage) {
                addToRecentLocations(location.city);
                selectLocationInternal(location);
              }
              setIsDetecting(false);
              return location;
            }
          }
        }
      }
      
      // Fallback: try to match as single city name
      const cityName = locationSlug.replace(/-/g, ' ');
      console.log('Trying to match city name:', cityName);
      const matchedCity = cities.find(city => 
        city.name.toLowerCase() === cityName.toLowerCase()
      );
      
      if (matchedCity) {
        const country = countries.find(c => c.id === matchedCity.countryId);
        const location: LocationData = {
          type: 'city',
          city: { ...matchedCity, country }
        };
        
        console.log('City found locally:', location);
        if (saveToStorage) {
          addToRecentLocations(matchedCity);
          selectLocationInternal(location);
        }
        setIsDetecting(false);
        return location;
      }
      
      console.log('No location found');
      setIsDetecting(false);
      return null;
    } catch (error) {
      console.error('Error detecting location from URL:', error);
      setIsDetecting(false);
      return null;
    }
  };

  const selectLocationInternal = (location: LocationData) => {
    const previousLocationId = selectedLocation?.city.id;
    const wasFirstSelection = !selectedLocation;
    
    // Update state and localStorage immediately
    setSelectedLocation(location);
    localStorage.setItem('selectedLocationData', JSON.stringify(location));
    
    // Backward compatibility
    localStorage.setItem('selectedCityId', location.city.id);
    localStorage.setItem('selectedCityData', JSON.stringify(location.city));
    
    // Store complete location info for homepage updates
    const locationInfo = {
      location: location,
      city: location.city,
      country: location.city.country,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('currentLocationInfo', JSON.stringify(locationInfo));
    
    // Redirect to homepage when location changed (not on first selection)
    if (!wasFirstSelection && previousLocationId && previousLocationId !== location.city.id) {
      // Small delay to ensure state updates, then redirect to homepage
      setTimeout(() => {
        window.location.href = '/';
      }, 100);
    }
  };

  const clearLocation = () => {
    setSelectedLocation(null);
    localStorage.removeItem('selectedLocationData');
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
    selectedCity, // Backward compatibility
    selectedLocation,
    isDetecting,
    hasCheckedLocalStorage,
    cities,
    countries,
    detectLocation,
    detectLocationFromUrl,
    selectCity: (city: CityData) => {
      const location: LocationData = { type: 'city', city };
      addToRecentLocations(city);
      selectLocationInternal(location);
    },
    selectLocation: (location: LocationData) => {
      addToRecentLocations(location.city);
      selectLocationInternal(location);
    },
    clearLocation,
    getRecentLocations,
    getTrendingAreas,
    getLocationDisplayName: () => {
      if (!selectedLocation) return '';
      if (selectedLocation.type === 'locality' && selectedLocation.locality) {
        return `${selectedLocation.locality.name}, ${selectedLocation.city.name}`;
      }
      return selectedLocation.city.name;
    },
    getLocationSlug: () => {
      if (!selectedLocation) return '';
      if (selectedLocation.type === 'locality' && selectedLocation.locality) {
        return `${selectedLocation.locality.name.toLowerCase().replace(/\s+/g, '-')}-at-${selectedLocation.city.name.toLowerCase().replace(/\s+/g, '-')}`;
      }
      return selectedLocation.city.name.toLowerCase().replace(/\s+/g, '-');
    }
  };
}