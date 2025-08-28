import { Link } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AutocompleteSearch from "@/components/autocomplete-search";
import ExploreMenu from "@/components/explore-menu";
import CountrySelector from "@/components/country-selector";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">BarkClone</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            <ExploreMenu />
            
            {/* Desktop Search */}
            <div className="w-80">
              <AutocompleteSearch placeholder="Search for a service" />
            </div>
            
            <div className="flex items-center space-x-3">
              <CountrySelector />
              <Link href="/professionals">
                <Button variant="ghost" size="sm" data-testid="nav-find-pros">
                  Find Professionals
                </Button>
              </Link>
              <Link href="/join">
                <Button variant="ghost" size="sm" data-testid="nav-join">
                  Join as a Professional
                </Button>
              </Link>
              <Button size="sm" data-testid="nav-get-quotes">
                Get Quotes
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <div className="flex items-center space-x-2">
            <AutocompleteSearch className="flex-1" placeholder="Search for a service" />
            <CountrySelector />
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              <Link href="/professionals">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Find Professionals
                </Button>
              </Link>
              <Link href="/services">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Browse Services
                </Button>
              </Link>
              <Link href="/join">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Join as a Professional
                </Button>
              </Link>
              <Button 
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Quotes
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}