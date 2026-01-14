import { format } from "date-fns";
import { 
  CheckCircle2, 
  Clock, 
  Edit, 
  User, 
  DollarSign, 
  Package, 
  Truck, 
  CreditCard,
  AlertCircle,
  XCircle,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/formatters";
import { Order } from "@/data/ordersData";

interface TrackRecordTabProps {
  order: Order;
}

// Mock audit trail data - in production this would come from the database
const generateAuditTrail = (order: Order) => [
  {
    id: "audit-1",
    timestamp: new Date(order.deliveryDate.getTime() - 7 * 24 * 60 * 60 * 1000),
    action: "Order Created",
    description: `Order ${order.id} was created by ${order.customer.name}`,
    user: order.customer.name,
    icon: Package,
    type: "create" as const,
  },
  {
    id: "audit-2",
    timestamp: new Date(order.deliveryDate.getTime() - 6 * 24 * 60 * 60 * 1000),
    action: "Items Updated",
    description: "Added 2x Caesar Salad to order",
    user: "System",
    icon: Edit,
    type: "update" as const,
    priceChange: { from: 150.00, to: 175.98, difference: 25.98 },
  },
  {
    id: "audit-3",
    timestamp: new Date(order.deliveryDate.getTime() - 5 * 24 * 60 * 60 * 1000),
    action: "Discount Applied",
    description: "Promotional discount applied: CATERING10",
    user: "Admin User",
    icon: DollarSign,
    type: "discount" as const,
    priceChange: { from: order.total + 15, to: order.total, difference: -15 },
  },
  {
    id: "audit-4",
    timestamp: new Date(order.deliveryDate.getTime() - 4 * 24 * 60 * 60 * 1000),
    action: "Payment Received",
    description: `Payment of ${formatCurrency(order.total)} received via ${order.paymentMethod}`,
    user: "Payment System",
    icon: CreditCard,
    type: "payment" as const,
  },
  {
    id: "audit-5",
    timestamp: new Date(order.deliveryDate.getTime() - 3 * 24 * 60 * 60 * 1000),
    action: "Status Changed",
    description: "Order status changed from Pending to Processing",
    user: "Kitchen Staff",
    icon: Clock,
    type: "status" as const,
  },
  {
    id: "audit-6",
    timestamp: new Date(order.deliveryDate.getTime() - 2 * 24 * 60 * 60 * 1000),
    action: "Gratuity Added",
    description: `Customer added gratuity of ${formatCurrency(order.details?.gratuity || 25)}`,
    user: order.customer.name,
    icon: DollarSign,
    type: "update" as const,
    priceChange: { from: order.total - (order.details?.gratuity || 25), to: order.total, difference: order.details?.gratuity || 25 },
  },
  {
    id: "audit-7",
    timestamp: new Date(order.deliveryDate.getTime() - 1 * 24 * 60 * 60 * 1000),
    action: "Out for Delivery",
    description: `Order dispatched for delivery to ${order.deliveryAddress}`,
    user: "Dispatch",
    icon: Truck,
    type: "delivery" as const,
  },
  ...(order.status === "Completed" ? [{
    id: "audit-8",
    timestamp: order.deliveryDate,
    action: "Order Completed",
    description: "Order successfully delivered and marked as complete",
    user: "Delivery Driver",
    icon: CheckCircle2,
    type: "complete" as const,
  }] : []),
  ...(order.status === "Cancelled" ? [{
    id: "audit-9",
    timestamp: order.deliveryDate,
    action: "Order Cancelled",
    description: "Order was cancelled by customer request",
    user: order.customer.name,
    icon: XCircle,
    type: "cancel" as const,
  }] : []),
];

export function TrackRecordTab({ order }: TrackRecordTabProps) {
  const auditTrail = generateAuditTrail(order);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Audit Trail</CardTitle>
          <p className="text-sm text-muted-foreground">
            Complete history of all changes and actions for this order
          </p>
        </CardHeader>
        <CardContent>
          {/* Vertical Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

            {/* Timeline Events */}
            <div className="space-y-6">
              {auditTrail.map((event, index) => (
                <TimelineEvent 
                  key={event.id} 
                  event={event} 
                  isLast={index === auditTrail.length - 1}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Price Change Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Change Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {auditTrail
              .filter(event => event.priceChange)
              .map(event => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center",
                      event.priceChange!.difference > 0 
                        ? "bg-green-500/10 text-green-600 dark:text-green-400" 
                        : "bg-red-500/10 text-red-600 dark:text-red-400"
                    )}>
                      {event.priceChange!.difference > 0 ? (
                        <ArrowUp className="h-4 w-4" />
                      ) : (
                        <ArrowDown className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{event.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(event.timestamp, "MMM dd, yyyy 'at' h:mm a")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-lg font-bold",
                      event.priceChange!.difference > 0 
                        ? "text-green-600 dark:text-green-400" 
                        : "text-red-600 dark:text-red-400"
                    )}>
                      {event.priceChange!.difference > 0 ? "+" : ""}
                      {formatCurrency(event.priceChange!.difference)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(event.priceChange!.from)} → {formatCurrency(event.priceChange!.to)}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface TimelineEventProps {
  event: {
    id: string;
    timestamp: Date;
    action: string;
    description: string;
    user: string;
    icon: React.ElementType;
    type: "create" | "update" | "discount" | "payment" | "status" | "delivery" | "complete" | "cancel";
    priceChange?: { from: number; to: number; difference: number };
  };
  isLast: boolean;
}

function TimelineEvent({ event, isLast }: TimelineEventProps) {
  const Icon = event.icon;

  const getTypeStyles = () => {
    switch (event.type) {
      case "create":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30";
      case "update":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30";
      case "discount":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30";
      case "payment":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30";
      case "status":
        return "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30";
      case "delivery":
        return "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30";
      case "complete":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30";
      case "cancel":
        return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <div className="relative flex gap-4 pl-0">
      {/* Timeline Node */}
      <div className={cn(
        "relative z-10 h-12 w-12 rounded-full border-2 flex items-center justify-center flex-shrink-0",
        getTypeStyles()
      )}>
        <Icon className="h-5 w-5" />
      </div>

      {/* Event Content */}
      <div className="flex-1 pb-6">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-sm font-semibold text-foreground">{event.action}</h4>
            <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
          </div>
          <div className="text-right flex-shrink-0 ml-4">
            <p className="text-xs text-muted-foreground">
              {format(event.timestamp, "MMM dd, yyyy")}
            </p>
            <p className="text-xs text-muted-foreground">
              {format(event.timestamp, "h:mm a")}
            </p>
          </div>
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-2 mt-2">
          <User className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">by {event.user}</span>
        </div>

        {/* Price Change Indicator */}
        {event.priceChange && (
          <div className={cn(
            "mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
            event.priceChange.difference > 0 
              ? "bg-green-500/10 text-green-600 dark:text-green-400" 
              : "bg-red-500/10 text-red-600 dark:text-red-400"
          )}>
            {event.priceChange.difference > 0 ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            )}
            <span>
              {event.priceChange.difference > 0 ? "+" : ""}
              {formatCurrency(event.priceChange.difference)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
