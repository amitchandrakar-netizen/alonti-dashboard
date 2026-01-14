// Generate 30 days of sales data
export const generateSalesData = () => {
  const data = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const baseValue = 15000 + Math.random() * 10000;
    const weekendFactor = [0, 6].includes(date.getDay()) ? 1.3 : 1;
    const value = Math.round(baseValue * weekendFactor);
    
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      sales: value,
      orders: Math.round(value / 150),
    });
  }
  
  return data;
};

export const salesData = generateSalesData();

export const kpiData = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$45,231",
    change: 12.5,
    trend: "up" as const,
    icon: "DollarSign",
    color: "primary",
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "1,234",
    change: 8.2,
    trend: "up" as const,
    icon: "ShoppingBag",
    color: "info",
  },
  {
    id: "customers",
    label: "Active Customers",
    value: "856",
    change: 15.3,
    trend: "up" as const,
    icon: "Users",
    color: "success",
  },
  {
    id: "conversion",
    label: "Conversion Rate",
    value: "3.2%",
    change: 2.1,
    trend: "down" as const,
    icon: "TrendingUp",
    color: "warning",
  },
];

export const recentOrders = [
  { id: "INV-001", customer: "John Doe", amount: "$234", status: "Completed" as const },
  { id: "INV-002", customer: "Sarah Smith", amount: "$567", status: "Processing" as const },
  { id: "INV-003", customer: "Mike Johnson", amount: "$123", status: "Pending" as const },
  { id: "INV-004", customer: "Emily Brown", amount: "$890", status: "Completed" as const },
  { id: "INV-005", customer: "Alex Wilson", amount: "$345", status: "Processing" as const },
];

export const topProducts = [
  { id: 1, name: "Mediterranean Platter", sales: 312, revenue: 7480, progress: 92 },
  { id: 2, name: "Grilled Chicken Combo", sales: 278, revenue: 5560, progress: 78 },
  { id: 3, name: "Caesar Salad Bowl", sales: 245, revenue: 4165, progress: 65 },
  { id: 4, name: "Beef Shawarma Wrap", sales: 198, revenue: 3564, progress: 52 },
  { id: 5, name: "Falafel Platter", sales: 156, revenue: 2808, progress: 40 },
];

export const customerInsights = [
  { name: "New", value: 45, color: "hsl(24, 89%, 56%)" },
  { name: "Returning", value: 35, color: "hsl(160, 84%, 39%)" },
  { name: "Inactive", value: 20, color: "hsl(220, 9%, 46%)" },
];

export const inventoryAlerts = [
  { id: 1, product: "Wireless Mouse", stock: 5, status: "critical" as const },
  { id: 2, product: "Keyboard", stock: 3, status: "critical" as const },
  { id: 3, product: "Monitor Stand", stock: 8, status: "warning" as const },
  { id: 4, product: "Desk Lamp", stock: 2, status: "critical" as const },
];
