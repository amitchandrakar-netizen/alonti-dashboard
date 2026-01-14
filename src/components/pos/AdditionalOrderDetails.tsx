import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { alontiLocations, salesAreas, PaymentMethod } from "@/data/posData";
import { PaymentMethodSelector } from "./PaymentMethodSelector";

interface AdditionalOrderDetailsProps {
  receiverName: string;
  contactNumber: string;
  poCostCenter: string;
  closestAlonti: string;
  salesArea: string;
  deliveryInstructions: string;
  headCount: number;
  noPaperProducts: boolean;
  contactlessDelivery: boolean;
  optIntoRewards: boolean;
  gratuity: number;
  creditAdjustment: number;
  paymentMethod: PaymentMethod;
  selectedCardId: string | null;
  customerId: string | null;
  onReceiverNameChange: (value: string) => void;
  onContactNumberChange: (value: string) => void;
  onPoCostCenterChange: (value: string) => void;
  onClosestAlontiChange: (value: string) => void;
  onSalesAreaChange: (value: string) => void;
  onDeliveryInstructionsChange: (value: string) => void;
  onHeadCountChange: (value: number) => void;
  onNoPaperProductsChange: (value: boolean) => void;
  onContactlessDeliveryChange: (value: boolean) => void;
  onOptIntoRewardsChange: (value: boolean) => void;
  onGratuityChange: (value: number) => void;
  onCreditAdjustmentChange: (value: number) => void;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onCardSelect: (cardId: string | null) => void;
}

export function AdditionalOrderDetails({
  receiverName,
  contactNumber,
  poCostCenter,
  closestAlonti,
  salesArea,
  deliveryInstructions,
  headCount,
  noPaperProducts,
  contactlessDelivery,
  optIntoRewards,
  gratuity,
  creditAdjustment,
  paymentMethod,
  selectedCardId,
  customerId,
  onReceiverNameChange,
  onContactNumberChange,
  onPoCostCenterChange,
  onClosestAlontiChange,
  onSalesAreaChange,
  onDeliveryInstructionsChange,
  onHeadCountChange,
  onNoPaperProductsChange,
  onContactlessDeliveryChange,
  onOptIntoRewardsChange,
  onGratuityChange,
  onCreditAdjustmentChange,
  onPaymentMethodChange,
  onCardSelect,
}: AdditionalOrderDetailsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="border-b border-border">
      <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 hover:bg-muted/50 transition-colors">
        <span className="text-sm font-medium text-foreground">Additional Order Details</span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="px-4 pb-4 space-y-4">
          {/* Receiver Info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Order Receiver Name</Label>
              <Input
                value={receiverName}
                onChange={(e) => onReceiverNameChange(e.target.value)}
                placeholder="Receiver name"
                className="h-9 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Contact Number</Label>
              <Input
                value={contactNumber}
                onChange={(e) => onContactNumberChange(e.target.value)}
                placeholder="Phone number"
                className="h-9 text-sm"
                type="tel"
              />
            </div>
          </div>

          {/* PO/Cost Center */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">P.O./Cost Center</Label>
            <Input
              value={poCostCenter}
              onChange={(e) => onPoCostCenterChange(e.target.value)}
              placeholder="Enter P.O. or Cost Center"
              className="h-9 text-sm"
            />
          </div>

          {/* Alonti & Sales Area */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Closest Alonti</Label>
              <Select value={closestAlonti} onValueChange={onClosestAlontiChange}>
                <SelectTrigger className="h-9 text-sm bg-background">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {alontiLocations.map((loc) => (
                    <SelectItem key={loc.id} value={loc.id}>
                      <div className="flex flex-col">
                        <span className="text-sm">{loc.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Sales Area</Label>
              <Select value={salesArea} onValueChange={onSalesAreaChange}>
                <SelectTrigger className="h-9 text-sm bg-background">
                  <SelectValue placeholder="Select area" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {salesAreas.map((area) => (
                    <SelectItem key={area.id} value={area.id}>
                      {area.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Delivery Instructions */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Delivery Instructions</Label>
            <Textarea
              value={deliveryInstructions}
              onChange={(e) => onDeliveryInstructionsChange(e.target.value)}
              placeholder="Special instructions for delivery..."
              className="text-sm min-h-[80px] resize-none"
              rows={3}
            />
          </div>

          {/* Head Count */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs font-medium text-muted-foreground">Head Count</Label>
            <Input
              type="number"
              value={headCount || ""}
              onChange={(e) => onHeadCountChange(parseInt(e.target.value) || 0)}
              placeholder="Number of people"
              className="h-9 text-sm w-32"
              min={0}
            />
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id="no-paper"
                checked={noPaperProducts}
                onCheckedChange={(checked) => onNoPaperProductsChange(checked === true)}
              />
              <Label htmlFor="no-paper" className="text-sm text-foreground cursor-pointer">
                No paper products or plasticware
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="contactless"
                checked={contactlessDelivery}
                onCheckedChange={(checked) => onContactlessDeliveryChange(checked === true)}
              />
              <Label htmlFor="contactless" className="text-sm text-foreground cursor-pointer">
                Contactless delivery
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="rewards"
                checked={optIntoRewards}
                onCheckedChange={(checked) => onOptIntoRewardsChange(checked === true)}
              />
              <Label htmlFor="rewards" className="text-sm text-foreground cursor-pointer">
                Opt into Alonti Rewards?
              </Label>
            </div>
          </div>

          {/* Adjustments */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Gratuity</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={gratuity || ""}
                  onChange={(e) => onGratuityChange(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="h-9 text-sm pl-7"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">Credit/Adjustment</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={creditAdjustment || ""}
                  onChange={(e) => onCreditAdjustmentChange(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="h-9 text-sm pl-7"
                  step={0.01}
                />
              </div>
            </div>
          </div>

          {/* Payment Method - Inside Additional Order Details */}
          <div className="pt-3 border-t border-border">
            <PaymentMethodSelector
              paymentMethod={paymentMethod}
              selectedCardId={selectedCardId}
              customerId={customerId}
              onPaymentMethodChange={onPaymentMethodChange}
              onCardSelect={onCardSelect}
            />
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
