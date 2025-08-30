import { Link } from "wouter";
import { Zap, Globe } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";
import CountrySelector from "@/components/country-selector";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Zap className="text-2xl mr-2" />
              <span className="text-xl font-bold">BarkClone</span>
            </div>
            <p className="text-background/80 mb-4">
              Your one-stop marketplace for discovering quality services across all categories.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-background/80 hover:text-background transition-colors"
                data-testid="link-facebook"
              >
                <SiFacebook className="text-xl" />
              </a>
              <a 
                href="#" 
                className="text-background/80 hover:text-background transition-colors"
                data-testid="link-twitter"
              >
                <SiX className="text-xl" />
              </a>
              <a 
                href="#" 
                className="text-background/80 hover:text-background transition-colors"
                data-testid="link-instagram"
              >
                <SiInstagram className="text-xl" />
              </a>
              <a 
                href="#" 
                className="text-background/80 hover:text-background transition-colors"
                data-testid="link-linkedin"
              >
                <SiLinkedin className="text-xl" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">For Customers</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-background/80 hover:text-background transition-colors" data-testid="link-get-quotes">
                  Get quotes
                </Link>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors" data-testid="link-help-center">
                  Help Center
                </a>
              </li>
              <li>
                <Link href="/ca" className="text-background/80 hover:text-background transition-colors" data-testid="link-browse-categories">
                  Browse Categories
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Service Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/ca/home-improvement" className="text-background/80 hover:text-background transition-colors" data-testid="link-home-improvement">
                  Home Improvement
                </Link>
              </li>
              <li>
                <Link href="/ca/business-services" className="text-background/80 hover:text-background transition-colors" data-testid="link-business-services">
                  Business Services
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-background/80 hover:text-background transition-colors" data-testid="link-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-background/80 hover:text-background transition-colors" data-testid="link-privacy-policy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-background/80 hover:text-background transition-colors" data-testid="link-terms">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <p className="text-background/60 text-sm">
              © {currentYear} BarkClone. All rights reserved.
            </p>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-background/60" />
              <CountrySelector />
            </div>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors" data-testid="link-terms-of-service">
              Terms of Service
            </a>
            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors" data-testid="link-privacy-policy-footer">
              Privacy Policy
            </a>
            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors" data-testid="link-cookie-policy">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
