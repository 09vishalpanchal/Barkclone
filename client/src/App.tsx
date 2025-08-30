import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import { LocationSelectionModal } from "@/components/location-selection-modal";
import { useLocationDetection } from "@/hooks/useLocationDetection";

import Contact from "@/pages/contact";
import Category from "@/pages/category";




import AdminFinal from "@/pages/admin-final";
import AdminReviews from "@/pages/admin-reviews";
import NotFound from "@/pages/not-found";


function Router() {
  const { selectedCity, hasCheckedLocalStorage, detectLocationFromUrl } = useLocationDetection();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [hasDetectedFromUrl, setHasDetectedFromUrl] = useState(false);

  // Track current path to avoid showing modal on admin pages
  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  // First: Try to detect location from URL if present
  useEffect(() => {
    const path = window.location.pathname;
    const categoryPageMatch = path.match(/^\/(.+)-in-(.+)\/$/);
    
    if (categoryPageMatch && !hasDetectedFromUrl) {
      const locationSlug = categoryPageMatch[2];
      // Parse the new URL format: city or locality-at-city
      let finalLocationSlug = locationSlug;
      
      // Convert new format (locality-at-city) to old format (city-locality) for API compatibility
      if (locationSlug.includes('-at-')) {
        const parts = locationSlug.split('-at-');
        if (parts.length === 2) {
          const locality = parts[0];
          const city = parts[1];
          finalLocationSlug = `${city}-${locality}`;
        }
      }
      
      console.log('Detecting location from URL:', finalLocationSlug);
      detectLocationFromUrl(finalLocationSlug, true).then((detectedLocation) => {
        console.log('Location detected from URL:', detectedLocation);
        setHasDetectedFromUrl(true);
      }).catch((error) => {
        console.error('Failed to detect location from URL:', error);
        setHasDetectedFromUrl(true);
      });
    } else {
      setHasDetectedFromUrl(true);
    }
  }, [currentPath, detectLocationFromUrl, hasDetectedFromUrl]);

  // Second: Show location modal only after all checks are complete
  useEffect(() => {
    const isAdminPage = currentPath.startsWith('/admin');
    
    // Only show modal if:
    // 1. We have checked localStorage
    // 2. We have tried URL detection
    // 3. No city is selected
    // 4. Not on admin page
    if (hasCheckedLocalStorage && hasDetectedFromUrl && !selectedCity && !isAdminPage) {
      setShowLocationModal(true);
    } else {
      setShowLocationModal(false);
    }
  }, [selectedCity, hasCheckedLocalStorage, hasDetectedFromUrl, currentPath]);

  return (
    <div className="min-h-screen bg-gray-50">
      <LocationSelectionModal 
        isOpen={showLocationModal}
        onLocationSelected={() => setShowLocationModal(false)}
      />
      
      <Switch>
        {/* Admin Panel - No Header, No Location Modal */}
        <Route path="/admin" component={() => {
          setCurrentPath('/admin');
          return <AdminFinal />;
        }} />
        <Route path="/admin/reviews" component={() => {
          setCurrentPath('/admin/reviews'); 
          return <AdminReviews />;
        }} />
        
        {/* Static Routes - Must come before dynamic country routes */}
        <Route path="/contact" component={() => (
          <div><Header /><Contact /><Footer /></div>
        )} />
        <Route path="/privacy" component={() => (
          <div><Header /><PrivacyPolicy /><Footer /></div>
        )} />
        <Route path="/terms" component={() => (
          <div><Header /><TermsOfService /><Footer /></div>
        )} />
        
        {/* Category Routes - New URL Structure */}
        <Route path="/:categoryAndLocation" component={() => (
          <div><Header /><Category /><Footer /></div>
        )} />
        
        {/* Home Route */}
        <Route path="/" component={() => (
          <div><Header /><Home /><Footer /></div>
        )} />
        {/* Removed professional routes - focusing on lead generation only */}


        

        
        <Route component={() => (
          <div><Header /><NotFound /><Footer /></div>
        )} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
