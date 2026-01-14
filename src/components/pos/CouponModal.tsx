import { useState } from "react";
import { Tag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Coupon, coupons } from "@/data/posData";
import { formatCurrency } from "@/lib/formatters";

interface CouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (coupon: Coupon) => void;
  currentCoupon: Coupon | null;
  subtotal: number;
}

export function CouponModal({
  isOpen,
  onClose,
  onApply,
  currentCoupon,
  subtotal,
}: CouponModalProps) {
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(currentCoupon);

  const handleApply = () => {
    if (selectedCoupon) {
      onApply(selectedCoupon);
      onClose();
    }
  };

  const getDiscountDisplay = (coupon: Coupon) => {
    if (coupon.discountType === 'percentage') {
      return `${coupon.discountValue}% off${coupon.maxDiscount ? ` (max ${formatCurrency(coupon.maxDiscount)})` : ''}`;
    }
    return formatCurrency(coupon.discountValue);
  };

  const isCouponValid = (coupon: Coupon) => {
    if (!coupon.isActive) return false;
    if (coupon.minOrderValue && subtotal < coupon.minOrderValue) return false;
    return true;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold flex items-center gap-2">
            <Tag className="h-5 w-5 text-primary" />
            Available Coupons
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto space-y-3 py-2">
          {coupons.filter(c => c.isActive).map((coupon) => {
            const isValid = isCouponValid(coupon);
            const isSelected = selectedCoupon?.id === coupon.id;
            
            return (
              <button
                key={coupon.id}
                type="button"
                onClick={() => isValid && setSelectedCoupon(coupon)}
                disabled={!isValid}
                className={cn(
                  "w-full text-left p-4 rounded-lg border-2 transition-all",
                  isSelected 
                    ? "border-primary bg-primary/5" 
                    : isValid 
                      ? "border-border hover:border-primary/50 bg-background" 
                      : "border-border bg-muted/50 opacity-60 cursor-not-allowed"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {coupon.code}
                      </span>
                      {isSelected && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-foreground mt-1">{coupon.description}</p>
                    {coupon.minOrderValue && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Min. order: {formatCurrency(coupon.minOrderValue)}
                        {!isValid && subtotal < coupon.minOrderValue && (
                          <span className="text-error ml-1">
                            (Need {formatCurrency(coupon.minOrderValue - subtotal)} more)
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-semibold text-success">
                      {getDiscountDisplay(coupon)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button 
            onClick={handleApply} 
            disabled={!selectedCoupon}
            className="flex-1"
          >
            Apply Coupon
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
