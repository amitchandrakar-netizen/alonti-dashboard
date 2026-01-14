import { format } from "date-fns";
import { User, MapPin, Phone, Mail, Building, Globe, Truck, Calendar, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Order } from "@/data/ordersData";

interface CustomerDetailsTabProps {
  order: Order;
}

export function CustomerDetailsTab({ order }: CustomerDetailsTabProps) {
  const { customer } = order;

  // Mock delivery partner data - in production this would come from the order
  const deliveryPartner = {
    name: "Express Delivery Co.",
    contactNumber: "+1 555-0199"
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Customer Profile Card */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Customer Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Header */}
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={customer.avatar} alt={customer.name} />
              <AvatarFallback className="text-lg">
                {customer.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-foreground">{customer.name}</h3>
              <p className="text-muted-foreground">{customer.company}</p>
              <Badge variant="secondary" className="mt-2">
                Customer ID: {customer.id}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Contact Information</h4>
            <div className="grid grid-cols-1 gap-4">
              <InfoRow icon={Mail} label="Email" value={customer.email} />
              <InfoRow icon={Phone} label="Phone" value={customer.phone || "Not provided"} />
              <InfoRow icon={Building} label="Company" value={customer.company} />
              <InfoRow icon={Globe} label="Website" value={`www.${customer.company.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`} />
            </div>
          </div>

          <Separator />

          {/* Account Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Account Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">24</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground">Lifetime Value</p>
                <p className="text-2xl font-bold text-primary">$12,450</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Preferences */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Preferences</h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Alonti Rewards Member</Badge>
              <Badge variant="outline">Preferred Payment: Credit Card</Badge>
              <Badge variant="outline">Email Notifications: On</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Location Card */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Delivery Location</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Location Header */}
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">
                {order.locationName || "Primary Location"}
              </h3>
              <p className="text-muted-foreground">{order.deliveryAddress}</p>
              {order.locationId && (
                <Badge variant="secondary" className="mt-2">
                  Location ID: {order.locationId}
                </Badge>
              )}
            </div>
          </div>

          <Separator />

          {/* Delivery Schedule */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Delivery Schedule</h4>
            <div className="grid grid-cols-1 gap-4">
              <InfoRow 
                icon={Calendar} 
                label="Delivery Date" 
                value={format(order.deliveryDate, "EEEE, MMMM dd, yyyy")} 
              />
              <InfoRow 
                icon={Clock} 
                label="Time Window" 
                value={`${order.deliveryTimeStart} - ${order.deliveryTimeEnd}`} 
              />
              <InfoRow 
                icon={Truck} 
                label="Order Type" 
                value={order.orderType} 
              />
            </div>
          </div>

          <Separator />

          {/* Address Breakdown */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Address Details</h4>
            <div className="p-4 bg-muted/30 rounded-lg space-y-2">
              <p className="font-medium text-foreground">{order.deliveryAddress.split(",")[0]}</p>
              <p className="text-sm text-muted-foreground">
                {order.deliveryAddress.split(",").slice(1).join(",")}
              </p>
            </div>
          </div>

          <Separator />

          {/* Receiver Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Receiver Information</h4>
            <div className="grid grid-cols-1 gap-4">
              <InfoRow 
                icon={User} 
                label="Receiver Name" 
                value={order.details?.receiverName || customer.name} 
              />
              <InfoRow 
                icon={Phone} 
                label="Receiver Phone" 
                value={order.details?.contactNumber || customer.phone || "Not provided"} 
              />
            </div>
          </div>

          {/* Special Instructions */}
          {order.details?.deliveryInstructions && (
            <>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Delivery Instructions</h4>
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <p className="text-sm text-foreground">{order.details.deliveryInstructions}</p>
                </div>
              </div>
            </>
          )}

          {/* Delivery Partner Information */}
          <Separator />
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Delivery Partner</h4>
            <div className="p-4 bg-muted/30 rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{deliveryPartner.name}</p>
                  <p className="text-sm text-muted-foreground">Delivery Partner</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pl-[52px]">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{deliveryPartner.contactNumber}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
      <div className="flex-1 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-medium text-foreground">{value}</span>
      </div>
    </div>
  );
}