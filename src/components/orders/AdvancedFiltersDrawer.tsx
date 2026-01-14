import { useState } from "react";
import { X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { customers, paymentMethods, shippingMethods, type Customer, type PaymentMethod, type ShippingMethod } from "@/data/ordersData";

interface AdvancedFiltersDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCustomer: Customer | null;
  onCustomerChange: (customer: Customer | null) => void;
  selectedPaymentMethods: PaymentMethod[];
  onPaymentMethodsChange: (methods: PaymentMethod[]) => void;
  selectedShippingMethods: ShippingMethod[];
  onShippingMethodsChange: (methods: ShippingMethod[]) => void;
  amountRange: [number, number];
  onAmountRangeChange: (range: [number, number]) => void;
  onApply: () => void;
  onReset: () => void;
}

export function AdvancedFiltersDrawer({
  open,
  onOpenChange,
  selectedCustomer,
  onCustomerChange,
  selectedPaymentMethods,
  onPaymentMethodsChange,
  selectedShippingMethods,
  onShippingMethodsChange,
  amountRange,
  onAmountRangeChange,
  onApply,
  onReset,
}: AdvancedFiltersDrawerProps) {
  const [customerOpen, setCustomerOpen] = useState(false);

  const togglePaymentMethod = (method: PaymentMethod) => {
    if (selectedPaymentMethods.includes(method)) {
      onPaymentMethodsChange(selectedPaymentMethods.filter((m) => m !== method));
    } else {
      onPaymentMethodsChange([...selectedPaymentMethods, method]);
    }
  };

  const toggleShippingMethod = (method: ShippingMethod) => {
    if (selectedShippingMethods.includes(method)) {
      onShippingMethodsChange(selectedShippingMethods.filter((m) => m !== method));
    } else {
      onShippingMethodsChange([...selectedShippingMethods, method]);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[540px] bg-card">
        <SheetHeader>
          <SheetTitle>More Filters</SheetTitle>
          <SheetDescription>
            Apply additional filters to narrow down your order search.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-8">
          {/* Customer Filter */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold">Customer</Label>
            <Popover open={customerOpen} onOpenChange={setCustomerOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={customerOpen}
                  className="w-full justify-between"
                >
                  {selectedCustomer ? selectedCustomer.name : "All Customers"}
                  {selectedCustomer && (
                    <X
                      className="ml-2 h-4 w-4 shrink-0 opacity-50 hover:opacity-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCustomerChange(null);
                      }}
                    />
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0 bg-popover">
                <Command>
                  <CommandInput placeholder="Search customer..." />
                  <CommandList>
                    <CommandEmpty>No customer found.</CommandEmpty>
                    <CommandGroup>
                      {customers.map((customer) => (
                        <CommandItem
                          key={customer.id}
                          value={customer.name}
                          onSelect={() => {
                            onCustomerChange(customer);
                            setCustomerOpen(false);
                          }}
                        >
                          {customer.name}
                          <span className="ml-2 text-xs text-muted-foreground">{customer.company}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold">Payment Method</Label>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox
                    id={`payment-${method}`}
                    checked={selectedPaymentMethods.includes(method)}
                    onCheckedChange={() => togglePaymentMethod(method)}
                  />
                  <Label htmlFor={`payment-${method}`} className="text-sm font-normal cursor-pointer">
                    {method}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Method */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold">Shipping Method</Label>
            <div className="grid grid-cols-2 gap-3">
              {shippingMethods.map((method) => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox
                    id={`shipping-${method}`}
                    checked={selectedShippingMethods.includes(method)}
                    onCheckedChange={() => toggleShippingMethod(method)}
                  />
                  <Label htmlFor={`shipping-${method}`} className="text-sm font-normal cursor-pointer">
                    {method}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Total Amount Range */}
          <div className="space-y-4">
            <Label className="text-sm font-semibold">Total Amount Range</Label>
            <div className="px-2">
              <Slider
                value={amountRange}
                onValueChange={(value) => onAmountRangeChange(value as [number, number])}
                min={0}
                max={2000}
                step={10}
              />
              <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                <span>${amountRange[0]}</span>
                <span>${amountRange[1]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <Button variant="outline" className="flex-1" onClick={onReset}>
            Reset
          </Button>
          <Button className="flex-1" onClick={onApply}>
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
