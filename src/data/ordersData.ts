// Orders mock data with comprehensive fields - Catering Food Items

export type OrderStatus = "Pending" | "Processing" | "Completed" | "Cancelled";
export type OrderType = "Pickup" | "Delivery";
export type PaymentMethod = "Credit Card" | "Cash" | "Bank Transfer" | "PayPal";
export type ShippingMethod = "Standard" | "Express" | "Same Day" | "Pickup";

export interface Customer {
  id: string;
  name: string;
  company: string;
  avatar: string;
  email: string;
  phone?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  modifiers?: string[];
  isTaxable: boolean;
}

export interface OrderDetails {
  receiverName?: string;
  contactNumber?: string;
  poCostCenter?: string;
  closestAlonti?: string;
  salesArea?: string;
  deliveryInstructions?: string;
  headCount?: number;
  noPaperProducts?: boolean;
  contactlessDelivery?: boolean;
  optIntoRewards?: boolean;
  gratuity?: number;
  creditAdjustment?: number;
}

export interface Order {
  id: string;
  customer: Customer;
  locationId?: string;
  locationName?: string;
  deliveryDate: Date;
  deliveryTimeStart: string;
  deliveryTimeEnd: string;
  deliveryAddress: string;
  status: OrderStatus;
  total: number;
  taxableTotal: number;
  nonTaxableTotal: number;
  salesTax: number;
  deliveryFee: number;
  discount: number;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  shippingMethod: ShippingMethod;
  products: string[];
  items: OrderItem[];
  details: OrderDetails;
}

