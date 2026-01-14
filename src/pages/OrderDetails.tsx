import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Pencil, Copy, XCircle, Download, MoreVertical } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderDetailsTab } from "@/components/orders/details/OrderDetailsTab";
import { CustomerDetailsTab } from "@/components/orders/details/CustomerDetailsTab";
import { TrackRecordTab } from "@/components/orders/details/TrackRecordTab";
import { AcumaticaLogsTab } from "@/components/orders/details/AcumaticaLogsTab";
import { PaymentDetailsTab } from "@/components/orders/details/PaymentDetailsTab";
import { toast } from "@/hooks/use-toast";
import { orders as allOrders, statusOptions, type OrderStatus } from "@/data/ordersData";

const tabConfig = [
  { value: "order-details", label: "Order Details", breadcrumb: "Order Details" },
  { value: "customer-details", label: "Customer & Delivery Details", breadcrumb: "Customer & Delivery Details" },
  { value: "payment-details", label: "Payment Details", breadcrumb: "Payment Details" },
  { value: "track-record", label: "Track of Record", breadcrumb: "Track of Record" },
  { value: "acumatica-logs", label: "Acumatica API Logs", breadcrumb: "API Logs" },
];

const OrderDetails = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("order-details");
  
  // Find order and manage its status locally
  const initialOrder = allOrders.find((o) => o.id === orderId);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(initialOrder?.status || "Pending");

  const order = initialOrder ? { ...initialOrder, status: orderStatus } : null;

  const currentTabConfig = useMemo(() => 
    tabConfig.find(t => t.value === activeTab) || tabConfig[0],
    [activeTab]
  );

  // Update document title dynamically
  useMemo(() => {
    if (order) {
      document.title = `${order.id} - ${currentTabConfig.breadcrumb} | Orders`;
    }
  }, [order, currentTabConfig]);

  if (!order) {
    return (
      <DashboardLayout>
        <div className="p-6 flex flex-col items-center justify-center min-h-[50vh]">
          <h1 className="text-2xl font-bold text-foreground mb-2">Order Not Found</h1>
          <p className="text-muted-foreground mb-4">The order you're looking for doesn't exist.</p>
          <Button onClick={() => navigate("/orders")}>
            Back to Orders
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const handleEditOrder = () => {
    navigate("/pos", { 
      state: { 
        editMode: true, 
        orderId: order.id,
        orderData: order 
      } 
    });
  };

  const handleDuplicateOrder = () => {
    toast({
      title: "Order Duplicated",
      description: `Order ${order.id} has been duplicated.`,
    });
  };

  const handleCancelOrder = () => {
    setOrderStatus("Cancelled");
    toast({
      title: "Order Cancelled",
      description: `Order ${order.id} has been cancelled.`,
      variant: "destructive",
    });
  };

  const handleDownloadInvoice = () => {
    toast({
      title: "Invoice Downloaded",
      description: `Invoice for ${order.id} is being downloaded.`,
    });
  };

  const handleStatusChange = (newStatus: OrderStatus) => {
    setOrderStatus(newStatus);
    toast({
      title: "Status Updated",
      description: `Order ${order.id} status changed to ${newStatus}.`,
    });
  };

  // Status dot colors for the dropdown
  const statusDotColors: Record<OrderStatus, string> = {
    Pending: "bg-yellow-500",
    Processing: "bg-blue-500",
    Completed: "bg-green-500",
    Cancelled: "bg-red-500",
  };

  // Determine if edit is allowed based on status
  const canEdit = orderStatus === "Pending" || orderStatus === "Processing";

  return (
    <DashboardLayout>
      {/* Header Section */}
      <div className="border-b border-border bg-background sticky top-0 z-10">
        <div className="px-4 md:px-6 lg:px-8 py-4">
          {/* Header with Invoice #, Status Dropdown, Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-foreground">{order.id}</h1>
              
              {/* Status Dropdown - Fixed to show only one indicator */}
              <Select value={orderStatus} onValueChange={(value) => handleStatusChange(value as OrderStatus)}>
                <SelectTrigger className="w-[160px] h-8">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDotColors[orderStatus]}`} />
                    <span>{orderStatus}</span>
                  </div>
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status} className="[&>span:first-child]:hidden">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDotColors[status]}`} />
                        <span>{status}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Actions - Conditionally show Edit based on status */}
            <div className="flex items-center gap-2">
              {canEdit && (
                <Button onClick={handleEditOrder} className="bg-primary hover:bg-primary/90">
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Order
                </Button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-popover w-48">
                  {canEdit && (
                    <DropdownMenuItem onClick={handleEditOrder}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit Order
                    </DropdownMenuItem>
                  )}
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
        </div>

        {/* Tabs Navigation - Solid white/opaque background */}
        <div className="px-4 md:px-6 lg:px-8 bg-background">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="h-12 w-full justify-start rounded-none border-b-0 bg-transparent p-0">
              {tabConfig.map((tab) => (
                <TabsTrigger 
                  key={tab.value}
                  value={tab.value}
                  className="relative h-12 rounded-none border-b-2 border-transparent px-4 pb-3 pt-3 font-medium text-muted-foreground transition-none data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 md:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsContent value="order-details" className="mt-0">
            <OrderDetailsTab order={order} />
          </TabsContent>
          <TabsContent value="customer-details" className="mt-0">
            <CustomerDetailsTab order={order} />
          </TabsContent>
          <TabsContent value="payment-details" className="mt-0">
            <PaymentDetailsTab order={order} />
          </TabsContent>
          <TabsContent value="track-record" className="mt-0">
            <TrackRecordTab order={order} />
          </TabsContent>
          <TabsContent value="acumatica-logs" className="mt-0">
            <AcumaticaLogsTab order={order} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default OrderDetails;