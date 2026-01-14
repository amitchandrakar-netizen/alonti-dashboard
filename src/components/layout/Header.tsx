import { 
  BellSolid, 
  SunSolid, 
  MoonSolid, 
  SearchSolid, 
  PlusSolid,
  ExpandSolid,
  CompressSolid,
  UserPlusSolid,
  FileTextSolid,
  ClipboardListSolid,
  TicketSolid,
  MenuSolid,
  ChevronRightSolid,
  PowerSolid
} from "@/components/icons/SolidIcons";
import { useTheme } from "@/contexts/ThemeContext";
import { useSidebarContext } from "@/contexts/SidebarContext";
import { layoutConfig } from "@/config/layout.config";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

const quickActionIcons: Record<string, React.ElementType> = {
  "add-customer": UserPlusSolid,
  "place-order": ClipboardListSolid,
  "reports": FileTextSolid,
  "create-ticket": TicketSolid,
};

// Route to breadcrumb mapping
const routeBreadcrumbs: Record<string, { parent?: string; label: string }> = {
  "/": { label: "Private Dashboard" },
  "/dashboard/advance": { parent: "Dashboard", label: "Advance" },
  "/pos": { label: "POS" },
  "/orders": { label: "Orders" },
  "/settings": { label: "Settings" },
};

// Mock notifications data
const notifications = [
  { id: 1, title: "New order received", message: "Order #1234 from John Doe", time: "2 min ago", unread: true },
  { id: 2, title: "Low stock alert", message: "Wireless Mouse is running low", time: "15 min ago", unread: true },
  { id: 3, title: "Payment confirmed", message: "Payment for Order #1230 confirmed", time: "1 hour ago", unread: true },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { toggleSidebar, isExpanded } = useSidebarContext();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);

  // Get breadcrumb for current route
  const currentBreadcrumb = routeBreadcrumbs[location.pathname] || { label: "Dashboard" };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const handleQuickAction = (action: string) => {
    console.log("Quick action:", action);
    setQuickActionsOpen(false);
  };

  return (
    <header 
      className={cn(
        "fixed top-0 right-0 z-40 h-14 border-b border-border bg-card transition-all duration-300",
        "lg:left-64",
        !isExpanded && "lg:left-[72px]",
        "left-0"
      )}
    >
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        {/* Left side - Menu toggle (mobile only), Page Title and Breadcrumb */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="lg:hidden text-muted-foreground hover:text-foreground"
          >
            <MenuSolid className="h-5 w-5" />
          </Button>

          {/* Page Title and Breadcrumb */}
          <div className="hidden sm:flex flex-col justify-center">
            <h1 className="text-sm font-semibold text-foreground leading-tight">
              {currentBreadcrumb.label}
            </h1>
            <nav className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <Link to="/" className="hover:text-foreground transition-colors">
                {layoutConfig.brand.name}
              </Link>
              <ChevronRightSolid className="h-3 w-3" />
              {currentBreadcrumb.parent && (
                <>
                  <span>{currentBreadcrumb.parent}</span>
                  <ChevronRightSolid className="h-3 w-3" />
                </>
              )}
              <span>{currentBreadcrumb.label}</span>
            </nav>
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-0.5">
          {/* Search */}
          <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 text-muted-foreground hover:text-foreground"
                  >
                    <SearchSolid className="h-5 w-5" />
                  </Button>
                </DialogTrigger>
              </TooltipTrigger>
              <TooltipContent>Search</TooltipContent>
            </Tooltip>
            <DialogContent className="sm:max-w-md max-w-[calc(100vw-2rem)]">
              <DialogHeader>
                <DialogTitle>Search</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* Search Categories */}
                <div className="flex flex-wrap gap-2">
                  {layoutConfig.searchCategories.map((cat) => (
                    <Button
                      key={cat.type}
                      variant={selectedCategory === cat.type ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(
                        selectedCategory === cat.type ? null : cat.type
                      )}
                    >
                      {cat.label}
                    </Button>
                  ))}
                </div>
                {/* Search Input */}
                <div className="relative">
                  <SearchSolid className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder={selectedCategory 
                      ? `Search ${selectedCategory}s...`
                      : "Search everything..."
                    }
                    className="pl-10"
                  />
                </div>
                {/* Search Results placeholder */}
                <div className="text-sm text-muted-foreground text-center py-8">
                  Start typing to search...
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Quick Actions - Using Popover for fixed width */}
          <Popover open={quickActionsOpen} onOpenChange={setQuickActionsOpen}>
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 text-muted-foreground hover:text-foreground"
                  >
                    <PlusSolid className="h-5 w-5" />
                  </Button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent>Quick Actions</TooltipContent>
            </Tooltip>
            <PopoverContent align="end" className="w-48 p-1">
              {layoutConfig.quickActions.map((action) => {
                const Icon = quickActionIcons[action.action] || PlusSolid;
                return (
                  <button
                    key={action.action}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4 w-4" />
                    {action.label}
                  </button>
                );
              })}
            </PopoverContent>
          </Popover>

          {/* Theme Toggle */}
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="h-10 w-10 text-muted-foreground hover:text-foreground"
              >
                {theme === "light" ? (
                  <MoonSolid className="h-5 w-5" />
                ) : (
                  <SunSolid className="h-5 w-5" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{theme === "light" ? "Dark Mode" : "Light Mode"}</TooltipContent>
          </Tooltip>

          {/* Fullscreen Toggle */}
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                className="h-10 w-10 text-muted-foreground hover:text-foreground hidden sm:flex"
              >
                {isFullscreen ? (
                  <CompressSolid className="h-5 w-5" />
                ) : (
                  <ExpandSolid className="h-5 w-5" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</TooltipContent>
          </Tooltip>

          {/* Notifications */}
          <Popover>
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-10 w-10 text-muted-foreground hover:text-foreground"
                  >
                    <BellSolid className="h-5 w-5" />
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                      3
                    </span>
                  </Button>
                </PopoverTrigger>
              </TooltipTrigger>
              <TooltipContent>Notifications</TooltipContent>
            </Tooltip>
            <PopoverContent align="end" className="w-80 p-0">
              <div className="border-b border-border px-4 py-3">
                <h4 className="font-semibold">Notifications</h4>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={cn(
                      "flex flex-col gap-1 px-4 py-3 hover:bg-muted/50 cursor-pointer border-b border-border last:border-b-0",
                      notification.unread && "bg-muted/30"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{notification.title}</span>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border px-4 py-2">
                <Button variant="ghost" size="sm" className="w-full">
                  View all notifications
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Logout Button */}
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-muted-foreground hover:text-foreground"
                onClick={() => console.log("Logout clicked")}
              >
                <PowerSolid className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Logout</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
