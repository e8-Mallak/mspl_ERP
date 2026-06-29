"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Bell, Search, LogOut, User, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore, ROLE_LABELS } from "@/store/auth";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";

interface Props { onToggleSidebar: () => void; }

// ─── Breadcrumb map ───────────────────────────────────────────────────────────
const BREADCRUMBS: Record<string, string[]> = {
  "/dashboard":               ["Dashboard"],
  "/marketing/customers":     ["Marketing", "Customers"],
  "/marketing/products":      ["Marketing", "Products"],
  "/marketing/pfi":           ["Marketing", "PFI Register"],
  "/marketing/so":            ["Marketing", "SO Register"],
  "/export/shipments":        ["Export", "Shipment Tracker"],
  "/export/documents":        ["Export", "Document Generation"],
  "/export/freight":          ["Export", "Freight Comparison"],
  "/production/batches":      ["Production", "Batch Register"],
  "/production/qc":           ["Production", "QC Planning"],
  "/production/lots":         ["Production", "Lot Allocation"],
  "/inventory/stock":         ["Inventory", "Stock Register"],
  "/inventory/grn":           ["Inventory", "GRN Log"],
  "/accounts/payments":       ["Accounts", "Payment Tracker"],
  "/accounts/usd":            ["Accounts", "USD Realisation"],
  "/accounts/aging":          ["Accounts", "Aging Report"],
  "/hr/attendance":           ["HR", "Attendance"],
  "/hr/leave":                ["HR", "Leave Management"],
  "/ai/chat":                 ["AI Assistant"],
  "/admin/users":             ["Admin", "User Management"],
  "/admin/config":            ["Admin", "System Config"],
  "/admin/audit":             ["Admin", "Audit Log"],
};

export function MSPLTopbar({ onToggleSidebar }: Props) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const crumbs = BREADCRUMBS[pathname] ?? ["ERP"];
  const unread = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
  const initials = user?.name.split(" ").map((n) => n[0]).join("").slice(0, 2) ?? "U";

  return (
    <header className="flex items-center h-[56px] px-4 border-b border-[#E2E8F0] bg-white gap-3 shrink-0 z-10">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-md text-[#475569] hover:bg-[#F1F5F9] transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 min-w-0 mr-4">
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1 min-w-0">
            {i > 0 && <ChevronRight className="w-3 h-3 text-[#94A3B8] shrink-0" />}
            <span className={`text-sm truncate ${i === crumbs.length - 1 ? "font-semibold text-[#0F172A]" : "text-[#94A3B8]"}`}>
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      <div className="flex-1" />

      {/* Search */}
      <button
        onClick={() => setSearchOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm text-[#94A3B8] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md hover:border-[#2563EB] transition-colors w-48"
      >
        <Search className="w-4 h-4" />
        <span>Quick search...</span>
        <kbd className="ml-auto text-[10px] bg-white border border-[#E2E8F0] px-1.5 py-0.5 rounded">⌘K</kbd>
      </button>

      {/* Notifications */}
      <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
        <DropdownMenuTrigger className="relative p-2 rounded-md text-[#475569] hover:bg-[#F1F5F9] transition-colors">
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center bg-[#DC2626] text-white text-[10px] font-bold rounded-full">
              {unread}
            </span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80 p-0">
          <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
            <p className="text-sm font-semibold text-[#0F172A]">Notifications</p>
            <span className="text-xs text-[#2563EB] cursor-pointer hover:underline">Mark all read</span>
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-[#F1F5F9]">
            {MOCK_NOTIFICATIONS.map((n) => (
              <div key={n.id} className={`px-4 py-3 hover:bg-[#F8FAFC] ${!n.read ? "bg-[#EFF6FF]/40" : ""}`}>
                <p className="text-xs font-semibold text-[#0F172A]">{n.title}</p>
                <p className="text-xs text-[#475569] mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-[10px] text-[#94A3B8] mt-1">{n.createdAt}</p>
              </div>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[#F1F5F9] transition-colors">
          <Avatar className="h-7 w-7">
            <AvatarFallback className="bg-[#1B2A4A] text-white text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="text-left hidden lg:block">
            <p className="text-xs font-semibold text-[#0F172A] leading-none">{user?.name}</p>
            <p className="text-[10px] text-[#94A3B8] mt-0.5">{user ? ROLE_LABELS[user.role] : ""}</p>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel>
            <p className="text-sm font-semibold">{user?.name}</p>
            <p className="text-xs text-[#94A3B8] font-normal">{user?.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className="w-4 h-4 mr-2" /> My Profile
          </DropdownMenuItem>
          <Link href="/admin/config">
            <DropdownMenuItem>System Settings</DropdownMenuItem>
          </Link>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
