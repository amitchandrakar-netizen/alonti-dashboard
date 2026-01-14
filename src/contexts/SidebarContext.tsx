import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { layoutConfig } from "@/config/layout.config";

interface SidebarContextType {
  isExpanded: boolean;
  isMobileOpen: boolean;
  isPOSMode: boolean;
  toggleSidebar: () => void;
  toggleMobile: () => void;
  closeMobile: () => void;
  setPOSMode: (enabled: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  // Start expanded by default
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPOSMode, setIsPOSMode] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < layoutConfig.sidebar.mobileBreakpoint;
      setIsMobile(mobile);
      if (mobile) {
        setIsExpanded(false);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // When POS mode is enabled, collapse the sidebar
  useEffect(() => {
    if (isPOSMode) {
      setIsExpanded(false);
    }
  }, [isPOSMode]);

  const toggleSidebar = useCallback(() => {
    // If in POS mode, don't allow expanding on desktop
    if (isPOSMode && !isMobile) {
      return;
    }
    
    if (isMobile) {
      setIsMobileOpen((prev) => !prev);
    } else {
      setIsExpanded((prev) => !prev);
    }
  }, [isMobile, isPOSMode]);

  const toggleMobile = useCallback(() => {
    setIsMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  const setPOSMode = useCallback((enabled: boolean) => {
    setIsPOSMode(enabled);
    if (!enabled && !isMobile) {
      // Restore expanded state when leaving POS
      setIsExpanded(true);
    }
  }, [isMobile]);

  return (
    <SidebarContext.Provider
      value={{ isExpanded, isMobileOpen, isPOSMode, toggleSidebar, toggleMobile, closeMobile, setPOSMode }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebarContext(): SidebarContextType {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error("useSidebarContext must be used within a SidebarProvider");
  }
  return context;
}
