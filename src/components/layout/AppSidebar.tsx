"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, DollarSign, Users, Package, ShoppingCart,
  TrendingUp, Factory, FolderKanban, BarChart3, Settings,
  BarChart2, FileText, ArrowLeftRight, CreditCard, UserCheck,
  Banknote, Clock, CalendarOff, UserPlus, Boxes, Warehouse,
  ArrowUpDown, SlidersHorizontal, ClipboardList, Building2,
  FilePlus, PackageCheck, ShoppingBag, Users2, FileQuestion,
  Kanban, ClipboardEdit, GitBranch, Route, ChevronDown,
  ChevronRight, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/constants/nav";
import { Badge } from "@/components/ui/badge";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, DollarSign, Users, Package, ShoppingCart,
  TrendingUp, Factory, FolderKanban, BarChart3, Settings,
  BarChart2, FileText, ArrowLeftRight, CreditCard, UserCheck,
  Banknote, Clock, CalendarOff, UserPlus, Boxes, Warehouse,
  ArrowUpDown, SlidersHorizontal, ClipboardList, Building2,
  FilePlus, PackageCheck, ShoppingBag, Users2, FileQuestion,
  Kanban, ClipboardEdit, GitBranch, Route,
};

export function AppSidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<string[]>(["Finance", "Human Resources"]);

  function toggleGroup(title: string) {
    setOpenGroups((prev) =>
      prev.includes(title) ? prev.filter((g) => g !== title) : [...prev, title]
    );
  }

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300 overflow-hidden",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 border-b border-gray-200 shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-bold text-gray-900 leading-none">One ERP</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Enterprise Suite</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const isOpen = openGroups.includes(item.title);

          if (item.children) {
            return (
              <div key={item.title}>
                <button
                  onClick={() => toggleGroup(item.title)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  {Icon && <Icon className="w-4 h-4 shrink-0" />}
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.title}</span>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                      )}
                    </>
                  )}
                </button>

                {!collapsed && isOpen && (
                  <div className="mt-0.5 ml-3 pl-3 border-l border-gray-200 space-y-0.5">
                    {item.children.map((child) => {
                      const ChildIcon = ICON_MAP[child.icon];
                      const childActive = pathname === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm transition-colors",
                            childActive
                              ? "bg-blue-50 text-blue-700 font-medium"
                              : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                          )}
                        >
                          {ChildIcon && <ChildIcon className="w-3.5 h-3.5 shrink-0" />}
                          {child.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" />}
              {!collapsed && <span className="flex-1">{item.title}</span>}
              {!collapsed && "badge" in item && item.badge != null && (
                <Badge variant="secondary" className="text-[10px] h-4 px-1">
                  {String(item.badge)}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="px-3 py-3 border-t border-gray-200 shrink-0">
          <p className="text-[10px] text-gray-400 text-center">v1.0.0 — One ERP</p>
        </div>
      )}
    </aside>
  );
}
