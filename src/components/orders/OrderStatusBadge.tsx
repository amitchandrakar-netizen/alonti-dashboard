import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { statusOptions, type OrderStatus } from "@/data/ordersData";

interface OrderStatusBadgeProps {
  status: OrderStatus;
  onStatusChange?: (status: OrderStatus) => void;
  readOnly?: boolean;
}

const statusDotColors: Record<OrderStatus, string> = {
  Pending: "bg-warning",
  Processing: "bg-info",
  Completed: "bg-success",
  Cancelled: "bg-error",
};

export function OrderStatusBadge({ status, onStatusChange, readOnly = false }: OrderStatusBadgeProps) {
  const [open, setOpen] = useState(false);

  if (readOnly) {
    return (
      <div className="flex items-center gap-2 px-2 py-1">
        <span className={cn("w-2.5 h-2.5 rounded-sm flex-shrink-0", statusDotColors[status])} />
        <span className="text-sm font-medium text-foreground">{status}</span>
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded flex items-center gap-2 hover:bg-muted/50 px-2 py-1 transition-colors">
          <span className={cn("w-2.5 h-2.5 rounded-sm flex-shrink-0", statusDotColors[status])} />
          <span className="text-sm font-medium text-foreground">{status}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="bg-popover min-w-[120px]">
        {statusOptions.map((s) => (
          <DropdownMenuItem
            key={s}
            onClick={() => {
              onStatusChange?.(s);
              setOpen(false);
            }}
            className={cn(s === status && "bg-accent")}
          >
            <span className={cn("w-2 h-2 rounded-full mr-2", {
              "bg-warning": s === "Pending",
              "bg-info": s === "Processing",
              "bg-success": s === "Completed",
              "bg-error": s === "Cancelled",
            })} />
            {s}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
