import { useState, useMemo } from "react";
import { format } from "date-fns";
import { Minus, Plus, Trash2, ShoppingCart, Calendar, Clock, Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CartItem, deliveryTimeSlots, taxRates, deliveryFee, Coupon, PaymentMethod } from "@/data/posData";
import { formatCurrency } from "@/lib/formatters";
import { AdditionalOrderDetails } from "./AdditionalOrderDetails";
import { CouponModal } from "./CouponModal";

interface OrderCartProps {
  items: CartItem[];
  orderType: 'Delivery' | 'Pickup';
  deliveryDate: Date | null;
  deliveryTimeSlot: string | null;
  customerId: string | null;
  onOrderTypeChange: (type: 'Delivery' | 'Pickup') => void;
  onDeliveryDateChange: (date: Date | null) => void;
  onDeliveryTimeSlotChange: (slot: string | null) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onSaveOrder: () => void;
  isEditMode?: boolean;
  editOrderId?: string;
  editOrderData?: any;
  onCancelEdit?: () => void;
  aiHighlightedFields?: Set<string>;
  additionalDetails?: {
    deliveryInstructions?: string;
    headCount?: number;
    receiverName?: string;
    contactNumber?: string;
  };
  onAdditionalDetailsChange?: (details: {
    deliveryInstructions?: string;
    headCount?: number;
    receiverName?: string;
    contactNumber?: string;
  }) => void;
}

