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
import AdminPanel from "@/pages/admin";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services/:category/:service?" component={ServiceDetailPage} />
        <Route path="/services/:slug?" component={Services} />
        <Route path="/professionals" component={Professionals} />
        <Route path="/professional/:id" component={ProfessionalProfile} />
        <Route path="/location/:country/:city/:category" component={CategoryCityPage} />
        <Route path="/location/:country/:state?/:city?" component={LocationPage} />
        <Route path="/admin" component={AdminPanel} />
        <Route component={NotFound} />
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
