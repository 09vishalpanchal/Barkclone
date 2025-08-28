import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useCountryDetection } from "@/hooks/use-country-detection";

export default function CountrySelector() {
  const { currentCountry, supportedCountries, changeCountry } = useCountryDetection();

  if (!currentCountry) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-3 text-sm text-background/80 hover:text-background hover:bg-background/10 border border-background/20 rounded-md transition-colors"
          data-testid="country-selector"
        >
          <span className="mr-2">{currentCountry.flag}</span>
          <span className="hidden sm:inline">{currentCountry.name}</span>
          <span className="sm:hidden">{currentCountry.code.toUpperCase()}</span>
          <ChevronDown className="w-3 h-3 ml-1" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-white border border-gray-200 shadow-lg">
        {supportedCountries.map((country) => (
          <DropdownMenuItem
            key={country.code}
            onClick={() => changeCountry(country.code)}
            className={`flex items-center space-x-2 cursor-pointer px-3 py-2 hover:bg-gray-50 ${
              currentCountry.code === country.code ? 'bg-primary/5 text-primary' : 'text-gray-700'
            }`}
            data-testid={`country-option-${country.code}`}
          >
            <span>{country.flag}</span>
            <span>{country.name}</span>
            {currentCountry.code === country.code && (
              <span className="ml-auto text-primary">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}