import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KPICard } from "@/components/dashboard/KPICard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { TopProducts } from "@/components/dashboard/TopProducts";
import { CustomerInsights } from "@/components/dashboard/CustomerInsights";
import { InventoryStatus } from "@/components/dashboard/InventoryStatus";
import { SalesAnalytics } from "@/components/dashboard/analytics/SalesAnalytics";
import { CustomerAnalytics } from "@/components/dashboard/analytics/CustomerAnalytics";
import { InventoryAnalytics } from "@/components/dashboard/analytics/InventoryAnalytics";
import { SEOAnalytics } from "@/components/dashboard/analytics/SEOAnalytics";
import { kpiData } from "@/data/mockData";
import { useSearchParams } from "react-router-dom";

const AdvanceDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const handleTabChange = (value: string) => {
    setSearchParams({ tab: value });
  };

  const tabs = [
    { value: "overview", label: "Overview" },
    { value: "sales", label: "Sales" },
    { value: "customer", label: "Customer" },
    { value: "inventory", label: "Inventory" },
    { value: "seo", label: "SEO" },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full">
        {/* Sub-header with Tabs */}
        <div className="border-b border-border bg-card px-4 md:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="w-full justify-start rounded-none h-12 p-0 bg-transparent gap-0">
              {tabs.map((tab, index) => (
                <div key={tab.value} className="flex items-center h-full">
                  <TabsTrigger
                    value={tab.value}
                    className={`rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 h-full text-sm font-medium ${index === 0 ? 'pl-0 pr-4' : 'px-4'}`}
                  >
                    {tab.label}
                  </TabsTrigger>
                  {index < tabs.length - 1 && (
                    <div className="h-5 w-px bg-border mx-1" />
                  )}
                </div>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-0 space-y-6">
              {/* KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {kpiData.map((kpi) => (
                  <KPICard
                    key={kpi.id}
                    label={kpi.label}
                    value={kpi.value}
                    change={kpi.change}
                    trend={kpi.trend}
                    icon={kpi.icon}
                    color={kpi.color as "primary" | "info" | "success" | "warning"}
                  />
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid gap-6 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <SalesChart />
                </div>
                <div className="lg:col-span-2">
                  <RecentOrders />
                </div>
              </div>

              {/* Bottom Widgets */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <TopProducts />
                <CustomerInsights />
                <InventoryStatus />
              </div>
            </TabsContent>

            {/* Sales Tab */}
            <TabsContent value="sales" className="mt-0">
              <SalesAnalytics />
            </TabsContent>

            {/* Customer Tab */}
            <TabsContent value="customer" className="mt-0">
              <CustomerAnalytics />
            </TabsContent>

            {/* Inventory Tab */}
            <TabsContent value="inventory" className="mt-0">
              <InventoryAnalytics />
            </TabsContent>

            {/* SEO Tab */}
            <TabsContent value="seo" className="mt-0">
              <SEOAnalytics />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdvanceDashboard;
