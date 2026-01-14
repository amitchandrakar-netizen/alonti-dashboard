import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { X, ChevronDown, ChevronRight, PanelLeftClose, PanelLeft } from "lucide-react";
import { useSidebarContext } from "@/contexts/SidebarContext";
import { layoutConfig } from "@/config/layout.config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import alontiLogo from "@/assets/alonti-logo.ico";

export function Sidebar() {
  const { isExpanded, isMobileOpen, closeMobile, toggleSidebar } = useSidebarContext();
  const location = useLocation();

  // Find the parent path that should be expanded based on current route
  const getActiveParentPath = () => {
    for (const item of layoutConfig.navigation) {
      if (item.children?.some(child => location.pathname === child.path)) {
        return item.path;
      }
    }
    return null;
  };

  const [expandedItem, setExpandedItem] = useState<string | null>(getActiveParentPath);

  // Update expanded item when route changes
  React.useEffect(() => {
    const activeParent = getActiveParentPath();
    if (activeParent) {
      setExpandedItem(activeParent);
    }
  }, [location.pathname]);

  // Accordion behavior - only one item expanded at a time
  const toggleExpanded = (path: string) => {
    setExpandedItem(prev => prev === path ? null : path);
  };

  const isPathActive = (path: string, children?: typeof layoutConfig.navigation[0]['children']) => {
    if (children) {
      return children.some(child => location.pathname === child.path);
    }
    return location.pathname === path;
  };

  const renderNavItem = (item: typeof layoutConfig.navigation[0], isMobile = false) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive = isPathActive(item.path, item.children);
    const isOpen = expandedItem === item.path;
    const Icon = item.icon;

    if (hasChildren) {
      if (!isExpanded && !isMobile) {
        // Collapsed state with children - show parent with tooltip
        return (
          <Tooltip key={item.path} delayDuration={0}>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  "flex items-center justify-center rounded-lg px-2 py-2.5 transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                onClick={() => toggleExpanded(item.path)}
              >
                <Icon className="h-5 w-5 shrink-0" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right" className="font-medium">
              <div className="space-y-1">
                <div className="font-semibold">{item.label}</div>
                {item.children?.map(child => (
                  <NavLink
                    key={child.path}
                    to={child.path}
                    className={cn(
                      "block px-2 py-1 rounded text-sm hover:bg-accent",
                      location.pathname === child.path && "bg-accent font-medium"
                    )}
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            </TooltipContent>
          </Tooltip>
        );
      }

      return (
        <Collapsible 
          key={item.path} 
          open={isOpen} 
          onOpenChange={() => toggleExpanded(item.path)}
        >
          <CollapsibleTrigger asChild>
            <div
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer",
                isActive
                  ? "bg-sidebar-primary/10 text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {isOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-8 space-y-1 mt-1">
            {item.children?.map(child => {
              const childActive = location.pathname === child.path;
              
              return (
                <NavLink
                  key={child.path}
                  to={child.path}
                  onClick={isMobile ? closeMobile : undefined}
                  className={cn(
                    "flex items-center rounded-lg px-3 py-2 text-sm transition-all duration-200",
                    childActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <span>{child.label}</span>
                </NavLink>
              );
            })}
          </CollapsibleContent>
        </Collapsible>
      );
    }

    const linkContent = (
      <NavLink
        to={item.path}
        onClick={isMobile ? closeMobile : undefined}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-sidebar-primary text-sidebar-primary-foreground"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          !isExpanded && !isMobile && "justify-center px-2"
        )}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {(isExpanded || isMobile) && <span>{item.label}</span>}
      </NavLink>
    );

    if (!isExpanded && !isMobile) {
      return (
        <Tooltip key={item.path} delayDuration={0}>
          <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            {item.label}
          </TooltipContent>
        </Tooltip>
      );
    }

    return <div key={item.path}>{linkContent}</div>;
  };

  const SidebarHeader = ({ expanded }: { expanded: boolean }) => (
    <div className={cn(
      "h-14 flex items-center border-b border-sidebar-border",
      expanded ? "px-3 justify-between" : "px-2 justify-center"
    )}>
      {expanded ? (
        <>
          {/* User Profile - Left Side */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-sidebar-accent rounded-lg px-2 py-1.5 transition-colors">
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold text-sidebar-foreground leading-tight">
                    {layoutConfig.user.name}
                  </span>
                  <span className="text-xs text-sidebar-foreground/60 leading-tight">
                    {layoutConfig.user.role}
                  </span>
                </div>
                <ChevronDown className="h-4 w-4 text-sidebar-foreground/60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Logo - Right Side */}
          <img 
            src={alontiLogo} 
            alt="Alonti Catering" 
            className="h-8 w-8 object-contain" 
          />
        </>
      ) : (
        /* Collapsed state - just show logo */
        <img 
          src={alontiLogo} 
          alt="Alonti Catering" 
          className="h-7 w-7 object-contain" 
        />
      )}
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen flex-col bg-sidebar transition-all duration-300 ease-in-out",
          "hidden lg:flex",
          isExpanded ? "w-64" : "w-[72px]"
        )}
      >
        {/* Sidebar Header - User Profile & Logo */}
        <SidebarHeader expanded={isExpanded} />

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
          {layoutConfig.navigation.map((item) => renderNavItem(item))}
        </nav>

        {/* Bottom Section - Toggle + Version */}
        <div className="border-t border-sidebar-border p-3">
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size={isExpanded ? "default" : "icon"}
                onClick={toggleSidebar}
                className={cn(
                  "text-sidebar-foreground hover:bg-sidebar-accent w-full",
                  isExpanded ? "justify-start gap-2" : "h-9 w-9 mx-auto"
                )}
              >
                {isExpanded ? (
                  <>
                    <PanelLeftClose className="h-4 w-4 shrink-0" />
                    <span className="text-xs">Collapse Sidebar</span>
                    <span className="ml-auto text-xs text-sidebar-foreground/60">v1.0.0</span>
                  </>
                ) : (
                  <PanelLeft className="h-4 w-4 shrink-0" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-sidebar transition-transform duration-300 ease-in-out lg:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Mobile header */}
        <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-3">
          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-sidebar-accent rounded-lg px-2 py-1.5 transition-colors">
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold text-sidebar-foreground leading-tight">
                    {layoutConfig.user.name}
                  </span>
                  <span className="text-xs text-sidebar-foreground/60 leading-tight">
                    {layoutConfig.user.role}
                  </span>
                </div>
                <ChevronDown className="h-4 w-4 text-sidebar-foreground/60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-2">
            <img src={alontiLogo} alt="Alonti Catering" className="h-7 w-7 object-contain" />
            <Button
              variant="ghost"
              size="icon"
              onClick={closeMobile}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
          {layoutConfig.navigation.map((item) => renderNavItem(item, true))}
        </nav>

        {/* Version on mobile */}
        <div className="border-t border-sidebar-border p-4">
          <p className="text-xs text-sidebar-foreground/60 text-center">
            {layoutConfig.brand.name} v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
}
