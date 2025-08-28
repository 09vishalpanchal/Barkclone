import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useCountryDetection } from "@/hooks/use-country-detection";

interface CountrySelectionPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CountrySelectionPopup({ isOpen, onClose }: CountrySelectionPopupProps) {
  const { supportedCountries, changeCountry } = useCountryDetection();

  const handleCountrySelect = (countryCode: string) => {
    changeCountry(countryCode, true);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent 
        className="sm:max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold mb-4">
            Select Your Country
          </DialogTitle>
          <p className="text-center text-gray-600 mb-6">
            Choose your country to see relevant services and professionals
          </p>
        </DialogHeader>
        
        <div className="grid grid-cols-1 gap-3">
          {supportedCountries.map((country) => (
            <Button
              key={country.code}
              variant="outline"
              onClick={() => handleCountrySelect(country.code)}
              className="h-12 justify-start space-x-3 text-left hover:bg-gray-50"
              data-testid={`country-select-${country.code}`}
            >
              <span className="text-2xl">{country.flag}</span>
              <span className="font-medium">{country.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}