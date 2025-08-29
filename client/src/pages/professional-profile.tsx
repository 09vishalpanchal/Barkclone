import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SimpleContactForm from "@/components/simple-contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  CheckCircle, 
  MapPin, 
  Clock, 
  Phone, 
  Globe, 
  ArrowLeft,
  Calendar,
  Award
} from "lucide-react";
import type { ProfessionalWithDetails, Review, User } from "@shared/schema";

interface ReviewWithCustomer extends Review {
  customer: User;
}

export default function ProfessionalProfile() {
  const { id } = useParams();
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  const { data: professional, isLoading, error } = useQuery({
    queryKey: ["/api/professionals", id],
    enabled: !!id,
  });

  const { data: reviews, isLoading: reviewsLoading } = useQuery({
    queryKey: ["/api/professionals", id, "reviews"],
    enabled: !!id,
  });

  const formatPrice = (priceInCents: number) => {
    return `$${(priceInCents / 100).toFixed(0)}`;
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-4 w-24 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="h-64 w-full mb-6" />
              <Skeleton className="h-40 w-full mb-6" />
              <Skeleton className="h-60 w-full" />
            </div>
            <div>
              <Skeleton className="h-80 w-full" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !professional) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-6" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-foreground mb-4">Professional Not Found</h1>
            <p className="text-muted-foreground mb-6">The professional you're looking for doesn't exist or has been removed.</p>
            <Link href="/professionals">
              <Button data-testid="button-browse-professionals">Browse All Professionals</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const prof = professional as ProfessionalWithDetails & { reviews?: ReviewWithCustomer[] };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link href="/professionals" className="inline-flex items-center text-primary hover:text-primary/80 mb-6" data-testid="link-back-professionals">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Professionals
        </Link>
      </div>

      {/* Professional Header */}
      <section className="bg-muted/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="w-32 h-32" data-testid={`img-professional-avatar-${prof.id}`}>
              <AvatarImage 
                src={prof.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"} 
                alt={`${prof.user.firstName} ${prof.user.lastName}`} 
              />
              <AvatarFallback>
                {prof.user.firstName[0]}{prof.user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2" data-testid={`text-professional-name-${prof.id}`}>
                    {prof.user.firstName} {prof.user.lastName}
                  </h1>
                  {prof.businessName && (
                    <p className="text-xl text-muted-foreground mb-2" data-testid={`text-business-name-${prof.id}`}>
                      {prof.businessName}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span data-testid={`text-location-${prof.id}`}>{prof.location}</span>
                    </div>
                    {prof.experience && (
                      <div className="flex items-center">
                        <Award className="w-4 h-4 mr-1" />
                        <span data-testid={`text-experience-${prof.id}`}>{prof.experience} years experience</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0 text-right">
                  {prof.hourlyRate && (
                    <div className="text-2xl font-bold text-primary mb-1" data-testid={`text-hourly-rate-${prof.id}`}>
                      {formatPrice(prof.hourlyRate)}/hr
                    </div>
                  )}
                  <div className="flex items-center justify-end">
                    <div className="flex mr-2">
                      {renderStars(prof.avgRating)}
                    </div>
                    <span className="text-sm text-muted-foreground" data-testid={`text-rating-${prof.id}`}>
                      {prof.avgRating.toFixed(1)} ({prof.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {prof.isVerified && (
                  <Badge variant="default" className="bg-primary text-primary-foreground">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified Professional
                  </Badge>
                )}
                {prof.serviceCategories?.map((category) => (
                  <Badge key={category.id} variant="secondary">
                    {category.name}
                  </Badge>
                ))}
              </div>
              
              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {prof.phoneNumber && (
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-1" />
                    <span data-testid={`text-phone-${prof.id}`}>{prof.phoneNumber}</span>
                  </div>
                )}
                {prof.website && (
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-1" />
                    <a 
                      href={prof.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80"
                      data-testid={`link-website-${prof.id}`}
                    >
                      Website
                    </a>
                  </div>
                )}
                {prof.availability && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span data-testid={`text-availability-${prof.id}`}>{prof.availability}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              {prof.bio && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground mb-4">About</h2>
                    <p className="text-muted-foreground" data-testid={`text-bio-${prof.id}`}>
                      {prof.bio}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Gallery */}
              {prof.gallery && prof.gallery.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Portfolio</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {prof.gallery.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Portfolio ${index + 1}`}
                          className="w-full h-32 object-cover rounded-md"
                          data-testid={`img-gallery-${prof.id}-${index}`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Reviews */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Reviews ({prof.reviewCount})
                  </h2>
                  
                  {reviewsLoading ? (
                    <div className="space-y-4">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="h-24 w-full" />
                      ))}
                    </div>
                  ) : reviews && reviews.length > 0 ? (
                    <div className="space-y-4">
                      {reviews.map((review: ReviewWithCustomer) => (
                        <div key={review.id} className="border-b border-border pb-4 last:border-b-0">
                          <div className="flex items-start gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarFallback>
                                {review.customer.firstName[0]}{review.customer.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-foreground" data-testid={`text-review-customer-${review.id}`}>
                                  {review.customer.firstName} {review.customer.lastName}
                                </span>
                                <div className="flex">
                                  {renderStars(review.rating)}
                                </div>
                              </div>
                              {review.comment && (
                                <p className="text-muted-foreground" data-testid={`text-review-comment-${review.id}`}>
                                  {review.comment}
                                </p>
                              )}
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(review.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No reviews yet.</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Actions */}
            <div className="space-y-6">
              {/* Quote Request Card */}
              <Card className="sticky top-4">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Get a Quote</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Request a personalized quote for your project
                  </p>
                  
                  <Button 
                    onClick={() => setShowQuoteForm(true)}
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    data-testid={`button-request-quote-${prof.id}`}
                  >
                    Request Quote
                  </Button>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Response time:</span>
                      <span className="font-medium">Within 24 hours</span>
                    </div>
                    {prof.hourlyRate && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Starting rate:</span>
                        <span className="font-medium">{formatPrice(prof.hourlyRate)}/hr</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Free consultation:</span>
                      <span className="font-medium text-primary">Yes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Professional Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{prof.avgRating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Reviews</span>
                      <span className="font-medium">{prof.reviewCount}</span>
                    </div>
                    {prof.experience && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Experience</span>
                        <span className="font-medium">{prof.experience} years</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Verification</span>
                      <div className="flex items-center gap-1">
                        {prof.isVerified ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="font-medium text-primary">Verified</span>
                          </>
                        ) : (
                          <span className="font-medium text-muted-foreground">Pending</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {showQuoteForm && professional && (
        <SimpleContactForm
          categoryName={`Service from ${professional.businessName || professional.user?.firstName}`}
          onClose={() => setShowQuoteForm(false)}
          onComplete={() => setShowQuoteForm(false)}
        />
      )}

      <Footer />
    </div>
  );
}
