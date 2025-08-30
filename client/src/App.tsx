import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import CountryHome from "@/pages/country-home";

import CityPage from "@/pages/city-page";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";

import Contact from "@/pages/contact";

import LocationPage from "@/pages/location";
import ServiceDetailPage from "@/pages/service-detail";

import AdminFinal from "@/pages/admin-final";
import AdminReviews from "@/pages/admin-reviews";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";

function Router() {
  return (
    <div className="min-h-screen bg-gray-50">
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
        
        {/* Home Route */}
        <Route path="/" component={Landing} />
        
        {/* Direct Country URL Structure - All with Header */}
        <Route path="/:country" component={() => (
          <div><Header /><CountryHome /><Footer /></div>
        )} />
        
        <Route path="/:country/:city" component={() => (
          <div><Header /><CityPage /><Footer /></div>
        )} />
        
        {/* Legacy routes - All with Header */}
        <Route path="/services/:category/:service?" component={() => (
          <div><Header /><ServiceDetailPage /><Footer /></div>
        )} />
        {/* Removed professional routes - focusing on lead generation only */}

        <Route path="/location/:country/:state?/:city?" component={() => (
          <div><Header /><LocationPage /><Footer /></div>
        )} />
        

        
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
