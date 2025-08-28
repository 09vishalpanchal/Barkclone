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
          variant="outline"
          size="sm"
          className="h-8 px-3 text-sm border-gray-300 hover:bg-gray-50"
          data-testid="country-selector"
        >
          <span className="mr-2">{currentCountry.flag}</span>
          <span className="hidden sm:inline">{currentCountry.name}</span>
          <span className="sm:hidden">{currentCountry.code.toUpperCase()}</span>
          <ChevronDown className="w-3 h-3 ml-1" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {supportedCountries.map((country) => (
          <DropdownMenuItem
            key={country.code}
            onClick={() => changeCountry(country.code)}
            className={`flex items-center space-x-2 cursor-pointer ${
              currentCountry.code === country.code ? 'bg-primary/5' : ''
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