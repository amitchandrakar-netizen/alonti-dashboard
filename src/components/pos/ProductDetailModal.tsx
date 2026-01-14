import { useState, useMemo } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Product, ProductModifier, CartItem } from "@/data/posData";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSizeModifier, setSelectedSizeModifier] = useState<ProductModifier | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<ProductModifier[]>([]);

  const sizeModifiers = useMemo(() => 
    product?.modifiers.filter(m => m.type === 'size') || [],
    [product]
  );

  const addonModifiers = useMemo(() => 
    product?.modifiers.filter(m => m.type === 'addon') || [],
    [product]
  );

  const totalPrice = useMemo(() => {
    if (!product) return 0;
    let price = product.price;
    if (selectedSizeModifier) {
      price += selectedSizeModifier.price;
    }
    selectedAddons.forEach(addon => {
      price += addon.price;
    });
    return price * quantity;
  }, [product, selectedSizeModifier, selectedAddons, quantity]);

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleQuantityInput = (value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 1) {
      setQuantity(num);
    }
  };

  const handleAddonToggle = (addon: ProductModifier) => {
    setSelectedAddons(prev =>
      prev.find(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    const selectedModifiers: ProductModifier[] = [];
    if (selectedSizeModifier) {
      selectedModifiers.push(selectedSizeModifier);
    }
    selectedModifiers.push(...selectedAddons);

    onAddToCart({
      product,
      quantity,
      selectedModifiers,
      totalPrice,
    });

    // Reset and close
    setQuantity(1);
    setSelectedSizeModifier(null);
    setSelectedAddons([]);
    onClose();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setQuantity(1);
      setSelectedSizeModifier(null);
      setSelectedAddons([]);
      onClose();
    }
  };

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card p-0 overflow-hidden">
        {/* Product Image */}
        <div className="aspect-video relative overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <span
              className={cn(
                "w-4 h-4 rounded-full block border-2 border-white shadow-lg",
                product.isVeg ? "bg-success" : "bg-error"
              )}
            />
          </div>
        </div>

        <ScrollArea className="max-h-[60vh]">
          <div className="p-6 space-y-6">
            {/* Product Info */}
            <div>
              <DialogHeader className="text-left">
                <DialogTitle className="text-xl font-semibold">{product.name}</DialogTitle>
              </DialogHeader>
              <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
              <p className="text-lg font-semibold text-primary mt-2">${product.price.toFixed(2)}</p>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-4">
              <Label className="text-sm font-medium">Quantity</Label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => handleQuantityInput(e.target.value)}
                  className="w-16 h-8 text-center"
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleQuantityChange(1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Size Modifiers */}
            {sizeModifiers.length > 0 && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Size</Label>
                <RadioGroup
                  value={selectedSizeModifier?.id || ""}
                  onValueChange={(value) => {
                    const modifier = sizeModifiers.find(m => m.id === value);
                    setSelectedSizeModifier(modifier || null);
                  }}
                  className="flex flex-wrap gap-3"
                >
                  {sizeModifiers.map((modifier) => (
                    <div key={modifier.id} className="flex items-center">
                      <RadioGroupItem
                        value={modifier.id}
                        id={modifier.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={modifier.id}
                        className={cn(
                          "px-4 py-2 rounded-lg border cursor-pointer transition-colors",
                          "hover:border-primary",
                          selectedSizeModifier?.id === modifier.id
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background"
                        )}
                      >
                        {modifier.name}
                        {modifier.price > 0 && (
                          <span className="ml-1 text-xs text-muted-foreground">
                            (+${modifier.price.toFixed(2)})
                          </span>
                        )}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Addon Modifiers */}
            {addonModifiers.length > 0 && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Add-ons</Label>
                <div className="space-y-2">
                  {addonModifiers.map((modifier) => (
                    <div
                      key={modifier.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border bg-background"
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id={modifier.id}
                          checked={selectedAddons.some(a => a.id === modifier.id)}
                          onCheckedChange={() => handleAddonToggle(modifier)}
                        />
                        <Label htmlFor={modifier.id} className="text-sm cursor-pointer">
                          {modifier.name}
                        </Label>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        +${modifier.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Add to Cart Button */}
        <div className="p-4 border-t border-border bg-muted/30">
          <Button onClick={handleAddToCart} className="w-full h-11 text-base font-semibold">
            Add to Cart • ${totalPrice.toFixed(2)}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
