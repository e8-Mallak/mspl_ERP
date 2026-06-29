"use client";
import { create } from "zustand";
import type { MSPLUser, UserRole } from "@/types/mspl";

interface AuthState {
  user: MSPLUser | null;
  isAuthenticated: boolean;
  login: (user: MSPLUser) => void;
  logout: () => void;
}

const DEFAULT_USER: MSPLUser = {
  id: "u1",
  name: "Hari Shetty",
  email: "hari@mspl.in",
  role: "director",
  department: "Management",
  status: "active",
  lastLogin: "27-Jun-2026 09:14",
};

export const useAuthStore = create<AuthState>((set) => ({
  user: DEFAULT_USER,
  isAuthenticated: true,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

// ─── RBAC permission matrix ───────────────────────────────────────────────────
const PERMISSIONS: Record<string, UserRole[]> = {
  "/dashboard":              ["director","marketing_manager","export_manager","production_manager","qc_manager","store_manager","accounts_manager","hr_admin"],
  "/marketing/customers":    ["director","marketing_manager","export_manager"],
  "/marketing/products":     ["director","marketing_manager","export_manager","production_manager","qc_manager"],
  "/marketing/pfi":          ["director","marketing_manager"],
  "/marketing/so":           ["director","marketing_manager","export_manager","production_manager"],
  "/export/shipments":       ["director","marketing_manager","export_manager","production_manager","qc_manager","store_manager","accounts_manager"],
  "/export/documents":       ["director","export_manager"],
  "/export/freight":         ["director","export_manager"],
  "/production/batches":     ["director","production_manager","qc_manager"],
  "/production/qc":          ["director","production_manager","qc_manager"],
  "/production/lots":        ["director","export_manager","production_manager","qc_manager","store_manager"],
  "/inventory/stock":        ["director","export_manager","production_manager","store_manager"],
  "/inventory/grn":          ["director","store_manager"],
  "/accounts/payments":      ["director","export_manager","accounts_manager"],
  "/accounts/usd":           ["director","accounts_manager"],
  "/accounts/aging":         ["director","accounts_manager"],
  "/hr/attendance":          ["director","hr_admin"],
  "/hr/leave":               ["director","hr_admin"],
  "/ai/chat":                ["director","marketing_manager","export_manager","production_manager","qc_manager","store_manager","accounts_manager","hr_admin"],
  "/admin/users":            ["director"],
  "/admin/config":           ["director"],
  "/admin/audit":            ["director"],
};

export function canAccess(role: UserRole, path: string): boolean {
  const allowed = PERMISSIONS[path];
  if (!allowed) return false;
  return allowed.includes(role);
}

export const ROLE_LABELS: Record<UserRole, string> = {
  director:           "Director",
  marketing_manager:  "Marketing Manager",
  export_manager:     "Export Manager",
  production_manager: "Production Manager",
  qc_manager:         "QC Manager",
  store_manager:      "Store Manager",
  accounts_manager:   "Accounts Manager",
  hr_admin:           "HR Admin",
  viewer:             "Viewer",
};
