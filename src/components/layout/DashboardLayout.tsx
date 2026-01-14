import { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { useSidebarContext } from "@/contexts/SidebarContext";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isExpanded } = useSidebarContext();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      
      <main
        className={cn(
          "min-h-screen pt-14 transition-all duration-300 ease-in-out",
          // Desktop margin for sidebar
          "lg:ml-[72px]",
          isExpanded && "lg:ml-64"
        )}
      >
        {children}
      </main>
    </div>
  );
}
