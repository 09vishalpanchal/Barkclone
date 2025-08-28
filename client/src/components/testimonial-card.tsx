import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  rating: number;
  comment: string;
  customerName: string;
  customerImage?: string;
}

export default function TestimonialCard({ 
  rating, 
  comment, 
  customerName, 
  customerImage 
}: TestimonialCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="shadow-sm border border-border" data-testid={`card-testimonial-${customerName.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex mb-3">
          {renderStars(rating)}
        </div>
        <p className="text-foreground mb-4" data-testid={`text-testimonial-comment-${customerName.toLowerCase().replace(/\s+/g, '-')}`}>
          "{comment}"
        </p>
        <div className="flex items-center">
          <img
            src={customerImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
            alt={`${customerName} - Customer`}
            className="w-10 h-10 rounded-full mr-3 object-cover"
            data-testid={`img-customer-avatar-${customerName.toLowerCase().replace(/\s+/g, '-')}`}
          />
          <div>
            <p className="font-medium text-foreground" data-testid={`text-customer-name-${customerName.toLowerCase().replace(/\s+/g, '-')}`}>
              {customerName}
            </p>
            <p className="text-sm text-muted-foreground">Customer</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
