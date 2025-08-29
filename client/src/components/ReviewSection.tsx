import { useQuery } from "@tanstack/react-query";
import { Star, Quote, User, Heart, CheckCircle, TrendingUp } from "lucide-react";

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
  limit = 9, 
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
      <section 
        className={`relative py-24 overflow-hidden ${className}`}
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
            linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)
          `
        }}
        data-testid="reviews-loading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6 animate-pulse">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
            <p className="text-xl text-blue-100/80">Loading amazing customer experiences...</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 animate-pulse">
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="w-5 h-5 bg-white/20 rounded"></div>
                  ))}
                </div>
                <div className="space-y-3 mb-6">
                  <div className="w-full h-4 bg-white/20 rounded"></div>
                  <div className="w-4/5 h-4 bg-white/20 rounded"></div>
                  <div className="w-3/5 h-4 bg-white/20 rounded"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                  <div>
                    <div className="w-24 h-4 bg-white/20 rounded mb-2"></div>
                    <div className="w-16 h-3 bg-white/20 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      className={`relative py-24 overflow-hidden ${className}`}
      style={{
        background: `
          radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
          linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)
        `
      }}
      data-testid="reviews-section"
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <div className="w-1 h-1 bg-white/20 rounded-full"></div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6 shadow-xl">
            <Heart className="h-8 w-8 text-white animate-pulse" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {title}
          </h2>
          
          <p className="text-xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed mb-8">
            Real stories from customers who found their perfect professional match
          </p>
          
          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white text-sm font-medium">5.0 Rating</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2">
              <CheckCircle className="h-4 w-4 text-emerald-400" />
              <span className="text-white text-sm font-medium">100% Verified</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              <span className="text-white text-sm font-medium">Growing Daily</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className={`group transform transition-all duration-700 hover:scale-105 ${
                index % 3 === 0 ? 'animate-fade-in-up' : 
                index % 3 === 1 ? 'animate-fade-in-up delay-200' : 
                'animate-fade-in-up delay-400'
              }`}
              data-testid={`review-card-${review.id}`}
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 h-full">
                
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                
                {/* Quote Icon */}
                <div className="absolute -top-3 -right-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="h-4 w-4 text-white" />
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className={`h-5 w-5 ${
                        starIndex < review.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-600"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-white/90 text-lg leading-relaxed mb-6 font-medium">
                  <span data-testid={`review-text-${review.id}`}>
                    "{review.reviewText}"
                  </span>
                </blockquote>

                {/* Customer Info */}
                <div className="flex items-center space-x-3 mt-auto">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-800"></div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base" data-testid={`review-name-${review.id}`}>
                      {review.customerName}
                    </h3>
                    <p className="text-blue-200/70 text-sm">
                      Verified Customer
                    </p>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action */}
        {reviews.length > 0 && (
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-6 bg-white/5 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/10">
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-red-400 animate-pulse" />
                <span className="text-white text-sm font-medium">
                  Join {reviews.length}+ Happy Customers
                </span>
              </div>
              <div className="w-px h-6 bg-white/20"></div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="text-white text-sm font-medium">
                  Start Your Success Story
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}