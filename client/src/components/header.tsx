import { Link } from "wouter";
import { Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AutocompleteSearch from "@/components/autocomplete-search";
import ExploreMenu from "@/components/explore-menu";

export default function Header() {
  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Logo and Explore */}
            <div className="flex items-center space-x-8">
              <Link href="/">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-white font-bold text-lg">B</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">bark</span>
                </div>
              </Link>
              <ExploreMenu />
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-lg mx-8">
              <AutocompleteSearch placeholder="Search for services..." />
            </div>

            {/* Right side - Join as Professional */}
            <div className="flex items-center space-x-4">
              <Link href="/join-professional">
                <Button 
                  className="bg-primary hover:bg-primary/90 text-white px-6" 
                  size="sm" 
                  data-testid="nav-join-professional"
                >
                  Join as a Professional!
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
                <span className="text-lg font-bold text-gray-900">bark</span>
              </div>
            </Link>

            {/* Mobile Menu and Search */}
            <div className="flex items-center space-x-3">
              <ExploreMenu />
              <Button variant="ghost" size="sm" data-testid="mobile-search-button">
                <Search className="h-5 w-5" />
              </Button>
              <Link href="/join-professional">
                <Button variant="ghost" size="sm" data-testid="mobile-join">
                  Join
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="pb-3">
            <AutocompleteSearch className="w-full" placeholder="What service do you need?" />
          </div>
        </div>
      </header>
    </>
  );
}