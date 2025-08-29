import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Review {
  id: string;
  customerName: string;
  rating: number;
  reviewText: string;
  countryId: string;
  categoryIds: string[];
  createdAt: string;
}

interface ReviewSectionProps {
  title: string;
  countryId?: string;
  categoryId?: string;
  limit?: number;
  className?: string;
}

export function ReviewSection({ 
  title, 
  countryId, 
  categoryId, 
  limit = 10, 
  className = "" 
}: ReviewSectionProps) {
  // Determine which API endpoint to use based on provided parameters
  const getQueryKey = () => {
    if (categoryId && countryId) {
      return `/api/reviews/category/${categoryId}/country/${countryId}?limit=${limit}`;
    }
    if (categoryId) {
      return `/api/reviews/category/${categoryId}?limit=${limit}`;
    }
    if (countryId) {
      return `/api/reviews/country/${countryId}?limit=${limit}`;
    }
    return `/api/reviews?limit=${limit}`;
  };

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: [getQueryKey()],
    retry: false,
  });

  // Don't render if no reviews exist
  if (!isLoading && reviews.length === 0) {
    return null;
  }

  if (isLoading) {
    return (
      <section className={`py-12 ${className}`} data-testid="reviews-loading">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                    <div>
                      <div className="w-24 h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="w-16 h-3 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-gray-200 rounded"></div>
                    <div className="w-3/4 h-3 bg-gray-200 rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-12 bg-gray-50 dark:bg-gray-900 ${className}`} data-testid="reviews-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card 
              key={review.id} 
              className="hover:shadow-lg transition-shadow duration-200"
              data-testid={`review-card-${review.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-500 dark:bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {review.customerName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white" data-testid={`review-name-${review.id}`}>
                      {review.customerName}
                    </h3>
                    <div className="flex items-center" data-testid={`review-rating-${review.id}`}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                        {review.rating}/5
                      </span>
                    </div>
                  </div>
                </div>
                
                <p 
                  className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed"
                  data-testid={`review-text-${review.id}`}
                >
                  "{review.reviewText}"
                </p>
                
                <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {reviews.length > 0 && (
          <div className="text-center mt-8">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {reviews.length} of our latest customer reviews
            </p>
          </div>
        )}
      </div>
    </section>
  );
}