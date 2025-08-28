import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Star, 
  Users, 
  ArrowRight,
  ChevronRight
} from "lucide-react";

export default function BarkStructure() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  // Extract URL parameters
  const { country, category, city, locality } = params;

  // Fetch data based on current page level
  const { data: countries } = useQuery({
    queryKey: ["/api/admin/countries"]
  });

  const { data: cities } = useQuery({
    queryKey: ["/api/admin/cities"]
  });

  const { data: localities } = useQuery({
    queryKey: ["/api/admin/localities"]
  });

  const { data: categories } = useQuery({
    queryKey: ["/api/categories"]
  });

  const { data: professionals } = useQuery({
    queryKey: ["/api/professionals"]
  });

  // Find current location data
  const currentCountry = countries?.find(c => c.code === country);
  const currentCategory = categories?.find(c => c.slug === category);
  const currentCity = cities?.find(c => c.slug === city);
  const currentLocality = localities?.find(l => l.slug === locality);

  // Determine page type and content
  const getPageType = () => {
    if (locality) return 'locality';
    if (city) return 'city';
    if (category) return 'subcategory';
    if (country) return 'country';
    return 'home';
  };

  const pageType = getPageType();

  // Render breadcrumbs
  const renderBreadcrumbs = () => {
    const breadcrumbs = [];
    
    if (currentCountry) {
      breadcrumbs.push({ name: currentCountry.name, path: `/${country}` });
    }
    if (currentCategory) {
      breadcrumbs.push({ name: currentCategory.name, path: `/${country}/${category}` });
    }
    if (currentCity) {
      breadcrumbs.push({ name: currentCity.name, path: `/${country}/${category}/${city}` });
    }
    if (currentLocality) {
      breadcrumbs.push({ name: currentLocality.name, path: `/${country}/${category}/${city}/${locality}` });
    }

    return (
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6" data-testid="breadcrumb-nav">
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center">
            {index > 0 && <ChevronRight className="w-4 h-4 mx-2" />}
            <button
              onClick={() => setLocation(crumb.path)}
              className="hover:text-blue-600 hover:underline"
              data-testid={`breadcrumb-${crumb.name.toLowerCase()}`}
            >
              {crumb.name}
            </button>
          </div>
        ))}
      </nav>
    );
  };

  // Press logos section (matching Bark.com design)
  const renderPressLogos = () => (
    <div className="flex justify-center items-center space-x-8 mb-8 opacity-60">
      <div className="text-sm font-semibold text-gray-400">BBC</div>
      <div className="text-sm font-semibold text-gray-400">Daily Mail</div>
      <div className="text-sm font-semibold text-gray-400">The Guardian</div>
      <div className="text-sm font-semibold text-gray-400">Harpers Bazaar</div>
      <div className="text-sm font-semibold text-gray-400">Cosmopolitan</div>
    </div>
  );

  // Country page content (Main landing like /en/gb/)
  const renderCountryPage = () => (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Find the perfect professional for you
          </h1>
          <h2 className="text-xl mb-8 text-blue-100">Get free quotes within minutes</h2>
          
          {/* Main Search Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-3 shadow-xl flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="What service do you need?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-gray-900 border-none focus:ring-0"
                  data-testid="input-service-search"
                />
              </div>
              <Button 
                className="bg-orange-500 hover:bg-orange-600 h-12 px-8"
                data-testid="button-search"
              >
                Search
                <Search className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <p className="text-blue-200 text-sm mt-4">
            Popular: House Cleaning, Web Design, Personal Trainers
          </p>
        </div>
      </section>

      {/* Popular Services Carousel */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-popular-services">Popular</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {categories?.slice(0, 6).map((cat) => (
              <Card 
                key={cat.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setLocation(`/${country}/${cat.slug}`)}
                data-testid={`card-service-${cat.slug}`}
              >
                <CardContent className="p-4 text-center">
                  <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
                  <h3 className="font-medium text-sm">{cat.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Discover Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-discover">Discover</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/home`)}
              data-testid="card-category-home"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="font-semibold text-sm">Home & Garden</h3>
            </Card>
            
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/health`)}
              data-testid="card-category-health"
            >
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💪</span>
              </div>
              <h3 className="font-semibold text-sm">Health & Wellbeing</h3>
            </Card>
            
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/events`)}
              data-testid="card-category-events"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎉</span>
              </div>
              <h3 className="font-semibold text-sm">Weddings & Events</h3>
            </Card>
            
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/business`)}
              data-testid="card-category-business"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="font-semibold text-sm">Business Services</h3>
            </Card>
            
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/lessons`)}
              data-testid="card-category-lessons"
            >
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="font-semibold text-sm">Lessons & Training</h3>
            </Card>
            
            <Card 
              className="cursor-pointer hover:shadow-lg transition-shadow text-center p-6"
              onClick={() => setLocation(`/${country}/more`)}
              data-testid="card-category-other"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold text-sm">Other services</h3>
            </Card>
          </div>
        </div>
      </section>

      {/* Most Popular Categories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-most-popular">Most Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {categories?.slice(0, 18).map((cat) => (
              <Card 
                key={cat.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setLocation(`/${country}/${cat.slug}`)}
                data-testid={`card-popular-${cat.slug}`}
              >
                <CardContent className="p-3 text-center">
                  <div className="w-full h-16 bg-gray-200 rounded mb-2"></div>
                  <h3 className="font-medium text-xs">{cat.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center" data-testid="testimonial-1">
              <blockquote className="text-gray-600 mb-4">
                "I have used this platform twice now for two completely different services and I've had a fantastic experience both times!"
              </blockquote>
              <cite className="font-semibold">Jayne</cite>
            </div>
            <div className="text-center" data-testid="testimonial-2">
              <blockquote className="text-gray-600 mb-4">
                "One of the most honest experiences I've had on the web, ever! I recommend this platform for searching for business professionals."
              </blockquote>
              <cite className="font-semibold">Barend</cite>
            </div>
            <div className="text-center" data-testid="testimonial-3">
              <blockquote className="text-gray-600 mb-4">
                "Excellent service. They responded much faster than I had anticipated and I was left with a wide range of offers. Brilliant work!"
              </blockquote>
              <cite className="font-semibold">Sunny</cite>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  // Main Category page (like /en/gb/business/)
  const renderMainCategoryPage = () => {
    const mainCategoryName = category?.charAt(0).toUpperCase() + category?.slice(1);
    
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {renderBreadcrumbs()}
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="hero-category-title">
              Find {mainCategoryName} professionals near you
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              What service do you need?
            </p>
            
            <div className="max-w-md mx-auto mb-8">
              <div className="bg-white border rounded-lg p-2 flex">
                <Input
                  type="text"
                  placeholder="Where do you need it?"
                  className="border-none flex-1"
                  data-testid="input-location"
                />
                <Button 
                  className="bg-orange-500 hover:bg-orange-600"
                  data-testid="button-continue"
                >
                  Continue
                </Button>
              </div>
            </div>
          </div>

          {renderPressLogos()}

          {/* Category Description */}
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-help-finding">
              Need help finding a {mainCategoryName} professional?
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              You can find the best {mainCategoryName} professionals on our platform. Start your search and get free quotes now!
            </p>
            <p className="text-gray-600 mb-8">
              First time looking for a {mainCategoryName} professional and not sure where to start? Tell us about your project and we'll send you a list of {mainCategoryName} professionals to review. There's no pressure to hire, so you can compare profiles, read previous reviews and ask for more information before you make your decision.
            </p>
            <p className="text-gray-600 font-semibold mb-8">Best of all - it's completely free!</p>
            
            {/* How it works */}
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center" data-testid="step-1">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="font-semibold mb-2">Tell us what you need</h3>
                <p className="text-gray-600 text-sm">We'll help you find {mainCategoryName} professionals. Help us refine your search by telling us your requirements and we'll contact service providers in your area to help you.</p>
              </div>
              <div className="text-center" data-testid="step-2">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <h3 className="font-semibold mb-2">Receive Free Quotes</h3>
                <p className="text-gray-600 text-sm">You'll receive free quotes from professionals and get quick notifications via our website or app. We make sure we do the leg work for you!</p>
              </div>
              <div className="text-center" data-testid="step-3">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="font-semibold mb-2">Choose your {mainCategoryName} professional</h3>
                <p className="text-gray-600 text-sm">Pick from some of the best providers in your area. With easy access to reviews and direct contact with {mainCategoryName} professionals, you can be confident with your choice.</p>
              </div>
            </div>

            <div className="text-center mb-12">
              <Button 
                size="lg" 
                className="bg-orange-500 hover:bg-orange-600 px-8"
                data-testid="button-get-quotes"
              >
                Get quotes from {mainCategoryName} professionals near you
              </Button>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="text-popular-categories">Popular Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories?.slice(0, 9).map((cat) => (
                <Card 
                  key={cat.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setLocation(`/${country}/${cat.slug}`)}
                  data-testid={`card-category-${cat.slug}`}
                >
                  <CardContent className="p-4 flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded"></div>
                    <div>
                      <h3 className="font-semibold">{cat.name}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* All Services */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="text-all-services">All services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Group services by category */}
              <div>
                <h3 className="font-semibold text-lg mb-3 text-blue-600">
                  <button 
                    className="hover:underline"
                    data-testid="link-category-group-1"
                  >
                    Financial Services
                  </button>
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><button className="text-blue-600 hover:underline" data-testid="link-accounting">Accounting</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-bookkeeping">Bookkeeping Services</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-tax">Tax Preparation</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-payroll">Payroll Services</button></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-3 text-blue-600">
                  <button 
                    className="hover:underline"
                    data-testid="link-category-group-2"
                  >
                    Marketing Services
                  </button>
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><button className="text-blue-600 hover:underline" data-testid="link-web-design">Web Design</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-seo">SEO Services</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-social-media">Social Media Marketing</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-branding">Branding</button></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-3 text-blue-600">
                  <button 
                    className="hover:underline"
                    data-testid="link-category-group-3"
                  >
                    Legal Services
                  </button>
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><button className="text-blue-600 hover:underline" data-testid="link-legal">Commercial Legal Services</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-employment">Employment Law</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-ip">Intellectual Property</button></li>
                  <li><button className="text-blue-600 hover:underline" data-testid="link-contracts">Contract Law</button></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Subcategory page content (like /en/gb/accountants/)
  const renderSubcategoryPage = () => (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {renderBreadcrumbs()}
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" data-testid="hero-subcategory-title">
            Find {currentCategory?.name} near you
          </h1>
          
          {/* Location Search */}
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white border rounded-lg p-2 flex">
              <Input
                type="text"
                placeholder="Where do you need it?"
                className="border-none flex-1"
                data-testid="input-location-search"
              />
              <Button 
                className="bg-orange-500 hover:bg-orange-600"
                data-testid="button-go"
              >
                Go
              </Button>
            </div>
          </div>
        </div>

        {renderPressLogos()}

        {/* Service Description */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="text-need-help">
            Need help finding {currentCategory?.name.toLowerCase()}?
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            You can find the best {currentCategory?.name} on our platform. Start your search and get free quotes now!
          </p>
          <p className="text-gray-600 mb-8">
            First time looking for {currentCategory?.name.toLowerCase()} and not sure where to start? Tell us about your project and we'll send you a list of {currentCategory?.name} to review. There's no pressure to hire, so you can compare profiles, read previous reviews and ask for more information before you make your decision.
          </p>
          <p className="text-gray-600 font-semibold mb-8">Best of all - it's completely free!</p>
          
          <div className="text-center mb-12">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-find-professional"
            >
              Find {currentCategory?.name.toLowerCase()} today
            </Button>
          </div>
          
          {/* How it works - Specific to service */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center" data-testid="service-step-1">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Find a local {currentCategory?.name.toLowerCase()}</h3>
              <p className="text-gray-600 text-sm">Are you looking to outsource your {currentCategory?.name.toLowerCase()}, or need some expert advice? Let us know what you need. We'll set about finding the best local professionals.</p>
            </div>
            <div className="text-center" data-testid="service-step-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">Get free quotes from {currentCategory?.name.toLowerCase()}</h3>
              <p className="text-gray-600 text-sm">From the details you've given, we'll put together a selection of bespoke quotes from trusted {currentCategory?.name.toLowerCase()} near you.</p>
            </div>
            <div className="text-center" data-testid="service-step-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">Hire your local {currentCategory?.name.toLowerCase()}</h3>
              <p className="text-gray-600 text-sm">Now all that's left to do is to choose which professional you'd like to go with. Look over quotes, browse customer feedback, or pose questions to each professional.</p>
            </div>
          </div>

          <div className="text-center mb-12">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-get-quotes-service"
            >
              Get quotes from {currentCategory?.name} near you
            </Button>
          </div>
        </div>

        {/* Popular Cities */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="text-popular-cities">Popular Cities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {cities?.slice(0, 24).map((city) => (
              <Card 
                key={city.id} 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setLocation(`/${country}/${category}/${city.slug}`)}
                data-testid={`card-city-${city.slug}`}
              >
                <CardContent className="p-4">
                  <div className="w-full h-24 bg-gray-200 rounded mb-2"></div>
                  <h3 className="font-semibold text-center text-sm">{city.name}</h3>
                  <p className="text-center text-xs text-blue-600 hover:underline">
                    Search {city.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // City page content (like /en/gb/accountants/west-midlands/)
  const renderCityPage = () => (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {renderBreadcrumbs()}
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" data-testid="hero-city-title">
            Find a {currentCategory?.name} in {currentCity?.name}
          </h1>
          
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-white border rounded-lg p-2 flex">
              <Input
                type="text"
                placeholder="Where do you need it?"
                className="border-none flex-1"
                data-testid="input-city-location"
              />
              <Button 
                className="bg-orange-500 hover:bg-orange-600"
                data-testid="button-city-go"
              >
                Go
              </Button>
            </div>
          </div>
        </div>

        {renderPressLogos()}

        {/* Service Description */}
        <div className="max-w-4xl mx-auto mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4" data-testid="text-looking-for-city">
            Looking for {currentCategory?.name.toLowerCase()} in {currentCity?.name}?
          </h2>
          <p className="text-gray-600 mb-6">
            You'll find the best {currentCategory?.name} near you on our platform. Start your search and get free quotes today!
          </p>
          <p className="text-gray-600 mb-8">
            First time looking for {currentCategory?.name.toLowerCase()} and not sure where to start? Let us do the legwork for you. Tell us about your project and we'll send you a list of the top {currentCategory?.name} in {currentCity?.name} to review.
          </p>
          <p className="text-gray-600 font-semibold mb-8">Best of all - it's completely free!</p>
          
          <div className="text-center mb-8">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-find-city-professional"
            >
              Find {currentCategory?.name.toLowerCase()} today!
            </Button>
          </div>
          
          {/* City-specific How it works */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center" data-testid="city-step-1">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Tell us what you need</h3>
              <p className="text-gray-600 text-sm">We'll help you find {currentCategory?.name} in {currentCity?.name}. Help us refine your search by telling us your requirements and we'll contact service providers in your area to help you.</p>
            </div>
            <div className="text-center" data-testid="city-step-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">Receive Free Quotes</h3>
              <p className="text-gray-600 text-sm">You'll receive free quotes from professionals in {currentCity?.name} and get quick notifications via our website or app. We make sure we do the leg work for you!</p>
            </div>
            <div className="text-center" data-testid="city-step-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">Choose your {currentCategory?.name}</h3>
              <p className="text-gray-600 text-sm">Pick from some of the best providers in your area. With easy access to reviews and direct contact with {currentCategory?.name}, you can be confident with your choice.</p>
            </div>
          </div>

          <div className="text-center mb-8">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-get-quotes-city"
            >
              Get quotes from {currentCategory?.name} near you
            </Button>
          </div>
        </div>

        {/* Average Price */}
        <div className="bg-blue-50 p-6 rounded-lg mb-8" data-testid="section-pricing">
          <h3 className="text-lg font-semibold text-center">
            The average price of {currentCategory?.name} in {currentCity?.name} is £200
          </h3>
          <p className="text-center text-gray-600">Compared to a national average of £200</p>
        </div>

        {/* Popular Professionals */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="text-popular-professionals">Popular {currentCategory?.name}</h2>
          <div className="grid gap-6">
            {Array.from({ length: 8 }, (_, index) => (
              <Card key={index} className="p-6" data-testid={`card-professional-${index}`}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-blue-600">{String.fromCharCode(65 + index)}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">Professional Company {index + 1}</h3>
                    <p className="text-gray-500 text-sm mb-2">{currentCity?.name}</p>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm mb-3">
                      Professional {currentCategory?.name.toLowerCase()} services with years of experience in {currentCity?.name}.
                    </p>
                    <Button variant="outline" size="sm" data-testid={`button-view-profile-${index}`}>
                      View Profile
                    </Button>
                  </div>
                </div>
                
                {/* Customer Review */}
                <div className="mt-4 pt-4 border-t" data-testid={`review-${index}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold">{String.fromCharCode(65 + (index % 10))}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Customer {index + 1}</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">
                    "Excellent service, very professional and delivered on time. Highly recommend!"
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Locality page content (like /en/gb/accountants/west-midlands/birmingham/)
  const renderLocalityPage = () => (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {renderBreadcrumbs()}
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6" data-testid="hero-locality-title">
            Find a {currentCategory?.name} in {currentLocality?.name}
          </h1>
          
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-white border rounded-lg p-2 flex">
              <Input
                type="text"
                placeholder="Where do you need it?"
                className="border-none flex-1"
                data-testid="input-locality-location"
              />
              <Button 
                className="bg-orange-500 hover:bg-orange-600"
                data-testid="button-locality-go"
              >
                Go
              </Button>
            </div>
          </div>
        </div>

        {renderPressLogos()}

        {/* Service Description */}
        <div className="max-w-4xl mx-auto mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4" data-testid="text-need-locality">
            Need to find {currentCategory?.name.toLowerCase()} in {currentLocality?.name}?
          </h2>
          <p className="text-gray-600 mb-6">
            We'll connect you with the best {currentCategory?.name} in {currentLocality?.name} in minutes. Start your search and get free quotes today!
          </p>
          <p className="text-gray-600 mb-8">
            Whether you're looking for quotes or you're ready to hire, or if you'd like to speak with some {currentLocality?.name}-based {currentCategory?.name}, we can help.
          </p>
          <p className="text-gray-600 font-semibold mb-8">Best of all - it's completely free!</p>
          
          <div className="text-center mb-8">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-find-locality-professional"
            >
              Find {currentCategory?.name.toLowerCase()} in {currentLocality?.name} today!
            </Button>
          </div>
          
          {/* Locality-specific How it works */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center" data-testid="locality-step-1">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Tell us what you need</h3>
              <p className="text-gray-600 text-sm">We'll help you find {currentCategory?.name} in {currentLocality?.name}. Help us refine your search by telling us your requirements and we'll contact service providers in your area to help you.</p>
            </div>
            <div className="text-center" data-testid="locality-step-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">Receive Free Quotes</h3>
              <p className="text-gray-600 text-sm">You'll receive free quotes from professionals in {currentLocality?.name} and get quick notifications via our website or app. We make sure we do the leg work for you!</p>
            </div>
            <div className="text-center" data-testid="locality-step-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">Choose your {currentCategory?.name}</h3>
              <p className="text-gray-600 text-sm">Pick from some of the best providers in your area. With easy access to reviews and direct contact with {currentCategory?.name}, you can be confident with your choice.</p>
            </div>
          </div>

          <div className="text-center mb-8">
            <Button 
              size="lg" 
              className="bg-orange-500 hover:bg-orange-600 px-8"
              data-testid="button-get-quotes-locality"
            >
              Get quotes from {currentCategory?.name} near you
            </Button>
          </div>
        </div>

        {/* Local Professionals */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="text-popular-locality-professionals">Popular {currentCategory?.name}</h2>
          <div className="grid gap-6">
            {Array.from({ length: 10 }, (_, index) => (
              <Card key={index} className="p-6" data-testid={`card-locality-professional-${index}`}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-blue-600">{String.fromCharCode(65 + index)}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{currentLocality?.name} {currentCategory?.name} Services {index + 1}</h3>
                    <p className="text-gray-500 text-sm mb-2">{currentLocality?.name}</p>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm mb-3">
                      Specialist in {currentCategory?.name.toLowerCase()} services for local {currentLocality?.name} residents and businesses.
                    </p>
                    <Button variant="outline" size="sm" data-testid={`button-view-locality-profile-${index}`}>
                      View Profile
                    </Button>
                  </div>
                </div>
                
                {/* Customer Review */}
                <div className="mt-4 pt-4 border-t" data-testid={`locality-review-${index}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold">{String.fromCharCode(65 + (index % 10))}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{currentLocality?.name} Customer</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">
                    "I highly recommend {currentCategory?.name.toLowerCase()} services in {currentLocality?.name} - very reasonably priced and professional service."
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Main render logic
  switch (pageType) {
    case 'country':
      return renderCountryPage();
    case 'subcategory':
      // Check if it's a main category like "business" or specific service like "accountants"
      const isMainCategory = ['business', 'home', 'health', 'events', 'lessons', 'more'].includes(category || '');
      return isMainCategory ? renderMainCategoryPage() : renderSubcategoryPage();
    case 'city':
      return renderCityPage();
    case 'locality':
      return renderLocalityPage();
    default:
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome</h1>
            <p className="text-xl text-gray-600">Please select a country to get started</p>
          </div>
        </div>
      );
  }
}