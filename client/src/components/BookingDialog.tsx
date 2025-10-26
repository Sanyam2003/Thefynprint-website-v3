import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookingDialog({ open, onOpenChange }: BookingDialogProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Booking logic will be implemented later
    console.log("Booking:", { fullName, email, mobileNumber });
    // Show success message and close dialog
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Ready to Get Started?</DialogTitle>
          <DialogDescription>
            Book your free consultation today
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="full-name">Full Name</Label>
            <Input
              id="full-name"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              data-testid="input-booking-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="input-booking-email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 px-3 py-2 border rounded-md bg-accent/50">
                <span>🇮🇳</span>
                <span className="text-sm font-medium">+91</span>
              </div>
              <Input
                id="mobile"
                type="tel"
                placeholder="Enter mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
                pattern="[0-9]{10}"
                data-testid="input-booking-mobile"
              />
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" data-testid="button-book-call">
            Book a Call Now
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By booking a call, you agree to our terms of service and privacy policy
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
