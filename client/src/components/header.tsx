import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import LocationSelector from "@/components/location-selector";

export default function Header() {
  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Logo and Location */}
            <div className="flex items-center space-x-6">
              <Link href="/">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-white font-bold text-lg">B</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">BarkClone</span>
                </div>
              </Link>
              
              <LocationSelector />
            </div>

            {/* Right side - Navigation */}
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="text-gray-600 hover:text-gray-900 transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-900 transition-colors">
                Terms
              </Link>
              <Link href="/contact">
                <Button 
                  className="bg-primary hover:bg-primary/90 text-white px-6" 
                  size="sm" 
                  data-testid="nav-contact"
                >
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">B</span>
                </div>
                <span className="text-lg font-bold text-gray-900">BarkClone</span>
              </div>
            </Link>

            {/* Mobile Contact Button */}
            <Link href="/contact">
              <Button 
                className="bg-primary hover:bg-primary/90 text-white" 
                size="sm" 
                data-testid="mobile-nav-contact"
              >
                Quote
              </Button>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}