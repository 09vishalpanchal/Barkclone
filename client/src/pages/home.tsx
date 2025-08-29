import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCountryDetection } from "@/hooks/use-country-detection";
import { useSEO, generateOrganizationSchema } from "@/hooks/useSEO";
import CountrySelectionPopup from "@/components/country-selection-popup";

export default function Home() {
  const { currentCountry, isDetecting } = useCountryDetection();
  const [, setLocation] = useLocation();
  const [showCountryPopup, setShowCountryPopup] = useState(false);

  useEffect(() => {
    if (!isDetecting) {
      if (currentCountry) {
        // Auto-redirect to country page
        setLocation(`/${currentCountry.code}`);
      } else {
        // Show country selection popup
        setShowCountryPopup(true);
      }
    }
  }, [isDetecting, currentCountry, setLocation]);

  if (isDetecting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Detecting your location...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <CountrySelectionPopup 
        isOpen={showCountryPopup} 
        onClose={() => setShowCountryPopup(false)} 
      />
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to your country...</p>
        </div>
      </div>
    </>
  );
}