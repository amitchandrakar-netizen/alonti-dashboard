import { Plus, Download, MoreHorizontal, FileSpreadsheet, CreditCard, Printer, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";

interface OrdersActionBarProps {
  selectedCount: number;
  onAddOrder: () => void;
}

export function OrdersActionBar({ selectedCount, onAddOrder }: OrdersActionBarProps) {
  const handleExportExcel = () => {
    toast({
      title: "Export Started",
      description: "Your orders are being exported to Excel.",
    });
  };

  const handleBulkAction = (action: string) => {
    if (selectedCount === 0) {
      toast({
        title: "No Orders Selected",
        description: "Please select at least one order to perform this action.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: `${action}`,
      description: `${action} will be applied to ${selectedCount} order(s).`,
    });
  };

  return (
    <div className="flex items-center justify-between py-3">
      {/* Left side - Add Order & Export */}
      <div className="flex items-center gap-2">
        {/* Add Order Button */}
        <Button onClick={onAddOrder}>
          <Plus className="mr-2 h-4 w-4" />
          Add Order
        </Button>

        {/* Export Button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="bg-popover">
            <DropdownMenuItem onClick={handleExportExcel}>
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Export to Excel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right side - Bulk Actions (only visible when orders selected) */}
      {selectedCount > 0 && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {selectedCount} order(s) selected
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <MoreHorizontal className="mr-2 h-4 w-4" />
                Bulk Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover">
              <DropdownMenuItem onClick={() => handleBulkAction("Change Status")}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Change Status
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("Authorize Payment")}>
                <CreditCard className="mr-2 h-4 w-4" />
                Authorize Payment
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleBulkAction("Print Invoices")}>
                <Printer className="mr-2 h-4 w-4" />
                Print Invoices
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}
