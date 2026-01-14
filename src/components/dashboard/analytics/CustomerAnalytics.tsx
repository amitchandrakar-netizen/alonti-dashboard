import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, TrendingDown, Users, UserPlus, UserCheck, Clock } from "lucide-react";

const customerSegments = [
  { name: "New", value: 35, color: "hsl(24, 89%, 56%)" },
  { name: "Returning", value: 45, color: "hsl(160, 84%, 39%)" },
  { name: "Inactive", value: 20, color: "hsl(220, 9%, 46%)" },
];

const customerGrowth = [
  { month: "Jan", newCustomers: 120, returning: 280 },
  { month: "Feb", newCustomers: 145, returning: 310 },
  { month: "Mar", newCustomers: 132, returning: 295 },
  { month: "Apr", newCustomers: 168, returning: 340 },
  { month: "May", newCustomers: 185, returning: 380 },
  { month: "Jun", newCustomers: 210, returning: 420 },
];

const customersByOrderFrequency = [
  { frequency: "1 order", count: 450 },
  { frequency: "2-3 orders", count: 320 },
  { frequency: "4-6 orders", count: 180 },
  { frequency: "7-10 orders", count: 95 },
  { frequency: "10+ orders", count: 55 },
];

const topCustomers = [
  { id: 1, name: "Acme Corporation", orders: 45, revenue: 28500, trend: "up", avgOrder: 633 },
  { id: 2, name: "Tech Solutions Inc", orders: 38, revenue: 24200, trend: "up", avgOrder: 637 },
  { id: 3, name: "Global Events Ltd", orders: 32, revenue: 21800, trend: "down", avgOrder: 681 },
  { id: 4, name: "Premier Catering Co", orders: 28, revenue: 18900, trend: "up", avgOrder: 675 },
  { id: 5, name: "City Convention Center", orders: 25, revenue: 16500, trend: "up", avgOrder: 660 },
  { id: 6, name: "Sunrise Hotels Group", orders: 22, revenue: 14800, trend: "down", avgOrder: 673 },
  { id: 7, name: "Metro Event Planners", orders: 20, revenue: 13200, trend: "up", avgOrder: 660 },
  { id: 8, name: "Corporate Events Plus", orders: 18, revenue: 11500, trend: "up", avgOrder: 639 },
];

export function CustomerAnalytics() {
  return (
    <div className="space-y-6">
      {/* Top Row - KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Total Customers</div>
                <div className="text-2xl font-bold text-foreground">1,100</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-success/10 p-2">
                <UserPlus className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">New This Month</div>
                <div className="text-2xl font-bold text-foreground">210</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-info/10 p-2">
                <UserCheck className="h-5 w-5 text-info" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Repeat Rate</div>
                <div className="text-2xl font-bold text-foreground">68%</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-warning/10 p-2">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Avg Lifetime</div>
                <div className="text-2xl font-bold text-foreground">18 mo</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row - Donut Chart & Customer Growth */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Customer Segments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={customerSegments}
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {customerSegments.map((entry, index) => (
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

        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Customer Growth Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={customerGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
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
                  <Line
                    type="monotone"
                    dataKey="newCustomers"
                    name="New Customers"
                    stroke="hsl(24, 89%, 56%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(24, 89%, 56%)", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="returning"
                    name="Returning"
                    stroke="hsl(160, 84%, 39%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(160, 84%, 39%)", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Third Row - Order Frequency & Top Customers */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Customer by Order Frequency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={customersByOrderFrequency} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis 
                    type="number"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis 
                    type="category"
                    dataKey="frequency"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="hsl(24, 89%, 56%)" 
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-foreground">
              Top Customers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[320px] overflow-y-auto scrollbar-thin">
              {topCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-background/50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {customer.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.orders} orders</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">
                      ${customer.revenue.toLocaleString()}
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      {customer.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-success" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-error" />
                      )}
                      <span className="text-xs text-muted-foreground">
                        ${customer.avgOrder} avg
                      </span>
                    </div>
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
