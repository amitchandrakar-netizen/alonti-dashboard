import { useState, useMemo } from "react";
import { DateRange } from "react-day-picker";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { OrdersFilterBar } from "@/components/orders/OrdersFilterBar";
import { OrdersActionBar } from "@/components/orders/OrdersActionBar";
import { OrdersTable } from "@/components/orders/OrdersTable";
import { AdvancedFiltersDrawer } from "@/components/orders/AdvancedFiltersDrawer";
import { OrderDetailsDrawer } from "@/components/orders/OrderDetailsDrawer";
import { toast } from "@/hooks/use-toast";
import {
  orders as allOrders,
  type Order,
  type OrderStatus,
  type Customer,
  type PaymentMethod,
  type ShippingMethod,
} from "@/data/ordersData";

const Orders = () => {
  // Filter states
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [status, setStatus] = useState<OrderStatus | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Advanced filter states (now includes customer)
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedPaymentMethods, setSelectedPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedShippingMethods, setSelectedShippingMethods] = useState<ShippingMethod[]>([]);
  const [amountRange, setAmountRange] = useState<[number, number]>([0, 2000]);
  
  // Selection state
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  
  // Orders state for status updates
  const [orders, setOrders] = useState<Order[]>(allOrders);

  // Order details drawer state
  const [selectedOrderForView, setSelectedOrderForView] = useState<Order | null>(null);
  const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState(false);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return (
      dateRange !== undefined ||
      status !== "All" ||
      searchQuery !== "" ||
      selectedCustomer !== null ||
      selectedPaymentMethods.length > 0 ||
      selectedShippingMethods.length > 0 ||
      amountRange[0] !== 0 ||
      amountRange[1] !== 2000
    );
  }, [dateRange, status, searchQuery, selectedCustomer, selectedPaymentMethods, selectedShippingMethods, amountRange]);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Date range filter
      if (dateRange?.from) {
        const orderDate = new Date(order.deliveryDate);
        if (orderDate < dateRange.from) return false;
        if (dateRange.to && orderDate > dateRange.to) return false;
      }

      // Status filter
      if (status !== "All" && order.status !== status) return false;

      // Customer filter
      if (selectedCustomer && order.customer.id !== selectedCustomer.id) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesId = order.id.toLowerCase().includes(query);
        const matchesProduct = order.products.some((p) => p.toLowerCase().includes(query));
        if (!matchesId && !matchesProduct) return false;
      }

      // Payment method filter
      if (selectedPaymentMethods.length > 0 && !selectedPaymentMethods.includes(order.paymentMethod)) {
        return false;
      }

      // Shipping method filter
      if (selectedShippingMethods.length > 0 && !selectedShippingMethods.includes(order.shippingMethod)) {
        return false;
      }

      // Amount range filter
      if (order.total < amountRange[0] || order.total > amountRange[1]) {
        return false;
      }

      return true;
    });
  }, [orders, dateRange, status, selectedCustomer, searchQuery, selectedPaymentMethods, selectedShippingMethods, amountRange]);

  const handleSelectOrder = (orderId: string, selected: boolean) => {
    setSelectedOrders((prev) =>
      selected ? [...prev, orderId] : prev.filter((id) => id !== orderId)
    );
  };

  const handleSelectAll = (selected: boolean) => {
    setSelectedOrders(selected ? filteredOrders.map((o) => o.id) : []);
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    toast({
      title: "Status Updated",
      description: `Order ${orderId} status changed to ${newStatus}.`,
    });
  };

  const handleAddOrder = () => {
    toast({
      title: "Add Order",
      description: "Order creation form will open here.",
    });
  };

  const handleApplyAdvancedFilters = () => {
    setAdvancedFiltersOpen(false);
    toast({
      title: "Filters Applied",
      description: "Additional filters have been applied to your orders.",
    });
  };

  const handleResetAdvancedFilters = () => {
    setSelectedCustomer(null);
    setSelectedPaymentMethods([]);
    setSelectedShippingMethods([]);
    setAmountRange([0, 2000]);
  };

  const handleClearAllFilters = () => {
    setDateRange(undefined);
    setStatus("All");
    setSearchQuery("");
    setSelectedCustomer(null);
    setSelectedPaymentMethods([]);
    setSelectedShippingMethods([]);
    setAmountRange([0, 2000]);
    toast({
      title: "Filters Cleared",
      description: "All filters have been reset.",
    });
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrderForView(order);
    setIsDetailsDrawerOpen(true);
  };

  const handleCloseDetailsDrawer = () => {
    setIsDetailsDrawerOpen(false);
    setSelectedOrderForView(null);
  };

  return (
    <DashboardLayout>
      {/* Filter Bar - Full width, attached to navbar with zero gap */}
      <OrdersFilterBar
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        status={status}
        onStatusChange={setStatus}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMoreFiltersClick={() => setAdvancedFiltersOpen(true)}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearAllFilters}
      />

      {/* Main content with padding */}
      <div className="px-4 md:px-6 lg:px-8 pb-4 md:pb-6 lg:pb-8">
        {/* Action Bar - Above table */}
        <OrdersActionBar
          selectedCount={selectedOrders.length}
          onAddOrder={handleAddOrder}
        />

        {/* Orders Table */}
        <Card className="border-border bg-card shadow-sm">
          <OrdersTable
            orders={filteredOrders}
            selectedOrders={selectedOrders}
            onSelectOrder={handleSelectOrder}
            onSelectAll={handleSelectAll}
            onStatusChange={handleStatusChange}
            onViewOrder={handleViewOrder}
          />
        </Card>
      </div>

      {/* More Filters Drawer */}
      <AdvancedFiltersDrawer
        open={advancedFiltersOpen}
        onOpenChange={setAdvancedFiltersOpen}
        selectedCustomer={selectedCustomer}
        onCustomerChange={setSelectedCustomer}
        selectedPaymentMethods={selectedPaymentMethods}
        onPaymentMethodsChange={setSelectedPaymentMethods}
        selectedShippingMethods={selectedShippingMethods}
        onShippingMethodsChange={setSelectedShippingMethods}
        amountRange={amountRange}
        onAmountRangeChange={setAmountRange}
        onApply={handleApplyAdvancedFilters}
        onReset={handleResetAdvancedFilters}
      />

      {/* Order Details Drawer */}
      <OrderDetailsDrawer
        order={selectedOrderForView}
        isOpen={isDetailsDrawerOpen}
        onClose={handleCloseDetailsDrawer}
      />
    </DashboardLayout>
  );
};

export default Orders;
