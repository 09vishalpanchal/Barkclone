import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface SearchBarProps {
  onSearch?: (service: string, location: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [, navigate] = useLocation();

  const handleSearch = () => {
    if (onSearch) {
      onSearch(service, location);
    } else {
      // Navigate to contact page with search params for quote requests
      const params = new URLSearchParams();
      if (service) params.set("service", service);
      if (location) params.set("location", location);
      navigate(`/contact?${params.toString()}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-card rounded-lg shadow-lg p-2">
      <div className="flex flex-col md:flex-row gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="What service do you need?"
            value={service}
            onChange={(e) => setService(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            data-testid="input-service"
          />
        </div>
        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter your location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            data-testid="input-location"
          />
        </div>
        <Button
          onClick={handleSearch}
          className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-2 rounded-md font-medium transition-colors"
          data-testid="button-search"
        >
          Search
        </Button>
      </div>
    </div>
  );
}
