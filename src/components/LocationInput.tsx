import { MapPin, Navigation, Clock, Star } from "lucide-react";
import { Input } from "./ui/input";
import { useState } from "react";

interface LocationInputProps {
  label: string;
  placeholder: string;
  icon: "pickup" | "destination";
  value: string;
  onChange: (value: string) => void;
}

const savedLocations = [
  { id: 1, name: "Home", address: "123 Main Street, City Center", icon: Star },
  { id: 2, name: "Work", address: "456 Business Ave, Downtown", icon: Star },
  { id: 3, name: "Airport", address: "International Airport Terminal 1", icon: Clock },
];

const LocationInput = ({ label, placeholder, icon, value, onChange }: LocationInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    setShowSuggestions(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Delay hiding suggestions to allow click events
    setTimeout(() => setShowSuggestions(false), 200);
  };

  const selectLocation = (address: string) => {
    onChange(address);
    setShowSuggestions(false);
  };

  return (
    <div className="relative">
      <label className="block text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <div
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all duration-300 ${
            icon === "pickup"
              ? "bg-taxi-success shadow-[0_0_10px_hsl(var(--taxi-success)/0.5)]"
              : "bg-primary shadow-gold"
          } ${isFocused ? "scale-125" : ""}`}
        />
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="pl-10 pr-12"
        />
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
          title="Use current location"
        >
          <Navigation className="w-4 h-4" />
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card border border-border/50 rounded-xl overflow-hidden z-20 animate-slide-down shadow-card">
          <div className="p-2">
            <p className="text-xs text-muted-foreground px-3 py-2 uppercase tracking-wider">
              Saved Locations
            </p>
            {savedLocations.map((location) => (
              <button
                key={location.id}
                type="button"
                onClick={() => selectLocation(location.address)}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <location.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {location.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {location.address}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationInput;
