import { Home, ShoppingCart, Package, Settings, LayoutDashboard, Gauge, LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  children?: NavItem[];
}

export interface UserInfo {
  name: string;
  role: string;
  avatar?: string;
}

export const layoutConfig = {
  brand: {
    name: "Alonti Catering",
    logo: "/src/assets/alonti-logo.ico",
  },
  user: {
    name: "Amit Chandrakar",
    role: "Administrator",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  } as UserInfo,
  navigation: [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: Home,
      children: [
        { label: "Private Dashboard", path: "/", icon: LayoutDashboard },
        { label: "Advance Dashboard", path: "/dashboard/advance", icon: Gauge },
      ],
    },
    { label: "POS", path: "/pos", icon: ShoppingCart },
    { label: "Orders", path: "/orders", icon: Package },
    { label: "Settings", path: "/settings", icon: Settings },
  ] as NavItem[],
  quickActions: [
    { label: "Add Customer", action: "add-customer" },
    { label: "Place Order", action: "place-order" },
    { label: "Reports", action: "reports" },
    { label: "Create Ticket", action: "create-ticket" },
  ],
  searchCategories: [
    { label: "Customer Search", type: "customer" },
    { label: "Order Search", type: "order" },
    { label: "Product Search", type: "product" },
    { label: "Invoice Search", type: "invoice" },
  ],
  breakpoints: {
    mobile: 768,
    tablet: 1024,
    desktop: 1280,
  },
  sidebar: {
    expandedWidth: 256,
    collapsedWidth: 72,
    mobileBreakpoint: 1024,
  },
  header: {
    height: 64,
  },
  content: {
    padding: {
      mobile: 16,
      tablet: 24,
      desktop: 32,
    },
  },
} as const;

export type LayoutConfig = typeof layoutConfig;
