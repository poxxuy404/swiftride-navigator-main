import { useState } from "react";
import { ArrowRight, CreditCard, Wallet } from "lucide-react";
import LocationInput from "./LocationInput";
import RideTypeSelector from "./RideTypeSelector";
import { Button } from "./ui/button";

interface BookingPanelProps {
  pickup: string;
  destination: string;
  onPickupChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
}

const BookingPanel = ({
  pickup,
  destination,
  onPickupChange,
  onDestinationChange,
}: BookingPanelProps) => {
  const [selectedRide, setSelectedRide] = useState("economy");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wallet">("card");

  const canBook = pickup.trim() !== "" && destination.trim() !== "";

  return (
    <div className="glass-card p-6 rounded-2xl border border-border/50 shadow-card space-y-6">
      {/* Location Inputs */}
      <div className="space-y-4">
        <div className="relative">
          <LocationInput
            label="Pickup Location"
            placeholder="Enter pickup address"
            icon="pickup"
            value={pickup}
            onChange={onPickupChange}
          />
          {/* Connector line */}
          <div className="absolute left-[22px] top-[72px] w-0.5 h-8 bg-gradient-to-b from-taxi-success to-primary opacity-30" />
        </div>
        <LocationInput
          label="Destination"
          placeholder="Where are you going?"
          icon="destination"
          value={destination}
          onChange={onDestinationChange}
        />
      </div>

      {/* Ride Type Selection */}
      <RideTypeSelector selected={selectedRide} onSelect={setSelectedRide} />

      {/* Payment Method */}
      <div className="space-y-3">
        <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Payment Method
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPaymentMethod("card")}
            className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${paymentMethod === "card"
              ? "border-primary bg-primary/10"
              : "border-border hover:border-primary/50"
              }`}
          >
            <CreditCard
              className={`w-5 h-5 ${paymentMethod === "card" ? "text-primary" : "text-muted-foreground"
                }`}
            />
            <span
              className={`text-sm font-medium ${paymentMethod === "card" ? "text-foreground" : "text-muted-foreground"
                }`}
            >
              Card •••• 4242
            </span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod("wallet")}
            className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${paymentMethod === "wallet"
              ? "border-primary bg-primary/10"
              : "border-border hover:border-primary/50"
              }`}
          >
            <Wallet
              className={`w-5 h-5 ${paymentMethod === "wallet" ? "text-primary" : "text-muted-foreground"
                }`}
            />
            <span
              className={`text-sm font-medium ${paymentMethod === "wallet" ? "text-foreground" : "text-muted-foreground"
                }`}
            >
              Wallet $45.00
            </span>
          </button>
        </div>
      </div>

      {/* Book Button */}
      <Button
        variant="hero"
        size="xl"
        className="w-full group"
        disabled={!canBook}
      >
        <span>Book Ride Now</span>
        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
      </Button>

      {/* Estimated fare */}
      {canBook && (
        <div className="flex items-center justify-between pt-4 border-t border-border/50 animate-fade-in-up">
          <div>
            <p className="text-xs text-muted-foreground">Estimated fare</p>
            <p className="text-2xl font-bold text-foreground">
              $12.50 <span className="text-sm font-normal text-muted-foreground">- $15.00</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Arrival in</p>
            <p className="text-lg font-semibold text-primary">~3 min</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingPanel;
