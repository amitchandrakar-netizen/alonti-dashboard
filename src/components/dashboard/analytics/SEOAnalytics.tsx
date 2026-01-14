import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { TrendingUp, TrendingDown, Globe, Search, MousePointerClick, Monitor, Smartphone, Tablet } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const trafficTrend = [
  { date: "Jan", organic: 12500, paid: 3200, direct: 5800, referral: 2100 },
  { date: "Feb", organic: 14200, paid: 3800, direct: 6200, referral: 2400 },
  { date: "Mar", organic: 13800, paid: 4100, direct: 5900, referral: 2300 },
  { date: "Apr", organic: 16500, paid: 4500, direct: 6800, referral: 2800 },
  { date: "May", organic: 18200, paid: 5200, direct: 7200, referral: 3100 },
  { date: "Jun", organic: 21500, paid: 5800, direct: 8100, referral: 3500 },
];

const deviceBreakdown = [
  { name: "Desktop", value: 52, color: "hsl(24, 89%, 56%)" },
  { name: "Mobile", value: 38, color: "hsl(160, 84%, 39%)" },
  { name: "Tablet", value: 10, color: "hsl(217, 91%, 60%)" },
];

const keywordRankings = [
  { keyword: "catering services near me", position: 3, change: 2, volume: 12500, difficulty: "Medium" },
  { keyword: "corporate catering", position: 5, change: -1, volume: 8900, difficulty: "High" },
  { keyword: "event catering company", position: 2, change: 1, volume: 6700, difficulty: "Medium" },
  { keyword: "wedding catering services", position: 8, change: 3, volume: 15200, difficulty: "High" },
  { keyword: "office lunch catering", position: 4, change: 0, volume: 5400, difficulty: "Low" },
  { keyword: "best catering company", position: 6, change: 2, volume: 9800, difficulty: "High" },
  { keyword: "party catering services", position: 7, change: -2, volume: 7300, difficulty: "Medium" },
  { keyword: "catering for events", position: 1, change: 0, volume: 11000, difficulty: "Medium" },
];

const pagePerformance = [
  { page: "/menu", views: 45200, bounceRate: 32, avgTime: "2:45" },
  { page: "/about", views: 28500, bounceRate: 45, avgTime: "1:30" },
  { page: "/contact", views: 22100, bounceRate: 28, avgTime: "3:15" },
  { page: "/gallery", views: 18900, bounceRate: 38, avgTime: "4:20" },
  { page: "/services", views: 35600, bounceRate: 35, avgTime: "2:10" },
];

export function SEOAnalytics() {
  return (
    <div className="space-y-6">
      {/* Top Row - KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Organic Traffic</div>
                <div className="text-2xl font-bold text-foreground">21.5K</div>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="h-3 w-3" />
                  +18.1% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-success/10 p-2">
                <Search className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Keywords Ranked</div>
                <div className="text-2xl font-bold text-foreground">156</div>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="h-3 w-3" />
                  +12 new this month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-info/10 p-2">
                <MousePointerClick className="h-5 w-5 text-info" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Conversion Rate</div>
                <div className="text-2xl font-bold text-foreground">4.8%</div>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="h-3 w-3" />
                  +0.6% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-warning/10 p-2">
                <Monitor className="h-5 w-5 text-warning" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Avg. Position</div>
                <div className="text-2xl font-bold text-foreground">4.5</div>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="h-3 w-3" />
                  Improved by 1.2
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row - Traffic Trend & Device Breakdown */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Traffic Trend by Source
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis 
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [value.toLocaleString(), ""]}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="organic"
                    name="Organic"
                    stroke="hsl(24, 89%, 56%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(24, 89%, 56%)", r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="paid"
                    name="Paid"
                    stroke="hsl(160, 84%, 39%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(160, 84%, 39%)", r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="direct"
                    name="Direct"
                    stroke="hsl(217, 91%, 60%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(217, 91%, 60%)", r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="referral"
                    name="Referral"
                    stroke="hsl(38, 92%, 50%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(38, 92%, 50%)", r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Device Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceBreakdown}
                    cx="50%"
                    cy="45%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {deviceBreakdown.map((entry, index) => (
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
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">52%</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-success" />
                <span className="text-sm text-muted-foreground">38%</span>
              </div>
              <div className="flex items-center gap-2">
                <Tablet className="h-4 w-4 text-info" />
                <span className="text-sm text-muted-foreground">10%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Third Row - Keyword Rankings Table */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-foreground">
            Keyword Rankings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-muted-foreground">Keyword</TableHead>
                  <TableHead className="text-muted-foreground text-center">Position</TableHead>
                  <TableHead className="text-muted-foreground text-center">Change</TableHead>
                  <TableHead className="text-muted-foreground text-right">Search Volume</TableHead>
                  <TableHead className="text-muted-foreground text-center">Difficulty</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keywordRankings.map((keyword, index) => (
                  <TableRow key={index} className="border-border">
                    <TableCell className="font-medium text-foreground">{keyword.keyword}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="font-semibold">
                        #{keyword.position}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        {keyword.change > 0 ? (
                          <>
                            <TrendingUp className="h-4 w-4 text-success" />
                            <span className="text-success">+{keyword.change}</span>
                          </>
                        ) : keyword.change < 0 ? (
                          <>
                            <TrendingDown className="h-4 w-4 text-error" />
                            <span className="text-error">{keyword.change}</span>
                          </>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-foreground">
                      {keyword.volume.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant="outline"
                        className={
                          keyword.difficulty === "Low"
                            ? "border-success/50 text-success"
                            : keyword.difficulty === "Medium"
                            ? "border-warning/50 text-warning"
                            : "border-error/50 text-error"
                        }
                      >
                        {keyword.difficulty}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
