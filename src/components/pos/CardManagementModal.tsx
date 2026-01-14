import { useState } from "react";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { SavedCard, CardBrand } from "@/data/posData";
import { cn } from "@/lib/utils";

interface CardManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCardAdded: (card: SavedCard) => void;
  customerId: string | null;
}

// Detect card brand from number
function detectCardBrand(cardNumber: string): CardBrand {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';
  if (/^6(?:011|5)/.test(cleaned)) return 'discover';
  return 'visa';
}

// Format card number with spaces
function formatCardNumber(value: string): string {
  const cleaned = value.replace(/\D/g, '');
  const groups = cleaned.match(/.{1,4}/g);
  return groups ? groups.join(' ') : cleaned;
}

// Validate card number (basic Luhn check)
function isValidCardNumber(number: string): boolean {
  const cleaned = number.replace(/\s/g, '');
  if (!/^\d{13,19}$/.test(cleaned)) return false;
  
  let sum = 0;
  let isEven = false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

// Validate expiry date
function isValidExpiry(month: string, year: string): boolean {
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);
  if (isNaN(m) || isNaN(y) || m < 1 || m > 12) return false;
  
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  
  if (y < currentYear || (y === currentYear && m < currentMonth)) return false;
  return true;
}

export function CardManagementModal({
  isOpen,
  onClose,
  onCardAdded,
  customerId,
}: CardManagementModalProps) {
  const { toast } = useToast();
  
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [billingZip, setBillingZip] = useState("");
  const [saveForFuture, setSaveForFuture] = useState(true);
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const resetForm = () => {
    setCardNumber("");
    setExpiryMonth("");
    setExpiryYear("");
    setCvv("");
    setCardholderName("");
    setBillingZip("");
    setSaveForFuture(true);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!cardNumber || !isValidCardNumber(cardNumber)) {
      newErrors.cardNumber = "Invalid card number";
    }
    
    if (!expiryMonth || !expiryYear || !isValidExpiry(expiryMonth, expiryYear)) {
      newErrors.expiry = "Invalid expiry date";
    }
    
    if (!cvv || !/^\d{3,4}$/.test(cvv)) {
      newErrors.cvv = "Invalid CVV";
    }
    
    if (!cardholderName.trim()) {
      newErrors.cardholderName = "Name is required";
    }
    
    if (!billingZip || !/^\d{5}(-\d{4})?$/.test(billingZip)) {
      newErrors.billingZip = "Invalid zip code";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    
    const cleaned = cardNumber.replace(/\s/g, '');
    const newCard: SavedCard = {
      id: `card-${Date.now()}`,
      brand: detectCardBrand(cleaned),
      last4: cleaned.slice(-4),
      expiryMonth,
      expiryYear,
      cardholderName: cardholderName.trim(),
      isDefault: false,
    };
    
    toast({
      title: "Card added successfully",
      description: `${newCard.brand.charAt(0).toUpperCase() + newCard.brand.slice(1)} •••• ${newCard.last4}`,
    });
    
    onCardAdded(newCard);
    resetForm();
  };

  const handleCardNumberChange = (value: string) => {
    const formatted = formatCardNumber(value);
    if (formatted.replace(/\s/g, '').length <= 19) {
      setCardNumber(formatted);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Add Payment Card
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Card Number */}
          <div className="space-y-1.5">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => handleCardNumberChange(e.target.value)}
              className={cn(errors.cardNumber && "border-destructive")}
            />
            {errors.cardNumber && (
              <p className="text-xs text-destructive">{errors.cardNumber}</p>
            )}
          </div>

          {/* Expiry and CVV Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="expiryMonth">Month</Label>
              <Input
                id="expiryMonth"
                placeholder="MM"
                maxLength={2}
                value={expiryMonth}
                onChange={(e) => setExpiryMonth(e.target.value.replace(/\D/g, ''))}
                className={cn(errors.expiry && "border-destructive")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="expiryYear">Year</Label>
              <Input
                id="expiryYear"
                placeholder="YY"
                maxLength={2}
                value={expiryYear}
                onChange={(e) => setExpiryYear(e.target.value.replace(/\D/g, ''))}
                className={cn(errors.expiry && "border-destructive")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                placeholder="123"
                maxLength={4}
                type="password"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                className={cn(errors.cvv && "border-destructive")}
              />
              {errors.cvv && (
                <p className="text-xs text-destructive">{errors.cvv}</p>
              )}
            </div>
          </div>
          {errors.expiry && (
            <p className="text-xs text-destructive -mt-2">{errors.expiry}</p>
          )}

          {/* Cardholder Name */}
          <div className="space-y-1.5">
            <Label htmlFor="cardholderName">Cardholder Name</Label>
            <Input
              id="cardholderName"
              placeholder="John Doe"
              value={cardholderName}
              onChange={(e) => setCardholderName(e.target.value)}
              className={cn(errors.cardholderName && "border-destructive")}
            />
            {errors.cardholderName && (
              <p className="text-xs text-destructive">{errors.cardholderName}</p>
            )}
          </div>

          {/* Billing Zip Code */}
          <div className="space-y-1.5">
            <Label htmlFor="billingZip">Billing Zip Code</Label>
            <Input
              id="billingZip"
              placeholder="12345"
              maxLength={10}
              value={billingZip}
              onChange={(e) => setBillingZip(e.target.value)}
              className={cn(errors.billingZip && "border-destructive")}
            />
            {errors.billingZip && (
              <p className="text-xs text-destructive">{errors.billingZip}</p>
            )}
          </div>

          {/* Save for Future */}
          <div className="flex items-center gap-2">
            <Checkbox
              id="saveForFuture"
              checked={saveForFuture}
              onCheckedChange={(checked) => setSaveForFuture(checked === true)}
            />
            <Label htmlFor="saveForFuture" className="text-sm font-normal cursor-pointer">
              Save this card for future orders
            </Label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Add Card
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