export const customers: Customer[] = [
  { id: "cust-001", name: "John Doe", company: "Tech Solutions Inc.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John", email: "john@techsolutions.com", phone: "+1 555-0101" },
  { id: "cust-002", name: "Sarah Smith", company: "Creative Agency", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah", email: "sarah@creative.com", phone: "+1 555-0102" },
  { id: "cust-003", name: "Mike Johnson", company: "Global Trade Ltd.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike", email: "mike@globaltrade.com", phone: "+1 555-0103" },
  { id: "cust-004", name: "Emily Brown", company: "Retail Masters", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily", email: "emily@retailmasters.com", phone: "+1 555-0104" },
  { id: "cust-005", name: "Alex Wilson", company: "Startup Hub", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex", email: "alex@startuphub.com", phone: "+1 555-0105" },
  { id: "cust-006", name: "Lisa Chen", company: "Design Studio", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa", email: "lisa@designstudio.com", phone: "+1 555-0106" },
  { id: "cust-007", name: "Tom Harris", company: "Manufacturing Co.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom", email: "tom@manufacturing.com", phone: "+1 555-0107" },
  { id: "cust-008", name: "Anna Davis", company: "Food Services", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anna", email: "anna@foodservices.com", phone: "+1 555-0108" },
  { id: "cust-009", name: "James Lee", company: "Logistics Plus", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James", email: "james@logisticsplus.com", phone: "+1 555-0109" },
  { id: "cust-010", name: "Maria Garcia", company: "Health & Wellness", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria", email: "maria@healthwellness.com", phone: "+1 555-0110" },
];

// Food item price map for catering
const foodPriceMap: Record<string, number> = {
  "Caesar Salad": 12.99,
  "Greek Salad": 11.99,
  "Tomato Basil Soup": 8.99,
  "Chicken Noodle Soup": 9.99,
  "Spaghetti Carbonara": 16.99,
  "Penne Arrabbiata": 14.99,
  "Fettuccine Alfredo": 15.99,
  "Grilled Ribeye Steak": 32.99,
  "Grilled Salmon": 26.99,
  "BBQ Chicken": 18.99,
  "Vegetable Biryani": 14.99,
  "Chicken Fried Rice": 13.99,
  "Margherita Pizza": 14.99,
  "Pepperoni Pizza": 16.99,
  "Veggie Supreme Pizza": 15.99,
  "Chicken Alfredo Pasta": 17.99,
  "Lasagna": 18.99,
  "Garlic Bread": 6.99,
  "Bruschetta": 8.99,
  "Caprese Salad": 10.99,
  "Tiramisu": 9.99,
  "Cheesecake": 8.99,
  "Chocolate Lava Cake": 9.99,
  "New York Cheesecake": 8.99,
  "Spring Rolls": 7.99,
  "Chicken Wings": 12.99,
  "Mozzarella Sticks": 9.99,
  "Stuffed Mushrooms": 11.99,
  "Grilled Chicken Breast": 19.99,
  "Beef Tenderloin": 34.99,
  "Shrimp Scampi": 24.99,
  "Lobster Tail": 44.99,
  "Vegetable Stir Fry": 13.99,
  "Pad Thai": 15.99,
  "Chicken Tikka Masala": 17.99,
  "Butter Chicken": 18.99,
  "Fish Tacos": 14.99,
  "Beef Burrito Bowl": 13.99,
  "Chicken Quesadilla": 12.99,
  "House Salad": 9.99,
  "Soup of the Day": 7.99,
  "Mixed Fruit Platter": 24.99,
  "Cheese & Cracker Platter": 29.99,
  "Vegetable Crudité": 19.99,
  "Sandwich Platter": 49.99,
  "Mini Quiche Assortment": 34.99,
  "Dessert Sampler": 39.99,
};

// Helper function to generate order items from product names with food modifiers
function generateOrderItems(products: { name: string; quantity?: number; modifiers?: string[] }[], isTaxable = true): OrderItem[] {
  return products.map((p, i) => ({
    id: `item-${i + 1}`,
    name: p.name,
    quantity: p.quantity || 1,
    price: foodPriceMap[p.name] || 15.99,
    modifiers: p.modifiers || [],
    isTaxable,
  }));
}

// Helper function to calculate order totals
function calculateOrderTotals(items: OrderItem[], orderType: OrderType): { taxableTotal: number; nonTaxableTotal: number; salesTax: number; deliveryFee: number; total: number } {
  const taxableTotal = items.filter(i => i.isTaxable).reduce((sum, i) => sum + i.price * i.quantity, 0);
  const nonTaxableTotal = items.filter(i => !i.isTaxable).reduce((sum, i) => sum + i.price * i.quantity, 0);
  const salesTax = taxableTotal * 0.0825;
  const deliveryFee = orderType === "Delivery" ? 9.99 : 0;
  const total = taxableTotal + nonTaxableTotal + salesTax + deliveryFee;
  return { taxableTotal, nonTaxableTotal, salesTax, deliveryFee, total };
}

export const orders: Order[] = [
  {
    id: "ORD-001",
    customer: customers[0],
    locationId: "loc-001",
    locationName: "Home Office",
    deliveryDate: new Date(2026, 0, 12),
    deliveryTimeStart: "11:00 AM",
    deliveryTimeEnd: "11:30 AM",
    deliveryAddress: "123 Main Street, New York, NY 10001",
    status: "Completed",
    total: 234.50,
    taxableTotal: 179.98,
    nonTaxableTotal: 0,
    salesTax: 14.85,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Credit Card",
    shippingMethod: "Express",
    products: ["Caesar Salad", "Spaghetti Carbonara"],
    items: generateOrderItems([
      { name: "Caesar Salad", quantity: 2, modifiers: ["Large", "Extra Parmesan"] },
      { name: "Spaghetti Carbonara", quantity: 3, modifiers: ["Extra Bacon"] },
    ]),
    details: {
      receiverName: "John Doe",
      contactNumber: "+1 555-0101",
      headCount: 10,
      noPaperProducts: false,
      contactlessDelivery: true,
      optIntoRewards: true,
    },
  },
  {
    id: "ORD-002",
    customer: customers[1],
    locationId: "loc-003",
    locationName: "Downtown Office",
    deliveryDate: new Date(2026, 0, 12),
    deliveryTimeStart: "12:00 PM",
    deliveryTimeEnd: "12:30 PM",
    deliveryAddress: "456 Oak Avenue, Brooklyn, NY 11201",
    status: "Processing",
    total: 567.00,
    taxableTotal: 379.98,
    nonTaxableTotal: 0,
    salesTax: 31.35,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "PayPal",
    shippingMethod: "Standard",
    products: ["Margherita Pizza", "Pepperoni Pizza", "Garlic Bread"],
    items: generateOrderItems([
      { name: "Margherita Pizza", quantity: 4, modifiers: ["Large", "Extra Cheese"] },
      { name: "Pepperoni Pizza", quantity: 3, modifiers: ["Medium"] },
      { name: "Garlic Bread", quantity: 5 },
    ]),
    details: {
      receiverName: "Sarah Smith",
      contactNumber: "+1 555-0102",
      poCostCenter: "CC-5432",
      salesArea: "Northeast",
      headCount: 25,
      deliveryInstructions: "Please call when arriving at the lobby. Use service elevator.",
    },
  },
  {
    id: "ORD-003",
    customer: customers[2],
    deliveryDate: new Date(2026, 0, 11),
    deliveryTimeStart: "1:00 PM",
    deliveryTimeEnd: "1:30 PM",
    deliveryAddress: "789 Pine Road, Queens, NY 11375",
    status: "Pending",
    total: 123.75,
    taxableTotal: 149.99,
    nonTaxableTotal: 0,
    salesTax: 12.37,
    deliveryFee: 0,
    discount: 38.61,
    orderType: "Pickup",
    paymentMethod: "Cash",
    shippingMethod: "Pickup",
    products: ["Grilled Salmon", "Greek Salad"],
    items: generateOrderItems([
      { name: "Grilled Salmon", quantity: 2, modifiers: ["Lemon Butter Sauce"] },
      { name: "Greek Salad", quantity: 2, modifiers: ["Extra Feta"] },
    ]),
    details: {
      receiverName: "Mike Johnson",
      contactNumber: "+1 555-0103",
      closestAlonti: "Queens Location",
    },
  },
  {
    id: "ORD-004",
    customer: customers[3],
    locationId: "loc-008",
    locationName: "Beach House",
    deliveryDate: new Date(2026, 0, 11),
    deliveryTimeStart: "11:30 AM",
    deliveryTimeEnd: "12:00 PM",
    deliveryAddress: "321 Elm Street, Manhattan, NY 10022",
    status: "Completed",
    total: 890.25,
    taxableTotal: 549.97,
    nonTaxableTotal: 39.97,
    salesTax: 45.37,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Bank Transfer",
    shippingMethod: "Same Day",
    products: ["Lasagna", "Tiramisu", "Chicken Wings"],
    items: generateOrderItems([
      { name: "Lasagna", quantity: 8, modifiers: ["Extra Meat", "Extra Cheese"] },
      { name: "Tiramisu", quantity: 4 },
      { name: "Chicken Wings", quantity: 6, modifiers: ["BBQ Sauce", "Ranch Dressing"] },
    ]),
    details: {
      receiverName: "Emily Brown",
      contactNumber: "+1 555-0104",
      headCount: 50,
      gratuity: 50,
      noPaperProducts: true,
      contactlessDelivery: false,
      optIntoRewards: true,
      deliveryInstructions: "Large catering order. Please use service elevator.",
    },
  },
  {
    id: "ORD-005",
    customer: customers[4],
    deliveryDate: new Date(2026, 0, 10),
    deliveryTimeStart: "12:30 PM",
    deliveryTimeEnd: "1:00 PM",
    deliveryAddress: "654 Maple Drive, Bronx, NY 10451",
    status: "Processing",
    total: 345.00,
    taxableTotal: 268.98,
    nonTaxableTotal: 0,
    salesTax: 22.19,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Credit Card",
    shippingMethod: "Standard",
    products: ["Butter Chicken", "Vegetable Biryani", "Garlic Bread"],
    items: generateOrderItems([
      { name: "Butter Chicken", quantity: 5, modifiers: ["Medium Spice", "Extra Rice"] },
      { name: "Vegetable Biryani", quantity: 4, modifiers: ["Large"] },
      { name: "Garlic Bread", quantity: 6 },
    ]),
    details: {
      receiverName: "Alex Wilson",
      contactNumber: "+1 555-0105",
      salesArea: "Bronx",
    },
  },
  {
    id: "ORD-006",
    customer: customers[5],
    deliveryDate: new Date(2026, 0, 10),
    deliveryTimeStart: "2:00 PM",
    deliveryTimeEnd: "2:30 PM",
    deliveryAddress: "987 Cedar Lane, Staten Island, NY 10301",
    status: "Completed",
    total: 678.50,
    taxableTotal: 529.98,
    nonTaxableTotal: 0,
    salesTax: 43.72,
    deliveryFee: 0,
    discount: 0,
    orderType: "Pickup",
    paymentMethod: "Credit Card",
    shippingMethod: "Pickup",
    products: ["Grilled Ribeye Steak", "Caesar Salad", "Cheesecake"],
    items: generateOrderItems([
      { name: "Grilled Ribeye Steak", quantity: 6, modifiers: ["Medium Rare", "Herb Butter"] },
      { name: "Caesar Salad", quantity: 6, modifiers: ["Large"] },
      { name: "Cheesecake", quantity: 6 },
    ]),
    details: {
      closestAlonti: "Staten Island Location",
      optIntoRewards: true,
    },
  },
  {
    id: "ORD-007",
    customer: customers[6],
    locationId: "loc-015",
    locationName: "Lake House",
    deliveryDate: new Date(2026, 0, 9),
    deliveryTimeStart: "11:00 AM",
    deliveryTimeEnd: "11:30 AM",
    deliveryAddress: "147 Birch Boulevard, Jersey City, NJ 07302",
    status: "Pending",
    total: 432.00,
    taxableTotal: 329.98,
    nonTaxableTotal: 0,
    salesTax: 27.22,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "PayPal",
    shippingMethod: "Express",
    products: ["Sandwich Platter", "Mixed Fruit Platter"],
    items: generateOrderItems([
      { name: "Sandwich Platter", quantity: 3, modifiers: ["Assorted Meats", "Vegetarian Options"] },
      { name: "Mixed Fruit Platter", quantity: 2, modifiers: ["Seasonal Selection"] },
    ]),
    details: {
      receiverName: "Tom Harris",
      contactNumber: "+1 555-0107",
      poCostCenter: "CC-7890",
      headCount: 30,
    },
  },
  {
    id: "ORD-008",
    customer: customers[7],
    locationId: "loc-017",
    locationName: "Law Office",
    deliveryDate: new Date(2026, 0, 9),
    deliveryTimeStart: "12:00 PM",
    deliveryTimeEnd: "12:30 PM",
    deliveryAddress: "258 Walnut Way, Hoboken, NJ 07030",
    status: "Completed",
    total: 199.99,
    taxableTotal: 159.99,
    nonTaxableTotal: 0,
    salesTax: 13.20,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Cash",
    shippingMethod: "Standard",
    products: ["Tomato Basil Soup", "Bruschetta"],
    items: generateOrderItems([
      { name: "Tomato Basil Soup", quantity: 8, modifiers: ["Extra Croutons"] },
      { name: "Bruschetta", quantity: 6, modifiers: ["Extra Basil"] },
    ]),
    details: {
      receiverName: "Anna Davis",
      contactNumber: "+1 555-0108",
    },
  },
  {
    id: "ORD-009",
    customer: customers[8],
    deliveryDate: new Date(2026, 0, 8),
    deliveryTimeStart: "1:00 PM",
    deliveryTimeEnd: "1:30 PM",
    deliveryAddress: "369 Spruce Street, Newark, NJ 07102",
    status: "Cancelled",
    total: 756.25,
    taxableTotal: 539.97,
    nonTaxableTotal: 0,
    salesTax: 44.55,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Bank Transfer",
    shippingMethod: "Same Day",
    products: ["Beef Tenderloin", "Shrimp Scampi", "Caprese Salad"],
    items: generateOrderItems([
      { name: "Beef Tenderloin", quantity: 5, modifiers: ["Medium Well", "Red Wine Reduction"] },
      { name: "Shrimp Scampi", quantity: 4, modifiers: ["Extra Garlic"] },
      { name: "Caprese Salad", quantity: 5, modifiers: ["Fresh Mozzarella"] },
    ]),
    details: {
      receiverName: "James Lee",
      contactNumber: "+1 555-0109",
      creditAdjustment: -25,
    },
  },
  {
    id: "ORD-010",
    customer: customers[9],
    deliveryDate: new Date(2026, 0, 8),
    deliveryTimeStart: "11:30 AM",
    deliveryTimeEnd: "12:00 PM",
    deliveryAddress: "741 Ash Avenue, Yonkers, NY 10701",
    status: "Processing",
    total: 523.50,
    taxableTotal: 379.98,
    nonTaxableTotal: 0,
    salesTax: 31.35,
    deliveryFee: 0,
    discount: 0,
    orderType: "Pickup",
    paymentMethod: "Credit Card",
    shippingMethod: "Pickup",
    products: ["Pad Thai", "Spring Rolls", "Chicken Tikka Masala"],
    items: generateOrderItems([
      { name: "Pad Thai", quantity: 6, modifiers: ["Extra Shrimp", "Mild Spice"] },
      { name: "Spring Rolls", quantity: 10 },
      { name: "Chicken Tikka Masala", quantity: 4, modifiers: ["Medium Spice", "Extra Naan"] },
    ]),
    details: {
      closestAlonti: "Yonkers Location",
      headCount: 20,
      noPaperProducts: true,
    },
  },
  {
    id: "ORD-011",
    customer: customers[0],
    locationId: "loc-002",
    locationName: "TechCorp HQ",
    deliveryDate: new Date(2026, 0, 7),
    deliveryTimeStart: "12:00 PM",
    deliveryTimeEnd: "12:30 PM",
    deliveryAddress: "123 Main Street, New York, NY 10001",
    status: "Completed",
    total: 1234.00,
    taxableTotal: 929.96,
    nonTaxableTotal: 39.96,
    salesTax: 76.72,
    deliveryFee: 9.99,
    discount: 0,
    orderType: "Delivery",
    paymentMethod: "Credit Card",
    shippingMethod: "Express",
    products: ["Cheese & Cracker Platter", "Mini Quiche Assortment", "Dessert Sampler", "House Salad"],
    items: generateOrderItems([
      { name: "Cheese & Cracker Platter", quantity: 4, modifiers: ["Premium Selection"] },
      { name: "Mini Quiche Assortment", quantity: 6, modifiers: ["Assorted Flavors"] },
      { name: "Dessert Sampler", quantity: 4 },
      { name: "House Salad", quantity: 10, modifiers: ["Ranch Dressing on Side"] },
    ]),
    details: {
      receiverName: "John Doe",
      contactNumber: "+1 555-0101",
      poCostCenter: "CC-1234",
      salesArea: "Manhattan",
      headCount: 75,
      gratuity: 100,
      noPaperProducts: false,
      contactlessDelivery: true,
      optIntoRewards: true,
      deliveryInstructions: "Large corporate catering order. Please use service elevator. Contact reception upon arrival.",
    },
  },
  {
    id: "ORD-012",
    customer: customers[1],
    deliveryDate: new Date(2026, 0, 7),
    deliveryTimeStart: "1:00 PM",
    deliveryTimeEnd: "1:30 PM",
    deliveryAddress: "456 Oak Avenue, Brooklyn, NY 11201",
    status: "Cancelled",
    total: 89.99,
    taxableTotal: 69.99,
    nonTaxableTotal: 0,
    salesTax: 5.77,
    deliveryFee: 0,
    discount: 0,
    orderType: "Pickup",
    paymentMethod: "Cash",
    shippingMethod: "Pickup",
    products: ["Fish Tacos", "Beef Burrito Bowl"],
    items: generateOrderItems([
      { name: "Fish Tacos", quantity: 3, modifiers: ["Spicy Salsa"] },
      { name: "Beef Burrito Bowl", quantity: 2, modifiers: ["Extra Guacamole"] },
    ]),
    details: {},
  },
];

export const statusOptions: OrderStatus[] = ["Pending", "Processing", "Completed", "Cancelled"];
export const paymentMethods: PaymentMethod[] = ["Credit Card", "Cash", "Bank Transfer", "PayPal"];
export const shippingMethods: ShippingMethod[] = ["Standard", "Express", "Same Day", "Pickup"];
