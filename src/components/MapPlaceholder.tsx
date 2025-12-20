import { MapPin, Navigation2 } from "lucide-react";

interface MapPlaceholderProps {
  pickup?: string;
  destination?: string;
}

const MapPlaceholder = ({ pickup, destination }: MapPlaceholderProps) => {
  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-dark">
      {/* Grid overlay for map effect */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,204,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,204,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Animated route visualization */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-64 h-64">
          {/* Pickup point */}
          <div className="absolute top-4 left-8 animate-float">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-taxi-success/20 flex items-center justify-center border-2 border-taxi-success shadow-[0_0_30px_hsl(var(--taxi-success)/0.3)]">
                <MapPin className="w-6 h-6 text-taxi-success" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-taxi-success/30 rounded-full blur-sm" />
            </div>
            {pickup && (
              <div className="mt-2 glass-card px-3 py-1.5 rounded-lg max-w-32">
                <p className="text-xs text-foreground truncate">{pickup}</p>
              </div>
            )}
          </div>

          {/* Animated route line */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 256 256"
          >
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--taxi-success))" />
                <stop offset="50%" stopColor="hsl(var(--taxi-gold))" />
                <stop offset="100%" stopColor="hsl(var(--taxi-gold))" />
              </linearGradient>
            </defs>
            <path
              d="M 56 56 Q 128 100 200 200"
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 8"
              className="animate-pulse"
            />
          </svg>

          {/* Car icon on route */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce-soft">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold rotate-45">
              <Navigation2 className="w-5 h-5 text-primary-foreground -rotate-45" />
            </div>
          </div>

          {/* Destination point */}
          <div className="absolute bottom-4 right-8 animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border-2 border-primary shadow-gold">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary/30 rounded-full blur-sm" />
            </div>
            {destination && (
              <div className="mt-2 glass-card px-3 py-1.5 rounded-lg max-w-32">
                <p className="text-xs text-foreground truncate">{destination}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Map attribution */}
      <div className="absolute bottom-4 left-4 glass-card px-3 py-1.5 rounded-lg">
        <p className="text-xs text-muted-foreground">
          Yandex Maps API Ready
        </p>
      </div>

      {/* Distance info */}
      {pickup && destination && (
        <div className="absolute top-4 right-4 glass-card px-4 py-3 rounded-xl animate-slide-down">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            Estimated
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl font-bold text-foreground">12.5</span>
            <span className="text-sm text-muted-foreground">km</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-xl font-bold text-primary">18</span>
            <span className="text-sm text-muted-foreground">min</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapPlaceholder;
