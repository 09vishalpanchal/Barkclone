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
  const { selectedCity } = useLocationDetection();
  const [showLocationModal, setShowLocationModal] = useState(false);

  // Show location modal if no city is selected
  useEffect(() => {
    if (!selectedCity) {
      setShowLocationModal(true);
    } else {
      setShowLocationModal(false);
    }
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-gray-50">
      <LocationSelectionModal 
        isOpen={showLocationModal}
        onLocationSelected={() => setShowLocationModal(false)}
      />
      
      <Switch>
        {/* Admin Panel - No Header */}
        <Route path="/admin" component={AdminFinal} />
        <Route path="/admin/reviews" component={AdminReviews} />
        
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
