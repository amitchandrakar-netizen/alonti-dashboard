import { DollarSign, ShoppingBag, Users, TrendingUp, TrendingDown, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down";
  icon: string;
  color: "primary" | "info" | "success" | "warning";
}

const iconMap = {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
};

const colorMap = {
  primary: "bg-primary/10 text-primary",
  info: "bg-info/10 text-info",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
};

export function KPICard({ label, value, change, trend, icon, color }: KPICardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || DollarSign;
  const TrendIcon = trend === "up" ? ArrowUp : ArrowDown;
  
  return (
    <Card className="overflow-hidden border-border bg-card shadow-card transition-all duration-200 hover:shadow-card-hover">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
            <div className="flex items-center gap-1">
              <span
                className={cn(
                  "flex items-center gap-0.5 text-sm font-medium",
                  trend === "up" ? "text-success" : "text-error"
                )}
              >
                <TrendIcon className="h-3.5 w-3.5" />
                {change}%
              </span>
              <span className="text-sm text-muted-foreground">vs last month</span>
            </div>
          </div>
          
          <div className={cn("rounded-xl p-3", colorMap[color])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
