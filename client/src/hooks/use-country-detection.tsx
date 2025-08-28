import { useState, useEffect } from "react";
import { useLocation } from "wouter";

interface CountryInfo {
  code: string;
  name: string;
  flag: string;
}

const supportedCountries: CountryInfo[] = [
  { code: "us", name: "United States", flag: "🇺🇸" },
  { code: "uk", name: "United Kingdom", flag: "🇬🇧" },
  { code: "ca", name: "Canada", flag: "🇨🇦" },
  { code: "au", name: "Australia", flag: "🇦🇺" },
  { code: "de", name: "Germany", flag: "🇩🇪" },
  { code: "fr", name: "France", flag: "🇫🇷" },
  { code: "in", name: "India", flag: "🇮🇳" }
];

export function useCountryDetection() {
  const [currentCountry, setCurrentCountry] = useState<CountryInfo | null>(null);
  const [isDetecting, setIsDetecting] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    detectCountry();
  }, []);

  const detectCountry = async () => {
    try {
      // First check localStorage for previously selected country
      const savedCountry = localStorage.getItem('selectedCountry');
      if (savedCountry) {
        const country = supportedCountries.find(c => c.code === savedCountry);
        if (country) {
          setCurrentCountry(country);
          setIsDetecting(false);
          return;
        }
      }

      // Try to detect country from IP (using a free geolocation service)
      const response = await fetch('https://ipapi.co/json/');
      if (response.ok) {
        const data = await response.json();
        const countryCode = data.country_code?.toLowerCase();
        
        // Find supported country or default to US
        let detectedCountry = supportedCountries.find(c => c.code === countryCode);
        if (!detectedCountry) {
          detectedCountry = supportedCountries[0]; // Default to US
        }
        
        setCurrentCountry(detectedCountry);
        localStorage.setItem('selectedCountry', detectedCountry.code);
        
        // Redirect to country-specific page if not already there
        if (!window.location.pathname.startsWith(`/location/${detectedCountry.code}`)) {
          setLocation(`/location/${detectedCountry.code}`);
        }
      } else {
        // Fallback to US if detection fails
        const defaultCountry = supportedCountries[0];
        setCurrentCountry(defaultCountry);
        localStorage.setItem('selectedCountry', defaultCountry.code);
      }
    } catch (error) {
      console.log('Country detection failed, using default');
      // Fallback to US
      const defaultCountry = supportedCountries[0];
      setCurrentCountry(defaultCountry);
      localStorage.setItem('selectedCountry', defaultCountry.code);
    } finally {
      setIsDetecting(false);
    }
  };

  const changeCountry = (countryCode: string) => {
    const country = supportedCountries.find(c => c.code === countryCode);
    if (country) {
      setCurrentCountry(country);
      localStorage.setItem('selectedCountry', country.code);
      setLocation(`/location/${country.code}`);
    }
  };

  return {
    currentCountry,
    isDetecting,
    supportedCountries,
    changeCountry,
    detectCountry
  };
}