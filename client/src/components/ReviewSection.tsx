import { useQuery } from "@tanstack/react-query";
import { Star, Quote, User, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  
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

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || reviews.length <= 3) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, reviews.length - 2));
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  // Navigation functions
  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, reviews.length - 2));
  };

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, reviews.length - 2)) % Math.max(1, reviews.length - 2));
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  // Don't render if no reviews exist
  if (!isLoading && reviews.length === 0) {
    return null;
  }

  if (isLoading) {
    return (
      <section 
        className={`relative py-20 overflow-hidden ${className}`}
        style={{
          background: `linear-gradient(135deg, 
                       rgba(15, 23, 42, 0.95) 0%, 
                       rgba(30, 41, 59, 0.92) 50%,
                       rgba(51, 65, 85, 0.95) 100%)`
        }}
        data-testid="reviews-loading"
      >
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500/50 via-purple-600/50 to-pink-500/50 rounded-full mb-8 animate-pulse">
              <Quote className="h-10 w-10 text-white/50" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white/80 mb-6">{title}</h2>
          </div>
          
          <div className="overflow-hidden rounded-2xl">
            <div className="flex">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex-shrink-0 px-4 w-1/3">
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 animate-pulse h-full">
                    <div className="flex items-center justify-center mb-6">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, j) => (
                          <div key={j} className="w-6 h-6 bg-white/20 rounded"></div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3 mb-8 min-h-[120px]">
                      <div className="w-full h-4 bg-white/20 rounded"></div>
                      <div className="w-5/6 h-4 bg-white/20 rounded"></div>
                      <div className="w-4/6 h-4 bg-white/20 rounded"></div>
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                      <div className="w-14 h-14 bg-white/20 rounded-full"></div>
                      <div>
                        <div className="w-24 h-4 bg-white/20 rounded mb-2"></div>
                        <div className="w-16 h-3 bg-white/20 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      className={`relative py-20 overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, 
                     rgba(15, 23, 42, 0.95) 0%, 
                     rgba(30, 41, 59, 0.92) 25%,
                     rgba(51, 65, 85, 0.95) 50%,
                     rgba(71, 85, 105, 0.92) 75%,
                     rgba(30, 41, 59, 0.95) 100%), 
                     url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M50 50c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zM10 10c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zM70 70c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}
      data-testid="reviews-section"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-16 w-24 h-24 bg-blue-500/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-32 right-24 w-32 h-32 bg-purple-500/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 bg-emerald-500/8 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-amber-500/8 rounded-full blur-xl animate-pulse delay-3000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse delay-4000"></div>
      </div>

      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-full mb-8 shadow-2xl">
            <Quote className="h-10 w-10 text-white drop-shadow-lg" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-100/90 max-w-4xl mx-auto leading-relaxed font-light">
            Discover why thousands of customers trust our platform to connect with exceptional professionals
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-8 text-white/70">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
              <span className="text-sm font-medium">100% Verified Reviews</span>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium">Trusted Platform</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium">5-Star Average</span>
            </div>
          </div>
        </div>

        {/* Reviews Slider */}
        <div className="relative">
          {/* Navigation Buttons */}
          {reviews.length > 3 && (
            <>
              <button
                onClick={goToPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                data-testid="prev-review-button"
              >
                <ChevronLeft className="h-6 w-6 text-white group-hover:text-blue-200" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                data-testid="next-review-button"
              >
                <ChevronRight className="h-6 w-6 text-white group-hover:text-blue-200" />
              </button>
            </>
          )}

          {/* Slider Container */}
          <div 
            ref={sliderRef}
            className="overflow-hidden rounded-2xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                width: `${Math.ceil(reviews.length / 3) * 100}%`
              }}
            >
              {reviews.map((review, index) => (
                <div
                  key={review.id}
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / Math.ceil(reviews.length / 3) / 3}%` }}
                  data-testid={`review-card-${review.id}`}
                >
                  {/* Card Background with Glassmorphism */}
                  <div className="group relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 shadow-2xl hover:shadow-blue-500/10 h-full">
                    
                    {/* Gradient Border Effect on Hover */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
                    
                    {/* Quote Icon */}
                    <div className="absolute -top-4 -left-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                        <Quote className="h-5 w-5 text-white" />
                      </div>
                    </div>

                    {/* Star Rating */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            className={`h-6 w-6 transition-colors duration-300 ${
                              starIndex < review.rating
                                ? "text-yellow-400 fill-current drop-shadow-lg filter drop-shadow-yellow-400/50"
                                : "text-white/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Text */}
                    <blockquote className="text-white/95 text-lg leading-relaxed mb-8 font-medium text-center italic min-h-[120px] flex items-center justify-center">
                      <span>
                        <span className="text-2xl text-blue-300 font-serif">"</span>
                        <span data-testid={`review-text-${review.id}`}>
                          {review.reviewText}
                        </span>
                        <span className="text-2xl text-blue-300 font-serif">"</span>
                      </span>
                    </blockquote>

                    {/* Customer Info */}
                    <div className="flex items-center justify-center">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center ring-4 ring-white/20 shadow-xl">
                            <User className="h-7 w-7 text-white drop-shadow-sm" />
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-white/20 shadow-lg"></div>
                        </div>
                        <div className="text-center">
                          <h3 className="text-white font-bold text-lg" data-testid={`review-name-${review.id}`}>
                            {review.customerName}
                          </h3>
                          <p className="text-blue-200/80 text-sm font-medium">
                            Verified Customer
                          </p>
                          <div className="text-xs text-white/50 mt-1">
                            {new Date(review.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Decorative Light Effect */}
                    <div className="absolute bottom-4 right-4 w-20 h-20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-2xl group-hover:scale-150 group-hover:opacity-75 transition-all duration-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Indicators */}
          {reviews.length > 3 && (
            <div className="flex justify-center mt-8 space-x-3">
              {Array.from({ length: Math.max(1, reviews.length - 2) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  data-testid={`slide-indicator-${index}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Section */}
        {reviews.length > 0 && (
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 border border-white/10">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 text-sm font-medium">
                  Showing {reviews.length} recent reviews
                </span>
              </div>
              <div className="w-px h-4 bg-white/20"></div>
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-white/80 text-sm font-medium">
                  All 5-star experiences
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none"></div>
    </section>
  );
}