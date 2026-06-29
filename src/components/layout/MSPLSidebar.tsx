"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, TrendingUp, Package, Factory, Boxes,
  DollarSign, Users, Bot, ShieldCheck, ChevronDown, ChevronRight,
  Ship, FileText, BarChart3, ClipboardList, UserCheck, CalendarOff,
  Settings, BarChart2, Truck, GitCompareArrows, Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore, canAccess } from "@/store/auth";

interface NavChild {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  prefix: string;
  children: NavChild[];
}

interface NavSingle {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

type NavItem = NavGroup | NavSingle;

const NAV: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  {
    label: "Marketing", icon: TrendingUp, prefix: "/marketing",
    children: [
      { label: "Customers",   href: "/marketing/customers", icon: Users },
      { label: "Products",    href: "/marketing/products",  icon: Boxes },
      { label: "PFI Register",href: "/marketing/pfi",       icon: FileText },
      { label: "SO Register", href: "/marketing/so",        icon: ClipboardList },
    ],
  },
  {
    label: "Export", icon: Ship, prefix: "/export",
    children: [
      { label: "Shipment Tracker",  href: "/export/shipments",  icon: Truck },
      { label: "Document Generation",href: "/export/documents", icon: FileText },
      { label: "Freight Comparison",href: "/export/freight",    icon: GitCompareArrows },
    ],
  },
  {
    label: "Production", icon: Factory, prefix: "/production",
    children: [
      { label: "Batch Register", href: "/production/batches", icon: Layers },
      { label: "QC Planning",    href: "/production/qc",      icon: ShieldCheck },
      { label: "Lot Allocation", href: "/production/lots",    icon: Package },
    ],
  },
  {
    label: "Inventory", icon: Package, prefix: "/inventory",
    children: [
      { label: "Stock Register", href: "/inventory/stock", icon: Boxes },
      { label: "GRN Log",        href: "/inventory/grn",   icon: ClipboardList },
    ],
  },
  {
    label: "Accounts", icon: DollarSign, prefix: "/accounts",
    children: [
      { label: "Payment Tracker", href: "/accounts/payments", icon: DollarSign },
      { label: "USD Realisation", href: "/accounts/usd",      icon: BarChart2 },
      { label: "Aging Report",    href: "/accounts/aging",    icon: BarChart3 },
    ],
  },
  {
    label: "HR", icon: Users, prefix: "/hr",
    children: [
      { label: "Attendance",       href: "/hr/attendance", icon: UserCheck },
      { label: "Leave Management", href: "/hr/leave",      icon: CalendarOff },
    ],
  },
  { label: "AI Assistant", icon: Bot, href: "/ai/chat" },
  {
    label: "Admin", icon: Settings, prefix: "/admin",
    children: [
      { label: "User Management", href: "/admin/users",  icon: Users },
      { label: "System Config",   href: "/admin/config", icon: Settings },
      { label: "Audit Log",       href: "/admin/audit",  icon: ShieldCheck },
    ],
  },
];

function isGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

interface Props { collapsed: boolean; onClose?: () => void; }

export function MSPLSidebar({ collapsed, onClose }: Props) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const role = user?.role ?? "viewer";

  // figure out which groups to auto-open
  const defaultOpen = NAV.filter((n) => isGroup(n) && pathname.startsWith((n as NavGroup).prefix))
    .map((n) => n.label);
  const [openGroups, setOpenGroups] = useState<string[]>(defaultOpen.length > 0 ? defaultOpen : ["Marketing"]);

  function toggle(label: string) {
    setOpenGroups((prev) =>
      prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]
    );
  }

  const filteredNav = NAV.filter((item) => {
    if (isGroup(item)) {
      return item.children.some((c) => canAccess(role, c.href));
    }
    return canAccess(role, item.href);
  });

  return (
    <aside
      className={cn(
        "flex flex-col h-full transition-all duration-300 overflow-hidden shrink-0",
        "bg-[#1B2A4A]",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[56px] border-b border-white/10 shrink-0">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#2563EB] text-white font-bold text-base shrink-0">
          M
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-bold text-white leading-none">Mallak Specialties</p>
            <p className="text-[10px] text-blue-300 mt-0.5">ERP v1.0 — 26-27</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 scrollbar-thin scrollbar-thumb-white/10">
        {filteredNav.map((item) => {
          if (!isGroup(item)) {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors relative",
                  active
                    ? "bg-[rgba(37,99,235,0.15)] text-white before:absolute before:left-0 before:top-1 before:bottom-1 before:w-[3px] before:bg-[#2563EB] before:rounded-r"
                    : "text-blue-200 hover:bg-white/8 hover:text-white"
                )}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          }

          const visibleChildren = item.children.filter((c) => canAccess(role, c.href));
          if (visibleChildren.length === 0) return null;

          const groupActive = pathname.startsWith(item.prefix);
          const isOpen = openGroups.includes(item.label);
          const Icon = item.icon;

          return (
            <div key={item.label}>
              <button
                onClick={() => !collapsed && toggle(item.label)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors relative",
                  groupActive
                    ? "text-white bg-white/8"
                    : "text-blue-200 hover:bg-white/8 hover:text-white"
                )}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left font-medium">{item.label}</span>
                    {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-blue-400" /> : <ChevronRight className="w-3.5 h-3.5 text-blue-400" />}
                  </>
                )}
              </button>

              {!collapsed && isOpen && (
                <div className="ml-3 mt-0.5 pl-4 border-l border-white/10 space-y-0.5">
                  {visibleChildren.map((child) => {
                    const ChildIcon = child.icon;
                    const active = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors",
                          active
                            ? "text-white font-medium bg-[rgba(37,99,235,0.2)]"
                            : "text-blue-300 hover:text-white hover:bg-white/8"
                        )}
                      >
                        <ChildIcon className="w-3.5 h-3.5 shrink-0" />
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      {!collapsed && user && (
        <div className="px-3 py-3 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-blue-300 truncate">{user.department}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
