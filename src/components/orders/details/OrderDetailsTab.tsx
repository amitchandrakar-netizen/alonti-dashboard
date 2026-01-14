import { format } from "date-fns";
import { User, MapPin, Phone, Mail, Building, FileText, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { Order, OrderItem } from "@/data/ordersData";

interface OrderDetailsTabProps {
  order: Order;
}

export function OrderDetailsTab({ order }: OrderDetailsTabProps) {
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Food Items & Billing */}
      <div className="lg:col-span-2 space-y-6">
        {/* Food Items Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Food Items ({orderItems.length})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-muted/50 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wide">
                <div className="col-span-4">Item</div>
                <div className="col-span-3">Selections/Modifiers</div>
                <div className="col-span-1 text-center">Qty</div>
                <div className="col-span-2 text-right">Unit Price</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
              {/* Table Body */}
              <div className="divide-y divide-border">
                {orderItems.map((item) => (
                  <div key={item.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-start">
                    <div className="col-span-4">
                      <p className="font-medium text-foreground">{item.name}</p>
                    </div>
                    <div className="col-span-3">
                      {item.modifiers && item.modifiers.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {item.modifiers.map((mod, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs font-normal">
                              {mod}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="col-span-1 text-center">
                      <Badge variant="secondary" className="text-xs font-medium">
                        {item.quantity}
                      </Badge>
                    </div>
                    <div className="col-span-2 text-right text-sm text-muted-foreground">
                      {formatCurrency(item.price)}
                    </div>
                    <div className="col-span-2 text-right text-sm font-semibold text-foreground">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Billing Details Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Billing Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <BillingInfoItem 
                icon={Building} 
                label="Company Name" 
                value={order.customer.company} 
              />
              <BillingInfoItem 
                icon={MapPin} 
                label="Full Address" 
                value={order.deliveryAddress} 
              />
              <BillingInfoItem 
                icon={MapPin} 
                label="City/State/Zip" 
                value={extractCityStateZip(order.deliveryAddress)} 
              />
            </div>

            <Separator />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <BillingInfoItem 
                icon={User} 
                label="Billing Contact" 
                value={order.customer.name} 
              />
              <BillingInfoItem 
                icon={Phone} 
                label="Phone" 
                value={order.customer.phone || "—"} 
              />
              <BillingInfoItem 
                icon={Mail} 
                label="Email" 
                value={order.customer.email} 
              />
            </div>

            <Separator />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <BillingInfoItem 
                icon={FileText} 
                label="Tax Exemption No" 
                value="—" 
              />
              <BillingInfoItem 
                icon={Calendar} 
                label="Order Date/Time" 
                value={`${format(order.deliveryDate, "MMM dd, yyyy")} • ${order.deliveryTimeStart}`} 
              />
              <BillingInfoItem 
                icon={User} 
                label="Order Placed By" 
                value={order.details?.receiverName || order.customer.name} 
              />
            </div>
          </CardContent>
        </Card>

        {/* Additional Information Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <InfoItem icon={User} label="Receiver Name" value={order.details?.receiverName || "—"} />
              <InfoItem icon={Phone} label="Receiver Number" value={order.details?.contactNumber || "—"} />
              <InfoItem icon={FileText} label="P.O. / Cost Center" value={order.details?.poCostCenter || "—"} />
              <InfoItem icon={MapPin} label="Closest Alonti" value={order.details?.closestAlonti || "—"} />
              <InfoItem icon={MapPin} label="Sales Area" value={order.details?.salesArea || "—"} />
              <InfoItem icon={Users} label="Head Count" value={order.details?.headCount ? String(order.details.headCount) : "—"} />
            </div>

            <Separator />

            {/* Delivery Instructions */}
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Delivery Instructions</p>
              <p className="text-foreground bg-muted/30 rounded-lg p-4">
                {order.details?.deliveryInstructions || "No special instructions"}
              </p>
            </div>

            <Separator />

            {/* Checkboxes Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CheckboxDisplay label="No paper products or plasticware" checked={order.details?.noPaperProducts || false} />
              <CheckboxDisplay label="Contactless delivery" checked={order.details?.contactlessDelivery || false} />
              <CheckboxDisplay label="Opt into Alonti Rewards?" checked={order.details?.optIntoRewards || false} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Financial Summary */}
      <div className="space-y-6">
        <Card className="sticky top-6">
          <CardHeader>
            <CardTitle className="text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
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
                <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                  <span>Discount</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
              {(order.details?.creditAdjustment ?? 0) !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Credit/Adjustment</span>
                  <span className={cn(
                    (order.details?.creditAdjustment ?? 0) < 0 ? "text-green-600 dark:text-green-400" : ""
                  )}>
                    {(order.details?.creditAdjustment ?? 0) < 0 ? "-" : ""}
                    {formatCurrency(Math.abs(order.details?.creditAdjustment || 0))}
                  </span>
                </div>
              )}
            </div>
            
            <Separator />
            
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(order.total)}</span>
            </div>

            <Separator />

            {/* Payment Info */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Order Type</span>
                <span className="font-medium">{order.orderType}</span>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Gratuity</p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(order.details?.gratuity || 0)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Credit / Adjustment</p>
                <p className={cn(
                  "font-semibold",
                  (order.details?.creditAdjustment ?? 0) < 0 ? "text-green-600 dark:text-green-400" : "text-foreground"
                )}>
                  {(order.details?.creditAdjustment ?? 0) < 0 ? "-" : ""}
                  {formatCurrency(Math.abs(order.details?.creditAdjustment || 0))}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function extractCityStateZip(address: string): string {
  const parts = address.split(", ");
  if (parts.length >= 2) {
    return parts.slice(1).join(", ");
  }
  return address;
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-5 w-5 text-muted-foreground mt-0.5" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function BillingInfoItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground break-words">{value}</p>
      </div>
    </div>
  );
}

function CheckboxDisplay({ label, checked }: { label: string; checked: boolean }) {
  return (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30">
      <div className={cn(
        "h-5 w-5 rounded border-2 flex items-center justify-center flex-shrink-0",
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
