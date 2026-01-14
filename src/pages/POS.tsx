import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useSidebarContext } from "@/contexts/SidebarContext";
import { CustomerSelector } from "@/components/pos/CustomerSelector";
import { ProductGrid } from "@/components/pos/ProductGrid";
import { ProductDetailModal } from "@/components/pos/ProductDetailModal";
import { OrderCart } from "@/components/pos/OrderCart";
import { CartDrawer, CartFAB } from "@/components/pos/CartDrawer";
import { AIOrderParserDrawer, ParsedOrderData } from "@/components/pos/AIOrderParserDrawer";
import { OrderSuccessModal } from "@/components/pos/OrderSuccessModal";
import { useToast } from "@/hooks/use-toast";
import { Product, CartItem, customers as posCustomers } from "@/data/posData";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Order } from "@/data/ordersData";

interface EditModeState {
  editMode?: boolean;
  orderId?: string;
  orderData?: Order;
}

// Inner component that uses sidebar context (must be inside SidebarProvider)
const POSContent = () => {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Access sidebar context for POS mode management
  const { setPOSMode } = useSidebarContext();

  // Get edit mode state from navigation
  const editState = (location.state as EditModeState) || {};
  const isEditMode = editState.editMode || false;
  const editOrderId = editState.orderId;
  const editOrderData = editState.orderData;

  // Customer & Location
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [isCustomerLocked, setIsCustomerLocked] = useState(false);
  const [isLocationLocked, setIsLocationLocked] = useState(false);

  // Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [deliveryDate, setDeliveryDate] = useState<Date | null>(null);
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState<string | null>(null);

  // Mobile Cart Drawer
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // AI Highlight State - tracks which fields were filled by AI
  const [aiHighlightedFields, setAiHighlightedFields] = useState<Set<string>>(new Set());

  // Additional order details for AI parsing
  const [additionalDetails, setAdditionalDetails] = useState<{
    deliveryInstructions?: string;
    headCount?: number;
    receiverName?: string;
    contactNumber?: string;
  }>({});

  // Order Success Modal State
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState("");

  // Enable POS mode (collapsed sidebar) on mount, disable on unmount
  useEffect(() => {
    setPOSMode(true);
    return () => setPOSMode(false);
  }, [setPOSMode]);

  // Clear AI highlights after 3 seconds
  useEffect(() => {
    if (aiHighlightedFields.size > 0) {
      const timer = setTimeout(() => {
        setAiHighlightedFields(new Set());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [aiHighlightedFields]);

  // Hydrate POS with order data when in edit mode
  useEffect(() => {
    if (isEditMode && editOrderData) {
      // Find matching customer in POS data
      const matchingCustomer = posCustomers.find(
        c => c.name === editOrderData.customer.name || c.email === editOrderData.customer.email
      );
      
      if (matchingCustomer) {
        setSelectedCustomerId(matchingCustomer.id);
        setIsCustomerLocked(true);
        
        // Find matching location
        if (editOrderData.locationId) {
          const matchingLocation = matchingCustomer.locations.find(
            l => l.id === editOrderData.locationId || l.name === editOrderData.locationName
          );
          if (matchingLocation) {
            setSelectedLocationId(matchingLocation.id);
            setIsLocationLocked(true);
          }
        }
      }

      // Set order type
      setOrderType(editOrderData.orderType as 'Delivery' | 'Pickup');
      
      // Set delivery date and time
      setDeliveryDate(new Date(editOrderData.deliveryDate));
      setDeliveryTimeSlot(`${editOrderData.deliveryTimeStart} - ${editOrderData.deliveryTimeEnd}`);

      // Convert order items to cart items
      if (editOrderData.items && editOrderData.items.length > 0) {
        const convertedItems: CartItem[] = editOrderData.items.map((item, index) => ({
          id: `edit-${index}-${Date.now()}`,
          product: {
            id: `product-${index}`,
            name: item.name,
            description: '',
            price: item.price,
            image: '',
            categoryId: '',
            subCategoryId: '',
            isVeg: true,
            isTaxable: item.isTaxable,
            modifiers: [],
          },
          quantity: item.quantity,
          selectedModifiers: (item.modifiers || []).map((mod, i) => ({
            id: `mod-${i}`,
            name: mod,
            price: 0,
            type: 'addon' as const,
          })),
          totalPrice: item.price * item.quantity,
        }));
        setCartItems(convertedItems);
      }

      toast({
        title: "Edit Mode",
        description: `Editing order ${editOrderId}`,
      });
    }
  }, [isEditMode, editOrderData, editOrderId, toast]);

  const isMenuLocked = !selectedCustomerId || !selectedLocationId;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = useCallback((item: Omit<CartItem, 'id'>) => {
    const newItem: CartItem = {
      ...item,
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setCartItems(prev => [...prev, newItem]);
    toast({
      title: "Added to cart",
      description: `${item.product.name} x${item.quantity}`,
    });
  }, [toast]);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      const newQuantity = item.quantity + delta;
      if (newQuantity < 1) return item;
      
      // Recalculate price based on new quantity
      const unitPrice = item.totalPrice / item.quantity;
      return {
        ...item,
        quantity: newQuantity,
        totalPrice: unitPrice * newQuantity,
      };
    }));
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const handleUnlockCustomer = useCallback(() => {
    setIsCustomerLocked(false);
  }, []);

  const handleUnlockLocation = useCallback(() => {
    setIsLocationLocked(false);
  }, []);

  const handleSaveOrder = () => {
    if (isEditMode) {
      toast({
        title: "Order Updated",
        description: `Order ${editOrderId} has been updated successfully.`,
      });
      // Navigate to order details page
      navigate(`/orders/${editOrderId}`);
    } else {
      // Generate a mock order ID
      const newOrderId = `ORD-${Date.now().toString().slice(-6)}`;
      setSuccessOrderId(newOrderId);
      setShowSuccessModal(true);
    }
  };

  const handleGoToOrderDetails = () => {
    setShowSuccessModal(false);
    navigate('/orders/ORD-003');
  };

  const handlePlaceNewOrder = () => {
    setShowSuccessModal(false);
    handleClearAll();
  };

  const handleCancelEdit = () => {
    navigate("/orders");
  };

  // Handle AI parsed order data
  const handleAIParse = useCallback((data: ParsedOrderData) => {
    // Track highlighted fields
    setAiHighlightedFields(new Set(data.highlightedFields));

    // Update customer & location
    if (data.customerId) {
      setSelectedCustomerId(data.customerId);
    }
    if (data.locationId) {
      setSelectedLocationId(data.locationId);
    }

    // Update order type
    if (data.orderType) {
      setOrderType(data.orderType);
    }

    // Update delivery date & time
    if (data.deliveryDate) {
      setDeliveryDate(data.deliveryDate);
    }
    if (data.deliveryTimeSlot) {
      setDeliveryTimeSlot(data.deliveryTimeSlot);
    }

    // Add cart items
    if (data.cartItems && data.cartItems.length > 0) {
      const newItems: CartItem[] = data.cartItems.map((item) => ({
        ...item,
        id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      }));
      setCartItems(prev => [...prev, ...newItems]);
    }

    // Update additional details
    if (data.additionalDetails) {
      setAdditionalDetails(prev => ({
        ...prev,
        ...data.additionalDetails,
      }));
    }
  }, []);

  // Clear all POS data
  const handleClearAll = useCallback(() => {
    setSelectedCustomerId(null);
    setSelectedLocationId(null);
    setIsCustomerLocked(false);
    setIsLocationLocked(false);
    setCartItems([]);
    setOrderType('Delivery');
    setDeliveryDate(null);
    setDeliveryTimeSlot(null);
    setAdditionalDetails({});
    setAiHighlightedFields(new Set());
  }, []);

  return (
    <div className="h-[calc(100vh-56px)] flex flex-col lg:flex-row w-full">
      {/* Left Column - Menu Selection (65% on desktop) */}
      <div className="flex-1 min-w-0 flex flex-col bg-background overflow-hidden">
        {/* POS Header with AI Email Parser */}
        <div className="flex items-center justify-between px-4 py-2 border-b bg-card">
          <h1 className="text-lg font-semibold text-foreground">Point of Sale</h1>
          <AIOrderParserDrawer 
            onParseComplete={handleAIParse}
            onClearAll={handleClearAll}
          />
        </div>

        {/* Customer & Location Selection */}
        <CustomerSelector
          selectedCustomerId={selectedCustomerId}
          selectedLocationId={selectedLocationId}
          onCustomerChange={setSelectedCustomerId}
          onLocationChange={setSelectedLocationId}
          isCustomerLocked={isCustomerLocked}
          isLocationLocked={isLocationLocked}
          onUnlockCustomer={handleUnlockCustomer}
          onUnlockLocation={handleUnlockLocation}
          highlightCustomer={aiHighlightedFields.has('customer')}
          highlightLocation={aiHighlightedFields.has('location')}
        />

        {/* Product Area */}
        <ProductGrid
          isLocked={isMenuLocked}
          onProductClick={handleProductClick}
        />
      </div>

      {/* Right Column - Order Summary (35% on desktop, drawer on mobile) */}
      {!isMobile && (
        <div className="hidden lg:flex lg:flex-col lg:w-[400px] lg:min-w-[360px] lg:max-w-[400px] border-l border-border bg-card flex-shrink-0">
          <OrderCart
            items={cartItems}
            orderType={orderType}
            deliveryDate={deliveryDate}
            deliveryTimeSlot={deliveryTimeSlot}
            customerId={selectedCustomerId}
            onOrderTypeChange={setOrderType}
            onDeliveryDateChange={setDeliveryDate}
            onDeliveryTimeSlotChange={setDeliveryTimeSlot}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onSaveOrder={handleSaveOrder}
            isEditMode={isEditMode}
            editOrderId={editOrderId}
            editOrderData={editOrderData}
            onCancelEdit={handleCancelEdit}
            aiHighlightedFields={aiHighlightedFields}
            additionalDetails={additionalDetails}
            onAdditionalDetailsChange={setAdditionalDetails}
          />
        </div>
      )}

      {/* Mobile Cart FAB & Drawer */}
      {isMobile && (
        <>
          <CartFAB itemCount={itemCount} onClick={() => setIsCartDrawerOpen(true)} />
          <CartDrawer
            isOpen={isCartDrawerOpen}
            onOpenChange={setIsCartDrawerOpen}
            items={cartItems}
            itemCount={itemCount}
            orderType={orderType}
            deliveryDate={deliveryDate}
            deliveryTimeSlot={deliveryTimeSlot}
            customerId={selectedCustomerId}
            onOrderTypeChange={setOrderType}
            onDeliveryDateChange={setDeliveryDate}
            onDeliveryTimeSlotChange={setDeliveryTimeSlot}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onSaveOrder={handleSaveOrder}
          />
        </>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Order Success Modal */}
      <OrderSuccessModal
        isOpen={showSuccessModal}
        orderId={successOrderId}
        onGoToOrderDetails={handleGoToOrderDetails}
        onPlaceNewOrder={handlePlaceNewOrder}
      />
    </div>
  );
};

// Main POS component wraps content in DashboardLayout
const POS = () => {
  return (
    <DashboardLayout>
      <POSContent />
    </DashboardLayout>
  );
};

export default POS;
