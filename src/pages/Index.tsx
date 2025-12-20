import { useState } from "react";
import Header from "@/components/Header";
import BookingPanel from "@/components/BookingPanel";
import MapPlaceholder from "@/components/MapPlaceholder";
import { Shield, Clock, Star, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Verified drivers & real-time tracking",
  },
  {
    icon: Clock,
    title: "Always On Time",
    description: "Average pickup in under 5 minutes",
  },
  {
    icon: Star,
    title: "Top Rated",
    description: "4.9★ average driver rating",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Help whenever you need it",
  },
];

const Index = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <main className="pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8 lg:py-12">
          {/* Hero Header */}
          <div className="text-center mb-8 lg:mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Your Ride,{" "}
              <span className="text-gradient-gold">Anytime</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Fast, reliable, and affordable rides at your fingertips.
              Book in seconds and arrive in style.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* Booking Panel */}
            <div className="order-2 lg:order-1 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <BookingPanel
                pickup={pickup}
                destination={destination}
                onPickupChange={setPickup}
                onDestinationChange={setDestination}
              />
            </div>

            {/* Map */}
            <div className="order-1 lg:order-2 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="sticky top-24">
                <MapPlaceholder pickup={pickup} destination={destination} />
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16 lg:mt-24 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="glass-card p-5 rounded-2xl border border-border/50 group hover:border-primary/30 transition-all duration-300"
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:shadow-gold transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16 lg:mt-24 text-center animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <div className="glass-card p-8 md:p-12 rounded-3xl border border-border/50 inline-block">
              <div className="grid grid-cols-3 gap-8 md:gap-16">
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-gradient-gold">
                    50K+
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Happy Riders
                  </p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-gradient-gold">
                    1M+
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Rides Completed
                  </p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-bold text-gradient-gold">
                    100+
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Cities Covered
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 SwiftRide. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
