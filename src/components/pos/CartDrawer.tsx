import { ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import { OrderCart } from "./OrderCart";
import { CartItem } from "@/data/posData";

interface CartDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  itemCount: number;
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
}

export function CartDrawer({
  isOpen,
  onOpenChange,
  items,
  itemCount,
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
}: CartDrawerProps) {
  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="h-[85vh] bg-card">
        <DrawerHeader className="flex items-center justify-between border-b border-border px-4 py-3">
          <DrawerTitle className="text-lg font-semibold flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Order Cart ({itemCount})
          </DrawerTitle>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="flex-1 overflow-hidden">
          <OrderCart
            items={items}
            orderType={orderType}
            deliveryDate={deliveryDate}
            deliveryTimeSlot={deliveryTimeSlot}
            customerId={customerId}
            onOrderTypeChange={onOrderTypeChange}
            onDeliveryDateChange={onDeliveryDateChange}
            onDeliveryTimeSlotChange={onDeliveryTimeSlotChange}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
            onSaveOrder={onSaveOrder}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

// Floating Action Button Component
export function CartFAB({ itemCount, onClick }: { itemCount: number; onClick: () => void }) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
      size="icon"
    >
      <ShoppingCart className="h-6 w-6" />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-error text-error-foreground text-xs font-bold flex items-center justify-center">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </Button>
  );
}
