import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import Home from "@/pages/home";
import Services from "@/pages/services";
import Professionals from "@/pages/professionals";
import ProfessionalProfile from "@/pages/professional-profile";
import LocationPage from "@/pages/location";
import ServiceDetailPage from "@/pages/service-detail";
import CategoryCityPage from "@/pages/category-city";
import CategoryLocation from "@/pages/category-location";
import AdminPanel from "@/pages/admin";
import AdminEnhanced from "@/pages/admin-enhanced";
import AdminSimple from "@/pages/admin-simple";
import AdminFinal from "@/pages/admin-final";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Switch>
        {/* Admin Panel - No Header */}
        <Route path="/admin" component={AdminFinal} />
        
        {/* All other routes with Header */}
        <Route path="/" component={() => (
          <div>
            <Header />
            <Home />
          </div>
        )} />
        
        {/* Direct Country URL Structure - All with Header */}
        <Route path="/:country" component={() => (
          <div><Header /><CategoryLocation /></div>
        )} />
        
        <Route path="/:country/:category" component={() => (
          <div><Header /><CategoryLocation /></div>
        )} />
        
        <Route path="/:country/:category/:city" component={() => (
          <div><Header /><CategoryLocation /></div>
        )} />
        
        <Route path="/:country/:category/:city/:locality" component={() => (
          <div><Header /><CategoryLocation /></div>
        )} />
        
        {/* Legacy routes - All with Header */}
        <Route path="/services/:category/:service?" component={() => (
          <div><Header /><ServiceDetailPage /></div>
        )} />
        <Route path="/services/:slug?" component={() => (
          <div><Header /><Services /></div>
        )} />
        <Route path="/professionals" component={() => (
          <div><Header /><Professionals /></div>
        )} />
        <Route path="/professional/:id" component={() => (
          <div><Header /><ProfessionalProfile /></div>
        )} />
        <Route path="/location/:country/:city/:category" component={() => (
          <div><Header /><CategoryCityPage /></div>
        )} />
        <Route path="/location/:country/:state?/:city?" component={() => (
          <div><Header /><LocationPage /></div>
        )} />
        
        <Route component={() => (
          <div><Header /><NotFound /></div>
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
