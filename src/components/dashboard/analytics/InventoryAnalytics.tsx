import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { AlertTriangle, Package, TrendingUp, Archive, RefreshCw } from "lucide-react";

const inventoryByCategory = [
  { category: "Appetizers", inStock: 850, lowStock: 45, outOfStock: 12 },
  { category: "Entrees", inStock: 620, lowStock: 38, outOfStock: 8 },
  { category: "Sides", inStock: 480, lowStock: 25, outOfStock: 5 },
  { category: "Desserts", inStock: 320, lowStock: 18, outOfStock: 3 },
  { category: "Beverages", inStock: 750, lowStock: 32, outOfStock: 10 },
];

const stockDistribution = [
  { name: "In Stock", value: 72, color: "hsl(160, 84%, 39%)" },
  { name: "Low Stock", value: 18, color: "hsl(38, 92%, 50%)" },
  { name: "Out of Stock", value: 10, color: "hsl(0, 84%, 60%)" },
];

const inventoryTrend = [
  { week: "Week 1", stockValue: 125000, turnover: 4.2 },
  { week: "Week 2", stockValue: 118000, turnover: 4.5 },
  { week: "Week 3", stockValue: 132000, turnover: 4.1 },
  { week: "Week 4", stockValue: 128000, turnover: 4.8 },
];

const lowStockAlerts = [
  { id: 1, product: "Grilled Chicken Breast", stock: 15, reorderPoint: 50, category: "Entrees", urgency: "critical" },
  { id: 2, product: "Caesar Salad Mix", stock: 22, reorderPoint: 40, category: "Sides", urgency: "critical" },
  { id: 3, product: "Chocolate Mousse", stock: 18, reorderPoint: 30, category: "Desserts", urgency: "warning" },
  { id: 4, product: "Fresh Orange Juice", stock: 25, reorderPoint: 45, category: "Beverages", urgency: "warning" },
  { id: 5, product: "Dinner Rolls", stock: 30, reorderPoint: 50, category: "Sides", urgency: "warning" },
  { id: 6, product: "Garlic Butter", stock: 12, reorderPoint: 35, category: "Appetizers", urgency: "critical" },
];

const stockGauges = [
  { category: "Appetizers", level: 85, status: "good" },
  { category: "Entrees", level: 62, status: "moderate" },
  { category: "Sides", level: 78, status: "good" },
  { category: "Desserts", level: 45, status: "low" },
  { category: "Beverages", level: 72, status: "good" },
];

export function InventoryAnalytics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "good": return "text-success";
      case "moderate": return "text-warning";
      case "low": return "text-error";
      default: return "text-muted-foreground";
    }
  };

  const getProgressColor = (level: number) => {
    if (level >= 70) return "bg-success";
    if (level >= 40) return "bg-warning";
    return "bg-error";
  };

  return (
    <div className="space-y-6">
      {/* Top Row - KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Total SKUs</div>
                <div className="text-2xl font-bold text-foreground">3,020</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-success/10 p-2">
                <Archive className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Stock Value</div>
                <div className="text-2xl font-bold text-foreground">$128K</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-warning/10 p-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Low Stock Items</div>
                <div className="text-2xl font-bold text-foreground">158</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-info/10 p-2">
                <RefreshCw className="h-5 w-5 text-info" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Turnover Rate</div>
                <div className="text-2xl font-bold text-foreground">4.5x</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row - Stock Levels & Distribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Stock Level Gauges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {stockGauges.map((item) => (
                <div key={item.category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{item.category}</span>
                    <span className={`text-sm font-semibold ${getStatusColor(item.status)}`}>
                      {item.level}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${getProgressColor(item.level)}`}
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Stock Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockDistribution}
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {stockDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`${value}%`, ""]}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => (
                      <span className="text-sm text-muted-foreground">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Third Row - Category Breakdown & Low Stock Alerts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Inventory by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={inventoryByCategory} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="category" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="inStock" name="In Stock" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} stackId="a" />
                  <Bar dataKey="lowStock" name="Low Stock" fill="hsl(38, 92%, 50%)" radius={[0, 0, 0, 0]} stackId="a" />
                  <Bar dataKey="outOfStock" name="Out of Stock" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[290px] overflow-y-auto scrollbar-thin">
              {lowStockAlerts.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between rounded-lg border p-3 ${
                    item.urgency === "critical"
                      ? "border-error/30 bg-error/5"
                      : "border-warning/30 bg-warning/5"
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">{item.product}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        Reorder at {item.reorderPoint}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-sm font-semibold ${
                        item.urgency === "critical" ? "text-error" : "text-warning"
                      }`}
                    >
                      {item.stock} left
                    </p>
                    <Badge
                      variant={item.urgency === "critical" ? "destructive" : "secondary"}
                      className="text-xs"
                    >
                      {item.urgency === "critical" ? "Critical" : "Warning"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