export function OrderCart({
  items,
  orderType,
  deliveryDate,
  deliveryTimeSlot,
  customerId,
  onOrderTypeChange,
  onDeliveryDateChange,
  onDeliveryTimeSlotChange,
  onUpdateQuantity,
  onRemoveItem,
  onSaveOrder,
  isEditMode = false,
  editOrderId,
  onCancelEdit,
  aiHighlightedFields = new Set(),
  additionalDetails,
  onAdditionalDetailsChange,
}: OrderCartProps) {
  // Additional order details state
  const [receiverName, setReceiverName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [poCostCenter, setPoCostCenter] = useState("");
  const [closestAlonti, setClosestAlonti] = useState("");
  const [salesArea, setSalesArea] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [headCount, setHeadCount] = useState(0);
  const [noPaperProducts, setNoPaperProducts] = useState(false);
  const [contactlessDelivery, setContactlessDelivery] = useState(false);
  const [optIntoRewards, setOptIntoRewards] = useState(false);
  const [gratuity, setGratuity] = useState(0);
  const [creditAdjustment, setCreditAdjustment] = useState(0);
  
  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  
  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  const calculations = useMemo(() => {
    const taxableTotal = items
      .filter(item => item.product.isTaxable)
      .reduce((sum, item) => sum + item.totalPrice, 0);
    const nonTaxableTotal = items
      .filter(item => !item.product.isTaxable)
      .reduce((sum, item) => sum + item.totalPrice, 0);
    const subTotal = taxableTotal + nonTaxableTotal;
    const salesTax = (taxableTotal * taxRates.salesTax) / 100;
    // Only show delivery fee when cart has items
    const deliveryCharge = (orderType === 'Delivery' && items.length > 0) ? deliveryFee : 0;
    
    // Calculate discount
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'percentage') {
        discount = (subTotal * appliedCoupon.discountValue) / 100;
        if (appliedCoupon.maxDiscount) {
          discount = Math.min(discount, appliedCoupon.maxDiscount);
        }
      } else {
        discount = appliedCoupon.discountValue;
      }
    }
    
    const total = subTotal + salesTax + deliveryCharge + gratuity - discount + creditAdjustment;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    
    return { taxableTotal, nonTaxableTotal, subTotal, salesTax, deliveryCharge, discount, total, itemCount };
  }, [items, orderType, appliedCoupon, gratuity, creditAdjustment]);

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <div className="h-full w-full flex flex-col bg-card">
      {/* Order Header - Delivery Type, Date and Time */}
      <div className="p-4 border-b border-border">
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Delivery Type</Label>
            <Select value={orderType} onValueChange={(v) => onOrderTypeChange(v as 'Delivery' | 'Pickup')}>
              <SelectTrigger className={cn(
                "h-10 bg-background transition-all duration-300",
                aiHighlightedFields.has('orderType') && "ring-2 ring-purple-400 ring-offset-1 border-purple-400"
              )}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="Delivery">Delivery</SelectItem>
                <SelectItem value="Pickup">Pickup</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Delivery Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal h-10 transition-all duration-300",
                    !deliveryDate && "text-muted-foreground",
                    aiHighlightedFields.has('deliveryDate') && "ring-2 ring-purple-400 ring-offset-1 border-purple-400"
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {deliveryDate ? format(deliveryDate, "MMM dd") : "Select"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-popover pointer-events-auto" align="start">
                <CalendarComponent
                  mode="single"
                  selected={deliveryDate || undefined}
                  onSelect={(date) => onDeliveryDateChange(date || null)}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Delivery Time</Label>
            <Select value={deliveryTimeSlot || ""} onValueChange={(v) => onDeliveryTimeSlotChange(v || null)}>
              <SelectTrigger className={cn(
                "h-10 bg-background transition-all duration-300",
                aiHighlightedFields.has('deliveryTimeSlot') && "ring-2 ring-purple-400 ring-offset-1 border-purple-400"
              )}>
                <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {deliveryTimeSlots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Additional Order Details (includes Payment Method) */}
      <AdditionalOrderDetails
        receiverName={receiverName}
        contactNumber={contactNumber}
        poCostCenter={poCostCenter}
        closestAlonti={closestAlonti}
        salesArea={salesArea}
        deliveryInstructions={deliveryInstructions}
        headCount={headCount}
        noPaperProducts={noPaperProducts}
        contactlessDelivery={contactlessDelivery}
        optIntoRewards={optIntoRewards}
        gratuity={gratuity}
        creditAdjustment={creditAdjustment}
        paymentMethod={paymentMethod}
        selectedCardId={selectedCardId}
        customerId={customerId}
        onReceiverNameChange={setReceiverName}
        onContactNumberChange={setContactNumber}
        onPoCostCenterChange={setPoCostCenter}
        onClosestAlontiChange={setClosestAlonti}
        onSalesAreaChange={setSalesArea}
        onDeliveryInstructionsChange={setDeliveryInstructions}
        onHeadCountChange={setHeadCount}
        onNoPaperProductsChange={setNoPaperProducts}
        onContactlessDeliveryChange={setContactlessDelivery}
        onOptIntoRewardsChange={setOptIntoRewards}
        onGratuityChange={setGratuity}
        onCreditAdjustmentChange={setCreditAdjustment}
        onPaymentMethodChange={setPaymentMethod}
        onCardSelect={setSelectedCardId}
      />

      {/* Cart Items */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center px-4 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingCart className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No items in cart</p>
          </div>
        ) : (
          <ScrollArea className="h-full">
            <div className="p-4 space-y-3">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemoveItem}
                />
              ))}
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Financial Summary & Actions */}
      <div className="border-t border-border bg-muted/30">
        {/* Summary */}
        <div className="p-4 space-y-0">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Taxable</span>
            <span className="text-sm">{formatCurrency(calculations.taxableTotal)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Non-taxable</span>
            <span className="text-sm">{formatCurrency(calculations.nonTaxableTotal)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Delivery Fee</span>
            <span className="text-sm">{formatCurrency(calculations.deliveryCharge)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Sales Tax ({taxRates.salesTax}%)</span>
            <span className="text-sm">{formatCurrency(calculations.salesTax)}</span>
          </div>
          {gratuity > 0 && (
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Gratuity</span>
              <span className="text-sm">{formatCurrency(gratuity)}</span>
            </div>
          )}
          {appliedCoupon && (
            <div className="flex justify-between py-2 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="text-sm text-success">Discount ({appliedCoupon.code})</span>
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="text-muted-foreground hover:text-error"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              <span className="text-sm text-success">-{formatCurrency(calculations.discount)}</span>
            </div>
          )}
          {creditAdjustment !== 0 && (
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Credit/Adjustment</span>
              <span className={cn("text-sm", creditAdjustment < 0 ? "text-success" : "")}>
                {creditAdjustment < 0 ? "-" : ""}{formatCurrency(Math.abs(creditAdjustment))}
              </span>
            </div>
          )}
          
          {/* Apply Coupon Link */}
          {!appliedCoupon && (
            <button
              type="button"
              onClick={() => setIsCouponModalOpen(true)}
              className="flex items-center gap-1.5 py-2 text-sm font-medium text-primary hover:underline"
            >
              <Tag className="h-4 w-4" />
              Apply Coupon
            </button>
          )}
          
          <div className="flex justify-between pt-3 border-t border-border">
            <span className="text-base font-bold">Total</span>
            <span className="text-lg font-bold text-primary">{formatCurrency(calculations.total)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 pt-0 space-y-2">
          {isEditMode && onCancelEdit && (
            <Button 
              onClick={onCancelEdit} 
              variant="outline"
              className="w-full h-11"
            >
              Cancel
            </Button>
          )}
          <Button 
            onClick={onSaveOrder} 
            className="w-full h-11"
            disabled={items.length === 0}
          >
            {isEditMode ? `Update Order` : 'Save Order'}
          </Button>
        </div>
      </div>

      {/* Coupon Modal */}
      <CouponModal
        isOpen={isCouponModalOpen}
        onClose={() => setIsCouponModalOpen(false)}
        onApply={setAppliedCoupon}
        currentCoupon={appliedCoupon}
        subtotal={calculations.subTotal}
      />
    </div>
  );
}

function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemove: (itemId: string) => void;
}) {
  const modifierText = item.selectedModifiers.map(m => m.name).join(", ");
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="flex gap-3 p-3 rounded-lg border border-border bg-background"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-foreground line-clamp-1">
              {item.product.name}
            </h4>
            {modifierText && (
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                {modifierText}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-6 w-6 shrink-0 text-muted-foreground hover:text-error transition-opacity",
              isHovered ? "opacity-100" : "opacity-0"
            )}
            onClick={() => onRemove(item.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6"
              onClick={() => onUpdateQuantity(item.id, -1)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6"
              onClick={() => onUpdateQuantity(item.id, 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <span className="text-sm font-semibold text-primary">
            {formatCurrency(item.totalPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}
