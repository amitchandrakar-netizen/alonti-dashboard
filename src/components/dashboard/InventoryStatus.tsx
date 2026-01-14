import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { inventoryAlerts } from "@/data/mockData";
import { cn } from "@/lib/utils";

export function InventoryStatus() {
  return (
    <Card className="border-border bg-card shadow-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Inventory Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {inventoryAlerts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex items-center justify-between rounded-lg border p-3",
              item.status === "critical"
                ? "border-error/30 bg-error/5"
                : "border-warning/30 bg-warning/5"
            )}
          >
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-foreground">{item.product}</p>
              <p
                className={cn(
                  "text-xs font-medium",
                  item.status === "critical" ? "text-error" : "text-warning"
                )}
              >
                {item.stock} units left
              </p>
            </div>
            <button className="text-sm font-medium text-primary hover:underline">
              Reorder
            </button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
