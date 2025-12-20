import { Car, Crown, Zap, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface RideType {
  id: string;
  name: string;
  description: string;
  price: string;
  eta: string;
  icon: React.ElementType;
  multiplier: number;
}

const rideTypes: RideType[] = [
  {
    id: "economy",
    name: "Economy",
    description: "Affordable everyday rides",
    price: "$8-12",
    eta: "3 min",
    icon: Car,
    multiplier: 1,
  },
  {
    id: "standard",
    name: "Standard",
    description: "Comfortable sedans",
    price: "$12-18",
    eta: "5 min",
    icon: Zap,
    multiplier: 1.5,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Luxury experience",
    price: "$25-35",
    eta: "7 min",
    icon: Crown,
    multiplier: 2.5,
  },
  {
    id: "xl",
    name: "XL",
    description: "For groups up to 6",
    price: "$18-25",
    eta: "8 min",
    icon: Users,
    multiplier: 2,
  },
];

interface RideTypeSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

const RideTypeSelector = ({ selected, onSelect }: RideTypeSelectorProps) => {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Choose Your Ride
      </label>
      <div className="grid grid-cols-2 gap-3">
        {rideTypes.map((type) => {
          const isSelected = selected === type.id;
          const Icon = type.icon;

          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onSelect(type.id)}
              className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-300 text-left group",
                isSelected
                  ? "border-primary bg-primary/10 shadow-gold"
                  : "border-border hover:border-primary/50 hover:bg-secondary/50"
              )}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
              )}

              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
                    isSelected
                      ? "bg-gradient-gold text-primary-foreground shadow-gold"
                      : "bg-secondary text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={cn(
                        "font-semibold transition-colors duration-200",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      {type.name}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {type.eta}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {type.description}
                  </p>
                  <p
                    className={cn(
                      "text-sm font-bold mt-2 transition-colors duration-200",
                      isSelected ? "text-primary" : "text-foreground"
                    )}
                  >
                    {type.price}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RideTypeSelector;
