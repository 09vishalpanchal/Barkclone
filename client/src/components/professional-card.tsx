import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, CheckCircle, MapPin } from "lucide-react";
import { Link } from "wouter";
import type { ProfessionalWithDetails } from "@shared/schema";

interface ProfessionalCardProps {
  professional: ProfessionalWithDetails;
}

export default function ProfessionalCard({ professional }: ProfessionalCardProps) {
  const formatPrice = (priceInCents: number) => {
    return `$${(priceInCents / 100).toFixed(0)}/hr`;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />);
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <Card className="service-card-hover cursor-pointer" data-testid={`card-professional-${professional.id}`}>
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={professional.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"}
            alt={`${professional.user.firstName} ${professional.user.lastName}`}
            className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            data-testid={`img-professional-avatar-${professional.id}`}
          />
          
          <h3 className="font-semibold text-foreground mb-1" data-testid={`text-professional-name-${professional.id}`}>
            {professional.user.firstName} {professional.user.lastName}
          </h3>
          
          {professional.businessName && (
            <p className="text-sm text-muted-foreground mb-2" data-testid={`text-business-name-${professional.id}`}>
              {professional.businessName}
            </p>
          )}
          
          <div className="flex justify-center items-center mb-2">
            <div className="flex">
              {renderStars(professional.avgRating)}
            </div>
            <span className="ml-2 text-sm text-muted-foreground" data-testid={`text-rating-${professional.id}`}>
              {professional.avgRating.toFixed(1)} ({professional.reviewCount})
            </span>
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span data-testid={`text-location-${professional.id}`}>{professional.location}</span>
          </div>
          
          {professional.hourlyRate && (
            <div className="text-lg font-semibold text-primary mb-3" data-testid={`text-price-${professional.id}`}>
              {formatPrice(professional.hourlyRate)}
            </div>
          )}
          
          {professional.isVerified && (
            <div className="flex items-center justify-center text-xs text-primary mb-3">
              <CheckCircle className="w-4 h-4 mr-1" />
              <span>Verified Professional</span>
            </div>
          )}
          
          <div className="flex flex-wrap gap-1 mb-4">
            {professional.serviceCategories.slice(0, 2).map((category) => (
              <Badge key={category.id} variant="secondary" className="text-xs">
                {category.name}
              </Badge>
            ))}
          </div>
          
          <div className="flex gap-2 w-full">
            <Link href={`/professional/${professional.id}`} className="flex-1">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                data-testid={`button-view-profile-${professional.id}`}
              >
                View Profile
              </Button>
            </Link>
            <Button 
              size="sm" 
              className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              data-testid={`button-get-quote-${professional.id}`}
            >
              Get Quote
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
