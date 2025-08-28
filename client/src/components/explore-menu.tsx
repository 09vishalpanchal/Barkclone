import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, Home, Heart, Calendar, Briefcase, GraduationCap, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const mainCategories = [
  {
    id: "home-garden",
    name: "Home & Garden",
    icon: Home,
    slug: "home",
    services: [
      "House Cleaning",
      "Gardening",
      "Painting & Decorating", 
      "Plumbing",
      "Electrical Work",
      "Roofing",
      "Landscaping",
      "Interior Design"
    ]
  },
  {
    id: "health-wellbeing",
    name: "Health & Wellbeing",
    icon: Heart,
    slug: "health",
    services: [
      "Personal Training",
      "Counseling",
      "Massage Therapy",
      "Nutrition Coaching",
      "Yoga Instruction",
      "Physical Therapy",
      "Mental Health Support",
      "Wellness Coaching"
    ]
  },
  {
    id: "weddings-events",
    name: "Weddings & Events",
    icon: Calendar,
    slug: "events",
    services: [
      "Wedding Photography",
      "DJ Services",
      "Event Planning",
      "Catering",
      "Venue Decoration",
      "Wedding Videography",
      "Live Music",
      "Party Entertainment"
    ]
  },
  {
    id: "business-services",
    name: "Business Services",
    icon: Briefcase,
    slug: "business",
    services: [
      "Web Design",
      "Accounting",
      "Social Media Marketing",
      "SEO Services",
      "App Development",
      "Business Consulting",
      "Graphic Design",
      "Content Writing"
    ]
  },
  {
    id: "lessons-training",
    name: "Lessons & Training",
    icon: GraduationCap,
    slug: "lessons",
    services: [
      "Music Lessons",
      "Language Tutoring",
      "Life Coaching",
      "Dog Training",
      "Driving Lessons",
      "Academic Tutoring",
      "Art Classes",
      "Fitness Training"
    ]
  }
];

export default function ExploreMenu() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="hidden lg:flex items-center space-x-1" data-testid="explore-menu">
      {mainCategories.map((category) => {
        const IconComponent = category.icon;
        
        return (
          <DropdownMenu 
            key={category.id}
            onOpenChange={(open) => {
              setOpenDropdown(open ? category.id : null);
            }}
          >
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-10 px-3 text-sm font-medium hover:bg-gray-100 data-[state=open]:bg-gray-100"
                data-testid={`dropdown-${category.slug}`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {category.name}
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="w-64 p-2"
              align="start"
              data-testid={`dropdown-content-${category.slug}`}
            >
              <DropdownMenuLabel className="text-sm font-semibold text-gray-900">
                {category.name}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {category.services.map((service, index) => (
                  <DropdownMenuItem key={index} asChild>
                    <Link
                      href={`/services/${category.slug}/${service.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`}
                      className="block w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
                      data-testid={`service-link-${service.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {service}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  href={`/services/${category.slug}`}
                  className="block w-full px-2 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded cursor-pointer"
                  data-testid={`view-all-${category.slug}`}
                >
                  View All {category.name} Services
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      })}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-10 px-3 text-sm font-medium hover:bg-gray-100 data-[state=open]:bg-gray-100"
            data-testid="dropdown-more"
          >
            <MoreHorizontal className="w-4 h-4 mr-2" />
            More
            <ChevronDown className="w-3 h-3 ml-1" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48 p-2" align="start">
          <DropdownMenuLabel className="text-sm font-semibold text-gray-900">
            Other Services
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link
              href="/services/automotive"
              className="block w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
              data-testid="service-link-automotive"
            >
              Automotive
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link
              href="/services/pet-care"
              className="block w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
              data-testid="service-link-pet-care"
            >
              Pet Care
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link
              href="/services/technology"
              className="block w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
              data-testid="service-link-technology"
            >
              Technology
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link
              href="/services/legal"
              className="block w-full px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer"
              data-testid="service-link-legal"
            >
              Legal Services
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link
              href="/services"
              className="block w-full px-2 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded cursor-pointer"
              data-testid="view-all-services"
            >
              Browse All Services
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}