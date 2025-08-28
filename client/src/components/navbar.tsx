import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Zap } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/professionals", label: "For Professionals" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#help", label: "Help" },
  ];

  return (
    <nav className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center" data-testid="link-home">
              <Zap className="text-primary text-2xl mr-2" />
              <span className="text-xl font-bold text-foreground">BarkClone</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Link>
            ))}
            <Button 
              variant="ghost" 
              className="text-primary hover:text-primary/80 transition-colors font-medium"
              data-testid="button-login"
            >
              Log In
            </Button>
            <Button 
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium"
              data-testid="button-signup"
            >
              Sign Up
            </Button>
          </div>
          
          <div className="md:hidden flex items-center">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-lg"
                      onClick={() => setIsOpen(false)}
                      data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="flex flex-col space-y-2 pt-4">
                    <Button 
                      variant="ghost" 
                      className="justify-start text-primary hover:text-primary/80"
                      data-testid="button-mobile-login"
                    >
                      Log In
                    </Button>
                    <Button 
                      className="justify-start bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      data-testid="button-mobile-signup"
                    >
                      Sign Up
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
