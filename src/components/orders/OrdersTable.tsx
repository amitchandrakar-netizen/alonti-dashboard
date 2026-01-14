import { useState } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { Package, MoreVertical, Eye, Pencil, ChevronUp, ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import type { Order, OrderStatus } from "@/data/ordersData";

interface OrdersTableProps {
  orders: Order[];
  selectedOrders: string[];
  onSelectOrder: (orderId: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onViewOrder: (order: Order) => void;
}

type SortField = "id" | "customer" | "deliveryDate" | "status" | "total" | "orderType";
type SortDirection = "asc" | "desc";

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

export function OrdersTable({
  orders,
  selectedOrders,
  onSelectOrder,
  onSelectAll,
  onStatusChange,
  onViewOrder,
}: OrdersTableProps) {
  const navigate = useNavigate();
  const [sortField, setSortField] = useState<SortField>("deliveryDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const allSelected = orders.length > 0 && selectedOrders.length === orders.length;
  const someSelected = selectedOrders.length > 0 && selectedOrders.length < orders.length;

  // Sort orders
  const sortedOrders = [...orders].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "id":
        comparison = a.id.localeCompare(b.id);
        break;
      case "customer":
        comparison = a.customer.name.localeCompare(b.customer.name);
        break;
      case "deliveryDate":
        comparison = new Date(a.deliveryDate).getTime() - new Date(b.deliveryDate).getTime();
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
      case "total":
        comparison = a.total - b.total;
        break;
      case "orderType":
        comparison = a.orderType.localeCompare(b.orderType);
        break;
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });

  // Paginate orders
  const totalPages = Math.ceil(sortedOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedOrders = sortedOrders.slice(startIndex, endIndex);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleItemsPerPageChange = (value: string) => {
    setItemsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handleViewOrder = (order: Order) => {
    // Navigate to the order details page instead of opening drawer
    navigate(`/orders/${order.id}`);
  };

  const handleEditOrder = (order: Order) => {
    // Navigate to order details page where they can edit
    navigate(`/orders/${order.id}`);
  };

  const SortableHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 hover:text-foreground transition-colors"
    >
      {children}
      {sortField === field && (
        sortDirection === "asc" ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )
      )}
    </button>
  );

  return (
    <div className="flex flex-col">
      <div className="relative w-full overflow-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[50px] pl-4 md:pl-6 lg:pl-8">
                <Checkbox
                  checked={allSelected}
                  ref={(ref) => {
                    if (ref) {
                      (ref as unknown as HTMLInputElement).indeterminate = someSelected;
                    }
                  }}
                  onCheckedChange={(checked) => onSelectAll(checked as boolean)}
                />
              </TableHead>
              <TableHead className="w-[100px]">
                <SortableHeader field="id">Order ID</SortableHeader>
              </TableHead>
              <TableHead className="min-w-[200px]">
                <SortableHeader field="customer">Customer</SortableHeader>
              </TableHead>
              <TableHead className="min-w-[180px]">
                <SortableHeader field="deliveryDate">Delivery Date & Time</SortableHeader>
              </TableHead>
              <TableHead className="min-w-[200px]">Delivery Address</TableHead>
              <TableHead className="w-[130px]">
                <SortableHeader field="status">Status</SortableHeader>
              </TableHead>
              <TableHead className="w-[100px] text-right">
                <SortableHeader field="total">Total</SortableHeader>
              </TableHead>
              <TableHead className="w-[100px]">
                <SortableHeader field="orderType">Type</SortableHeader>
              </TableHead>
              <TableHead className="w-[60px] pr-4 md:pr-6 lg:pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Package className="h-8 w-8 mb-2" />
                    <p>No orders found</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedOrders.map((order) => (
                <TableRow
                  key={order.id}
                  className={cn(selectedOrders.includes(order.id) && "bg-muted/50")}
                >
                  <TableCell className="pl-4 md:pl-6 lg:pl-8">
                    <Checkbox
                      checked={selectedOrders.includes(order.id)}
                      onCheckedChange={(checked) => onSelectOrder(order.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell>
                    <button 
                      onClick={() => handleViewOrder(order)}
                      className="font-medium text-foreground hover:text-primary hover:underline transition-colors cursor-pointer"
                    >
                      {order.id}
                    </button>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={order.customer.avatar} alt={order.customer.name} />
                        <AvatarFallback className="text-xs">
                          {order.customer.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">{order.customer.name}</span>
                        <span className="text-xs text-muted-foreground">{order.customer.company}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-foreground">
                        {format(order.deliveryDate, "MM/dd/yyyy")}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {order.deliveryTimeStart} - {order.deliveryTimeEnd}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground line-clamp-2">
                      {order.deliveryAddress}
                    </span>
                  </TableCell>
                  <TableCell>
                    <OrderStatusBadge
                      status={order.status}
                      onStatusChange={(status) => onStatusChange(order.id, status)}
                    />
                  </TableCell>
                  <TableCell className="text-right font-semibold text-foreground">
                    ${order.total.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "w-2.5 h-2.5 rounded-sm flex-shrink-0",
                          order.orderType === "Delivery" ? "bg-info" : "bg-muted-foreground"
                        )}
                      />
                      <span className="text-sm font-medium text-foreground">{order.orderType}</span>
                    </div>
                  </TableCell>
                  <TableCell className="pr-4 md:pr-6 lg:pr-8">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover">
                        <DropdownMenuItem onClick={() => handleViewOrder(order)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Show
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditOrder(order)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {orders.length > 0 && (
        <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 py-3 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Showing</span>
            <Select value={String(itemsPerPage)} onValueChange={handleItemsPerPageChange}>
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span>
              of {orders.length} entries (Page {currentPage} of {totalPages})
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
            >
              First
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <div className="flex items-center gap-1 px-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0"
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
            >
              Last
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
