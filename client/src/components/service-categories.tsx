import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Home, 
  Heart, 
  HeartHandshake, 
  Briefcase, 
  GraduationCap, 
  MoreHorizontal,
  ArrowRight
} from "lucide-react";
import type { ServiceCategory } from "@shared/schema";

const iconMap = {
  "home": Home,
  "heart-pulse": Heart,
  "heart": HeartHandshake,
  "briefcase": Briefcase,
  "graduation-cap": GraduationCap,
  "ellipsis-h": MoreHorizontal,
};

const categoryImages = {
  "home-garden": [
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ],
  "health-wellbeing": [
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ],
  "weddings-events": [
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ],
  "business-services": [
    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ],
  "lessons-training": [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ],
  "other-services": [
    "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=100"
  ]
};

export default function ServiceCategories() {
  const { data: categories = [], isLoading } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-4 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Discover Quality Services</h2>
          <p className="text-muted-foreground text-lg">Browse by category to find the perfect service for your needs</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category: ServiceCategory) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap] || Home;
            const images = categoryImages[category.slug as keyof typeof categoryImages] || [];
            
            return (
              <Card 
                key={category.id} 
                className="service-card-hover cursor-pointer group"
                data-testid={`card-category-${category.slug}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <IconComponent className="text-primary text-2xl mr-3" />
                    <h3 className="text-xl font-semibold text-foreground">{category.name}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  {images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${category.name} service ${index + 1}`}
                          className="w-full h-16 object-cover rounded"
                        />
                      ))}
                    </div>
                  )}
                  <Link href={`/services/${category.slug}`}>
                    <Button 
                      variant="ghost" 
                      className="text-primary hover:text-primary/80 font-medium transition-colors p-0 h-auto group-hover:gap-2"
                      data-testid={`button-view-services-${category.slug}`}
                    >
                      View All Services
                      <ArrowRight className="ml-1 h-4 w-4 transition-all" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
