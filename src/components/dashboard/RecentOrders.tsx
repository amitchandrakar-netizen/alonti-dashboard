import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentOrders } from "@/data/mockData";
import { cn } from "@/lib/utils";

const statusStyles = {
  Completed: "bg-success/10 text-success hover:bg-success/20",
  Processing: "bg-info/10 text-info hover:bg-info/20",
  Pending: "bg-warning/10 text-warning hover:bg-warning/20",
};

export function RecentOrders() {
  return (
    <Card className="border-border bg-card shadow-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Recent Orders
        </CardTitle>
        <Link
          to="/orders"
          className="text-sm font-medium text-primary hover:underline"
        >
          View All
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentOrders.map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 p-3 transition-colors hover:bg-muted/50"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">{order.id}</p>
              <p className="text-sm text-muted-foreground">{order.customer}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-foreground">
                {order.amount}
              </span>
              <Badge
                variant="secondary"
                className={cn(
                  "border-0 font-medium",
                  statusStyles[order.status]
                )}
              >
                {order.status}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
