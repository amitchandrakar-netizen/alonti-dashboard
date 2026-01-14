import { format } from "date-fns";
import { X, User, MapPin, Phone, Mail, Building, FileText, Users, Truck, CreditCard, MoreVertical, Pencil, Copy, XCircle, Download, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import type { Order } from "@/data/ordersData";

interface OrderDetailsDrawerProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export function OrderDetailsDrawer({ order, isOpen, onClose }: OrderDetailsDrawerProps) {
  const navigate = useNavigate();

  if (!order) return null;

  const handleEditOrder = () => {
    navigate("/pos", { 
      state: { 
        editMode: true, 
        orderId: order.id,
        orderData: order 
      } 
    });
    onClose();
  };

  const handleDuplicateOrder = () => {
    toast({
      title: "Order Duplicated",
      description: `Order ${order.id} has been duplicated.`,
    });
    onClose();
  };

  const handleCancelOrder = () => {
    toast({
      title: "Order Cancelled",
      description: `Order ${order.id} has been cancelled.`,
      variant: "destructive",
    });
    onClose();
  };

  const handleDownloadInvoice = () => {
    toast({
      title: "Invoice Downloaded",
      description: `Invoice for ${order.id} is being downloaded.`,
    });
  };

  const handleViewFullDetails = () => {
    navigate(`/orders/${order.id}`);
    onClose();
  };

  // Get items from order
  const orderItems = order.items && order.items.length > 0 
    ? order.items 
    : order.products.map((p, i) => ({
        id: `item-${i}`,
        name: p,
        quantity: 1,
        price: 15.99,
        modifiers: [],
        isTaxable: true
      }));

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent 
        side="right" 
        className="w-full sm:w-[75%] sm:max-w-none p-0 flex flex-col [&>button]:hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                <X className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-foreground">
                  {order.id}
                </h2>
                <OrderStatusBadge status={order.status} readOnly />
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-5 w-5" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-popover w-48">
                <DropdownMenuItem onClick={handleEditOrder}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Order
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDuplicateOrder}>
                  <Copy className="mr-2 h-4 w-4" />
                  Duplicate Order
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleCancelOrder} className="text-destructive focus:text-destructive">
                  <XCircle className="mr-2 h-4 w-4" />
                  Cancel Order
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDownloadInvoice}>
                  <Download className="mr-2 h-4 w-4" />
                  Invoice Download
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Scrollable Content */}
        <ScrollArea className="flex-1">
          <div className="p-6 space-y-6">
            {/* Food Items Section - FIRST */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Food Items ({orderItems.length})
              </h3>
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-muted/50 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  <div className="col-span-5">Item</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-right">Unit Price</div>
                  <div className="col-span-3 text-right">Total</div>
                </div>
                {/* Table Body */}
                <div className="divide-y divide-border">
                  {orderItems.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4 px-4 py-3 items-start">
                      <div className="col-span-5">
                        <p className="font-medium text-foreground">{item.name}</p>
                        {item.modifiers && item.modifiers.length > 0 && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.modifiers.join(", ")}
                          </p>
                        )}
                      </div>
                      <div className="col-span-2 text-center">
                        <Badge variant="secondary" className="text-xs font-medium">
                          {item.quantity}
                        </Badge>
                      </div>
                      <div className="col-span-2 text-right text-sm text-muted-foreground">
                        {formatCurrency(item.price)}
                      </div>
                      <div className="col-span-3 text-right text-sm font-semibold text-foreground">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Customer & Location Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Customer & Location
              </h3>
              <div className="rounded-lg border border-border bg-card p-4 space-y-4">
                {/* Customer Info */}
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={order.customer.avatar} alt={order.customer.name} />
                    <AvatarFallback>
                      {order.customer.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium text-foreground">{order.customer.name}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Building className="h-3.5 w-3.5" />
                      <span>{order.customer.company}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{order.customer.email}</span>
                    </div>
                    {order.customer.phone && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" />
                        <span>{order.customer.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Location Info */}
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-1">
                    {order.locationName && (
                      <p className="font-medium text-foreground">{order.locationName}</p>
                    )}
                    <p className="text-sm text-muted-foreground">{order.deliveryAddress}</p>
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="flex items-center gap-6 pt-2">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{order.orderType}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {format(order.deliveryDate, "MMMM dd, yyyy")} • {order.deliveryTimeStart} - {order.deliveryTimeEnd}
                  </div>
                </div>
              </div>
            </section>

            {/* Additional Information Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Additional Information
              </h3>
              <div className="rounded-lg border border-border bg-card p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InfoRow 
                    icon={User} 
                    label="Receiver Name" 
                    value={order.details?.receiverName || "—"} 
                  />
                  <InfoRow 
                    icon={Phone} 
                    label="Receiver Number" 
                    value={order.details?.contactNumber || "—"} 
                  />
                  <InfoRow 
                    icon={FileText} 
                    label="P.O. / Cost Center" 
                    value={order.details?.poCostCenter || "—"} 
                  />
                  <InfoRow 
                    icon={MapPin} 
                    label="Closest Alonti" 
                    value={order.details?.closestAlonti || "—"} 
                  />
                  <InfoRow 
                    icon={MapPin} 
                    label="Sales Area" 
                    value={order.details?.salesArea || "—"} 
                  />
                  <InfoRow 
                    icon={Users} 
                    label="Head Count" 
                    value={order.details?.headCount ? String(order.details.headCount) : "—"} 
                  />
                </div>

                {/* Delivery Instructions */}
                <div className="pt-4 border-t border-border">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Delivery Instructions</p>
                  <p className="text-sm text-foreground">
                    {order.details?.deliveryInstructions || "No special instructions"}
                  </p>
                </div>

                {/* Checkboxes Section */}
                <div className="pt-4 border-t border-border space-y-2">
                  <CheckboxRow 
                    label="No paper products or plasticware" 
                    checked={order.details?.noPaperProducts || false} 
                  />
                  <CheckboxRow 
                    label="Contactless delivery" 
                    checked={order.details?.contactlessDelivery || false} 
                  />
                  <CheckboxRow 
                    label="Opt into Alonti Rewards?" 
                    checked={order.details?.optIntoRewards || false} 
                  />
                </div>

                {/* Gratuity & Credit/Adjustment */}
                <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Gratuity</p>
                    <p className="text-sm font-medium text-foreground">
                      {formatCurrency(order.details?.gratuity || 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Credit / Adjustment</p>
                    <p className={cn(
                      "text-sm font-medium",
                      (order.details?.creditAdjustment ?? 0) < 0 ? "text-success" : "text-foreground"
                    )}>
                      {(order.details?.creditAdjustment ?? 0) < 0 ? "-" : ""}
                      {formatCurrency(Math.abs(order.details?.creditAdjustment || 0))}
                    </p>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Payment Method</p>
                      <p className="text-sm font-medium text-foreground">{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </ScrollArea>

        {/* Sticky Footer - Financial Summary + View Full Details */}
        <div className="border-t border-border bg-card p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxable Total</span>
              <span>{formatCurrency(order.taxableTotal || 0)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Non-Taxable Total</span>
              <span>{formatCurrency(order.nonTaxableTotal || 0)}</span>
            </div>
            {order.deliveryFee > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span>{formatCurrency(order.deliveryFee)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Sales Tax</span>
              <span>{formatCurrency(order.salesTax || 0)}</span>
            </div>
            {(order.details?.gratuity ?? 0) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Gratuity</span>
                <span>{formatCurrency(order.details?.gratuity || 0)}</span>
              </div>
            )}
            {order.discount > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            {(order.details?.creditAdjustment ?? 0) !== 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Credit/Adjustment</span>
                <span className={cn(
                  (order.details?.creditAdjustment ?? 0) < 0 ? "text-success" : ""
                )}>
                  {(order.details?.creditAdjustment ?? 0) < 0 ? "-" : ""}
                  {formatCurrency(Math.abs(order.details?.creditAdjustment || 0))}
                </span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(order.total)}</span>
            </div>
          </div>
          
          <Button 
            onClick={handleViewFullDetails} 
            className="w-full"
            variant="outline"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            View Full Details
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="h-4 w-4 text-muted-foreground mt-0.5" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function CheckboxRow({ label, checked }: { label: string; checked: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn(
        "h-4 w-4 rounded border flex items-center justify-center",
        checked ? "bg-primary border-primary" : "border-muted-foreground"
      )}>
        {checked && (
          <svg className="h-3 w-3 text-primary-foreground" viewBox="0 0 12 12" fill="none">
            <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span className="text-sm text-foreground">{label}</span>
    </div>
  );
}
