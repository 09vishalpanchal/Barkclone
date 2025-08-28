import { useEffect } from "react";
import { useLocation } from "wouter";
import { useCountryDetection } from "@/hooks/use-country-detection";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { currentCountry, isDetecting } = useCountryDetection();
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Redirect to country page once country is detected
    if (!isDetecting && currentCountry) {
      setLocation(`/location/${currentCountry.code}`);
    }
  }, [isDetecting, currentCountry, setLocation]);

  if (isDetecting) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Skeleton className="w-8 h-8 rounded mx-auto mb-4" />
          <p className="text-gray-600">Detecting your location...</p>
        </div>
      </div>
    );
  }

  // This component will redirect, so we just show a loading state
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <Skeleton className="w-8 h-8 rounded mx-auto mb-4" />
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}