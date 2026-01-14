import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  FileText, 
  Settings, 
  BarChart3, 
  Truck,
  CreditCard,
  Calendar,
  MessageSquare,
  HelpCircle,
  Megaphone,
  Sparkles,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface MenuSection {
  title: string;
  items: {
    label: string;
    path: string;
    icon: React.ElementType;
    description: string;
    badge?: string;
  }[];
}

const menuSections: MenuSection[] = [
  {
    title: "Dashboard & Analytics",
    items: [
      { label: "Advance Dashboard", path: "/dashboard/advance", icon: LayoutDashboard, description: "View detailed analytics and KPIs" },
      { label: "Reports", path: "/reports", icon: BarChart3, description: "Generate and view reports" },
    ]
  },
  {
    title: "Sales & Orders",
    items: [
      { label: "Point of Sale", path: "/pos", icon: ShoppingCart, description: "Process walk-in orders", badge: "Active" },
      { label: "Orders", path: "/orders", icon: Package, description: "Manage all orders" },
      { label: "Invoices", path: "/invoices", icon: FileText, description: "View and manage invoices" },
      { label: "Payments", path: "/payments", icon: CreditCard, description: "Track payments" },
    ]
  },
  {
    title: "Customers & CRM",
    items: [
      { label: "Customers", path: "/customers", icon: Users, description: "Manage customer database" },
      { label: "Messages", path: "/messages", icon: MessageSquare, description: "Customer communications" },
    ]
  },
  {
    title: "Operations",
    items: [
      { label: "Delivery", path: "/delivery", icon: Truck, description: "Delivery management" },
      { label: "Calendar", path: "/calendar", icon: Calendar, description: "Scheduling and events" },
    ]
  },
  {
    title: "Support & Settings",
    items: [
      { label: "Help Center", path: "/help", icon: HelpCircle, description: "Documentation and FAQs" },
      { label: "Settings", path: "/settings", icon: Settings, description: "System configuration" },
    ]
  }
];

// Updates/What's New data
const updates = [
  {
    id: 1,
    title: "New POS Features Released",
    description: "Quick order templates, split payments, and customer lookup improvements.",
    date: "Jan 10, 2026",
    type: "feature",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Delivery Tracking Update",
    description: "Real-time GPS tracking now available for all delivery orders.",
    date: "Jan 8, 2026",
    type: "update",
    icon: Truck,
  },
  {
    id: 3,
    title: "New Reporting Dashboard",
    description: "Enhanced analytics with customizable date ranges and export options.",
    date: "Jan 5, 2026",
    type: "feature",
    icon: BarChart3,
  },
  {
    id: 4,
    title: "Holiday Hours Reminder",
    description: "Don't forget to update your operating hours for the upcoming holidays.",
    date: "Jan 3, 2026",
    type: "announcement",
    icon: Megaphone,
  },
];

const PrivateDashboard = () => {
  return (
    <DashboardLayout>
      <div className="p-4 md:p-6 lg:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">
            Welcome to Alonti Catering
          </h1>
          <p className="mt-1 text-base text-muted-foreground">
            Quick access to all features and recent updates.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Menu Grid - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {menuSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-semibold text-foreground mb-3">
                  {section.title}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="group"
                      >
                        <Card className="h-full transition-all duration-200 hover:shadow-md hover:border-primary/30 group-hover:bg-accent/30">
                          <CardContent className="flex items-start gap-4 p-4">
                            <div className="rounded-lg bg-primary/10 p-2.5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className="text-sm font-medium text-foreground truncate">
                                  {item.label}
                                </h3>
                                {item.badge && (
                                  <span className="inline-flex items-center rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* What's New Panel - Takes 1 column */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                  <Megaphone className="h-5 w-5 text-primary" />
                  What's New
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {updates.map((update) => {
                  const UpdateIcon = update.icon;
                  return (
                    <div 
                      key={update.id}
                      className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                      <div className={cn(
                        "rounded-lg p-2 h-fit",
                        update.type === "feature" && "bg-primary/10 text-primary",
                        update.type === "update" && "bg-info/10 text-info",
                        update.type === "announcement" && "bg-warning/10 text-warning"
                      )}>
                        <UpdateIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground">
                          {update.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {update.description}
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {update.date}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PrivateDashboard;
