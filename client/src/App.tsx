import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import CountryHome from "@/pages/country-home";
import Services from "@/pages/services";
import AllServices from "@/pages/all-services";
import CategoryPage from "@/pages/category-page";
import CityPage from "@/pages/city-page";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import About from "@/pages/about";
import Contact from "@/pages/contact";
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
            <Footer />
          </div>
        )} />
        
        {/* Direct Country URL Structure - All with Header */}
        <Route path="/:country" component={() => (
          <div><Header /><CountryHome /><Footer /></div>
        )} />
        
        <Route path="/:country/services" component={() => (
          <div><Header /><AllServices /><Footer /></div>
        )} />
        
        <Route path="/:country/:category" component={() => (
          <div><Header /><CategoryPage /><Footer /></div>
        )} />
        
        <Route path="/:country/:category/:city" component={() => (
          <div><Header /><CityPage /><Footer /></div>
        )} />
        
        <Route path="/:country/:category/:city/:locality" component={() => (
          <div><Header /><CategoryLocation /><Footer /></div>
        )} />
        
        {/* Legacy routes - All with Header */}
        <Route path="/services/:category/:service?" component={() => (
          <div><Header /><ServiceDetailPage /><Footer /></div>
        )} />
        <Route path="/services/:slug?" component={() => (
          <div><Header /><Services /><Footer /></div>
        )} />
        <Route path="/professionals" component={() => (
          <div><Header /><Professionals /><Footer /></div>
        )} />
        <Route path="/professional/:id" component={() => (
          <div><Header /><ProfessionalProfile /><Footer /></div>
        )} />
        <Route path="/location/:country/:city/:category" component={() => (
          <div><Header /><CategoryCityPage /><Footer /></div>
        )} />
        <Route path="/location/:country/:state?/:city?" component={() => (
          <div><Header /><LocationPage /><Footer /></div>
        )} />
        
        {/* Static Pages */}
        <Route path="/privacy" component={() => (
          <div><Header /><PrivacyPolicy /><Footer /></div>
        )} />
        
        <Route path="/terms" component={() => (
          <div><Header /><TermsOfService /><Footer /></div>
        )} />
        
        <Route path="/about" component={() => (
          <div><Header /><About /><Footer /></div>
        )} />
        
        <Route path="/contact" component={() => (
          <div><Header /><Contact /><Footer /></div>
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
