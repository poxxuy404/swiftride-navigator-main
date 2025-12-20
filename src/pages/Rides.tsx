import { useState } from "react";
import Header from "@/components/Header";
import { Car, MapPin, Calendar, Clock, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockRides = [
  {
    id: "1",
    date: "Today",
    time: "2:30 PM",
    pickup: "123 Main Street",
    destination: "Downtown Mall",
    price: "$14.50",
    status: "completed",
    rating: 5,
    driver: "Alex M.",
    carType: "Standard",
  },
  {
    id: "2",
    date: "Yesterday",
    time: "9:15 AM",
    pickup: "Airport Terminal 1",
    destination: "456 Business Ave",
    price: "$32.00",
    status: "completed",
    rating: 4,
    driver: "Sarah K.",
    carType: "Premium",
  },
  {
    id: "3",
    date: "Dec 1, 2024",
    time: "6:45 PM",
    pickup: "Central Station",
    destination: "Home",
    price: "$18.75",
    status: "completed",
    rating: 5,
    driver: "Mike R.",
    carType: "Economy",
  },
  {
    id: "4",
    date: "Nov 28, 2024",
    time: "11:00 AM",
    pickup: "Office Building",
    destination: "Restaurant District",
    price: "$11.25",
    status: "cancelled",
    rating: null,
    driver: null,
    carType: "Economy",
  },
];

const Rides = () => {
  const [filter, setFilter] = useState<"all" | "completed" | "cancelled">("all");

  const filteredRides = mockRides.filter((ride) => {
    if (filter === "all") return true;
    return ride.status === filter;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 md:pt-24">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              My Rides
            </h1>
            <p className="text-muted-foreground">
              View your ride history and details
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {[
              { value: "all", label: "All Rides" },
              { value: "completed", label: "Completed" },
              { value: "cancelled", label: "Cancelled" },
            ].map((item) => (
              <Button
                key={item.value}
                variant={filter === item.value ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(item.value as typeof filter)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Rides List */}
          <div className="space-y-4">
            {filteredRides.map((ride, index) => (
              <div
                key={ride.id}
                className="glass-card p-5 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer group animate-fade-in-up"
                style={{ animationDelay: `${0.1 + index * 0.05}s` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    {/* Date and Status */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {ride.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {ride.time}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          ride.status === "completed"
                            ? "bg-taxi-success/20 text-taxi-success"
                            : "bg-destructive/20 text-destructive"
                        }`}
                      >
                        {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                      </span>
                    </div>

                    {/* Route */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-taxi-success" />
                        <span className="text-foreground">{ride.pickup}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-foreground">{ride.destination}</span>
                      </div>
                    </div>

                    {/* Driver info */}
                    {ride.driver && (
                      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                          <Car className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {ride.driver}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {ride.carType}
                          </p>
                        </div>
                        {ride.rating && (
                          <div className="flex items-center gap-1 ml-auto">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < ride.rating!
                                    ? "text-primary fill-primary"
                                    : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Price and Arrow */}
                  <div className="flex flex-col items-end justify-between h-full">
                    <p className="text-xl font-bold text-foreground">{ride.price}</p>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 mt-4" />
                  </div>
                </div>
              </div>
            ))}

            {filteredRides.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Car className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No rides found</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Rides;
