import { useState, useEffect, useMemo } from "react";
import { CreditCard, Building2, Banknote, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PaymentMethod, SavedCard, CardBrand, customerCards } from "@/data/posData";
import { CardManagementModal } from "./CardManagementModal";

interface PaymentMethodSelectorProps {
  paymentMethod: PaymentMethod;
  selectedCardId: string | null;
  customerId: string | null;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onCardSelect: (cardId: string | null) => void;
}

const paymentOptions: { value: PaymentMethod; label: string; icon: React.ElementType }[] = [
  { value: 'COD', label: 'COD', icon: Banknote },
  { value: 'HA', label: 'House Account', icon: Building2 },
  { value: 'CC', label: 'Credit Card', icon: CreditCard },
];

const cardBrandIcons: Record<CardBrand, string> = {
  visa: '💳',
  mastercard: '💳',
  amex: '💳',
  discover: '💳',
};

const cardBrandLabels: Record<CardBrand, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'Amex',
  discover: 'Discover',
};

export function PaymentMethodSelector({
  paymentMethod,
  selectedCardId,
  customerId,
  onPaymentMethodChange,
  onCardSelect,
}: PaymentMethodSelectorProps) {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const savedCards = useMemo(() => {
    if (!customerId) return [];
    return customerCards[customerId] || [];
  }, [customerId]);

  // Auto-select default card when switching to Credit Card
  useEffect(() => {
    if (paymentMethod === 'CC' && savedCards.length > 0 && !selectedCardId) {
      const defaultCard = savedCards.find(c => c.isDefault) || savedCards[0];
      onCardSelect(defaultCard.id);
    }
  }, [paymentMethod, savedCards, selectedCardId, onCardSelect]);

  // Clear card selection when switching away from Credit Card
  useEffect(() => {
    if (paymentMethod !== 'CC') {
      onCardSelect(null);
    }
  }, [paymentMethod, onCardSelect]);

  const selectedCard = savedCards.find(c => c.id === selectedCardId);

  const getPaymentSummary = (): string => {
    if (paymentMethod === 'COD') return 'COD';
    if (paymentMethod === 'HA') return 'House Account';
    if (paymentMethod === 'CC' && selectedCard) {
      return `Credit Card (${cardBrandLabels[selectedCard.brand]} •••• ${selectedCard.last4})`;
    }
    return 'Credit Card';
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-foreground">Payment Method</Label>
      
      {/* Segmented Control */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-muted rounded-lg">
        {paymentOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = paymentMethod === option.value;
          
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onPaymentMethodChange(option.value)}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium transition-all",
                isSelected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Saved Cards Dropdown - Only show when Credit Card is selected */}
      {paymentMethod === 'CC' && (
        <div className="space-y-2">
          <Select 
            value={selectedCardId || ""} 
            onValueChange={(v) => onCardSelect(v || null)}
          >
            <SelectTrigger className="h-10 bg-background">
              <SelectValue placeholder="Select a card" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              {savedCards.length === 0 ? (
                <div className="px-3 py-2 text-sm text-muted-foreground">
                  No saved cards
                </div>
              ) : (
                savedCards.map((card) => (
                  <SelectItem key={card.id} value={card.id}>
                    <div className="flex items-center gap-2">
                      <span className="text-base">{cardBrandIcons[card.brand]}</span>
                      <span className="font-medium">{cardBrandLabels[card.brand]}</span>
                      <span className="text-muted-foreground">•••• {card.last4}</span>
                      <span className="text-muted-foreground text-xs">
                        {card.expiryMonth}/{card.expiryYear}
                      </span>
                    </div>
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>

          {/* Manage/Add Card Link */}
          <button
            type="button"
            onClick={() => setIsCardModalOpen(true)}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage/Add Card
          </button>
        </div>
      )}

      {/* Payment Summary (read-only display) */}
      <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-md border border-border">
        <CreditCard className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Payment:</span>
        <span className="text-sm font-medium">{getPaymentSummary()}</span>
      </div>

      {/* Card Management Modal */}
      <CardManagementModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        onCardAdded={(card) => {
          onCardSelect(card.id);
          setIsCardModalOpen(false);
        }}
        customerId={customerId}
      />
    </div>
  );
}
