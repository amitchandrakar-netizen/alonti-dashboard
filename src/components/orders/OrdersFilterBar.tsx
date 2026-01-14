import { format } from "date-fns";
import { CalendarIcon, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { statusOptions, type OrderStatus } from "@/data/ordersData";
import { DateRange } from "react-day-picker";

interface OrdersFilterBarProps {
  dateRange: DateRange | undefined;
  onDateRangeChange: (range: DateRange | undefined) => void;
  status: OrderStatus | "All";
  onStatusChange: (status: OrderStatus | "All") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onMoreFiltersClick: () => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const datePresets = [
  { label: "Today", getValue: () => {
    const today = new Date();
    return { from: today, to: today };
  }},
  { label: "This Week", getValue: () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    return { from: startOfWeek, to: today };
  }},
  { label: "This Month", getValue: () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return { from: startOfMonth, to: today };
  }},
  { label: "This Year", getValue: () => {
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    return { from: startOfYear, to: today };
  }},
];

export function OrdersFilterBar({
  dateRange,
  onDateRangeChange,
  status,
  onStatusChange,
  searchQuery,
  onSearchChange,
  onMoreFiltersClick,
  hasActiveFilters,
  onClearFilters,
}: OrdersFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 bg-card border-b border-border px-4 md:px-6 lg:px-8 py-2">
      {/* Delivery On - Date Range Picker */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Delivery On</span>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "h-9 px-3 justify-start text-left font-normal border-0 bg-transparent hover:bg-muted/50",
                !dateRange && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "MMM dd")} - {format(dateRange.to, "MMM dd, yyyy")}
                  </>
                ) : (
                  format(dateRange.from, "MMM dd, yyyy")
                )
              ) : (
                <span>Select date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-popover" align="start">
            <div className="flex">
              <div className="flex flex-col border-r border-border p-2">
                {datePresets.map((preset) => (
                  <Button
                    key={preset.label}
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    onClick={() => onDateRangeChange(preset.getValue())}
                  >
                    {preset.label}
                  </Button>
                ))}
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start text-muted-foreground"
                  onClick={() => onDateRangeChange(undefined)}
                >
                  Clear
                </Button>
              </div>
              <Calendar
                mode="range"
                selected={dateRange}
                onSelect={onDateRangeChange}
                numberOfMonths={2}
                className="p-3 pointer-events-auto"
              />
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Divider */}
      <div className="h-6 w-px bg-border" />

      {/* Status Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Status</span>
        <Select value={status} onValueChange={(value) => onStatusChange(value as OrderStatus | "All")}>
          <SelectTrigger className="w-[130px] border-0 bg-transparent shadow-none focus:ring-0 h-9">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="All">All</SelectItem>
            {statusOptions.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Divider */}
      <div className="h-6 w-px bg-border" />

      {/* Search Box */}
      <div className="relative flex-1 min-w-[200px] max-w-[300px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search Order ID or Product..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-8 bg-transparent border-border"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Clear Filters - Only visible when filters are active */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="mr-1 h-4 w-4" />
          Clear Filters
        </Button>
      )}

      {/* More Filters Button */}
      <button
        onClick={onMoreFiltersClick}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <SlidersHorizontal className="h-4 w-4" />
        <span>More Filters</span>
      </button>
    </div>
  );
}
