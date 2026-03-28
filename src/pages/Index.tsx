import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ServiceCard } from "@/components/ui/service-card";
import { MainLayout } from "@/components/layout/MainLayout";
import { useAuth } from "@/contexts/AuthContext";
import { CATEGORIES, SERVICES } from "@/services/mockData";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ArrowRight,
  CheckCircle,
  Star,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { ServicesGrid } from "@/components/services/ServicesGrid"; // Import the ServicesGrid component

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // const featuredServices = SERVICES.filter(service => service.featured).slice(0, 3);
  // const popularServices = [...SERVICES]
  //   .sort((a, b) => b.rating - a.rating)
  //   .slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-950 text-white">
        {/* Beautiful App-Themed Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-brand-950 to-slate-950 z-0" />
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-brand-600/20 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-10">
          <div className="max-w-[45rem] flex flex-col items-start text-left pb-10 lg:pb-0">
            {/* Top Badge matching layout */}
            <div className="inline-flex items-center rounded-sm bg-white/5 backdrop-blur-md px-3 py-1.5 text-xs sm:text-sm font-medium text-white/90 border border-white/10 mb-8 shadow-sm">
              <div className="w-2 h-2 bg-brand-500 mr-2.5 rounded-sm" />
              Highest Rated Professionals
            </div>

            {/* Main Heading - Using Serif slightly tighter tracking for that elegant look */}
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tight mb-6 leading-[1.05] text-white drop-shadow-sm">
              Find Trusted Service Professionals Near You
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl mb-10 max-w-2xl text-white/80 font-light leading-relaxed">
              Book top-rated service providers for all your home and personal
              needs, all in one place.
            </p>

            {/* Glossy Search Card */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 sm:p-7 rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] mt-6 w-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              <form
                onSubmit={handleSearch}
                className="flex flex-col sm:flex-row gap-3 relative z-10"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="What service do you need?"
                    className="w-full pl-14 pr-4 h-14 bg-white/95 dark:bg-slate-900/95 text-foreground border-0 rounded-2xl shadow-inner text-base focus-visible:ring-2 focus-visible:ring-brand-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-14 px-8 rounded-2xl text-base font-bold bg-brand-600 hover:bg-brand-500 text-white shadow-lg transition-transform active:scale-95 shrink-0"
                >
                  Search
                </Button>
              </form>

              {/* Popular Categories styled as checkmarks */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6 sm:mt-7 px-2 relative z-10">
                {CATEGORIES.slice(0, 4).map((category) => (
                  <Link
                    key={category.id}
                    to={`/services?category=${encodeURIComponent(category.name)}`}
                    className="group flex items-center text-sm font-medium text-white/90 hover:text-white transition-colors"
                  >
                    <div className="w-4 h-4 rounded-full bg-brand-500 flex items-center justify-center mr-2.5 group-hover:bg-brand-400 transition-colors shadow-sm">
                      <CheckCircle className="w-2.5 h-2.5 text-white stroke-[3px]" />
                    </div>
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Image Optimization */}
          <div className="relative w-full max-w-xl mx-auto lg:max-w-none animate-in fade-in zoom-in-95 duration-1000">
            <picture>
              <source srcSet="/images/hero_image.webp" type="image/webp" />
              <img 
                src="/images/hero_image.png" 
                alt="Service Professionals Illustration" 
                className="w-full h-auto object-contain drop-shadow-2xl"
                loading="eager"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 md:py-20 bg-secondary/50">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Popular Service Categories
              </h2>
              <p className="text-muted-foreground mt-2">
                Browse our most requested service categories
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-4 md:mt-0"
              onClick={() => navigate("/services")}
            >
              View all categories <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {CATEGORIES.slice(0, 10).map((category) => (
              <Link
                key={category.id}
                to={`/services?category=${encodeURIComponent(category.name)}`}
                className="group bg-background rounded-lg p-6 border hover:border-primary hover:shadow-md transition-all text-center flex flex-col items-center"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <span className="text-primary group-hover:text-primary text-xl font-semibold">
                    {category.icon.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h3 className="font-medium">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Featured Services
              </h2>
              <p className="text-muted-foreground mt-2">
                Top-rated services in your area
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-4 md:mt-0"
              onClick={() => navigate("/services")}
            >
              View all services <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <ServicesGrid limit={3} showEmpty={false} />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">
              How ServiceHive Works
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Book your service in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-lg border flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-2">1. Find a Service</h3>
              <p className="text-muted-foreground">
                Search or browse through our wide range of professional services
                in your area.
              </p>
            </div>

            <div className="bg-background p-6 rounded-lg border flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-2">2. Book Instantly</h3>
              <p className="text-muted-foreground">
                Select your preferred date and time, and book your service
                instantly.
              </p>
            </div>

            <div className="bg-background p-6 rounded-lg border flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-2">3. Enjoy & Review</h3>
              <p className="text-muted-foreground">
                Receive quality service from verified professionals, then share
                your experience.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button size="lg" onClick={() => navigate("/services")}>
              Explore Services
            </Button>
            {!isAuthenticated && (
              <Button
                size="lg"
                variant="outline"
                className="ml-4"
                onClick={() => navigate("/register")}
              >
                Join Now
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Popular Services
              </h2>
              <p className="text-muted-foreground mt-2">
                Highest-rated services by our customers
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-4 md:mt-0"
              onClick={() => navigate("/services")}
            >
              View all services <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <ServicesGrid limit={6} showEmpty={false} />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 md:py-20 bg-brand-700 text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">
              Why Choose ServeBay
            </h2>
            <p className="text-white/80 mt-2 max-w-2xl mx-auto">
              We're committed to providing you with the best service experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-medium mb-2">
                Trusted Professionals
              </h3>
              <p className="text-white/80">
                All our service providers are verified, background-checked, and
                reviewed by customers.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-medium mb-2">Quick & Convenient</h3>
              <p className="text-white/80">
                Book services with just a few clicks, choose your time, and get
                instant confirmation.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-medium mb-2">
                Satisfaction Guaranteed
              </h3>
              <p className="text-white/80">
                We stand behind the quality of our services with customer
                satisfaction guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of satisfied customers who use ServeBay every day
              to find trusted service professionals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" onClick={() => navigate("/services")}>
                Find a Service
              </Button>
              {!isAuthenticated ? (
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/register")}
                >
                  Create an Account
                </Button>
              ) : (
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/become-provider")}
                >
                  Become a Provider
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export function FeaturedServices() {
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Featured Services
            </h2>
            <p className="text-muted-foreground mt-2">
              Discover top-rated services in your area
            </p>
          </div>
          <Link to="/services" className="mt-4 md:mt-0 underline">
            View all services
          </Link>
        </div>

        <ServicesGrid limit={6} />
      </div>
    </section>
  );
}
