// ─── Navigation ───────────────────────────────────────────────────────────────
export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: number | string;
  children?: NavItem[];
}

// ─── User / Auth ──────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "employee" | "viewer";
  avatar?: string;
  department?: string;
}

// ─── KPI / Dashboard ──────────────────────────────────────────────────────────
export interface KPICard {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  color: "blue" | "green" | "orange" | "purple" | "red";
}

// ─── Finance ──────────────────────────────────────────────────────────────────
export interface Invoice {
  id: string;
  number: string;
  customer: string;
  amount: number;
  currency: string;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  dueDate: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense";
  account: string;
}

// ─── HR ───────────────────────────────────────────────────────────────────────
export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  status: "active" | "inactive" | "on-leave";
  joinDate: string;
  salary: number;
  avatar?: string;
}

// ─── Inventory ────────────────────────────────────────────────────────────────
export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  warehouse: string;
  status: "in-stock" | "low-stock" | "out-of-stock";
}

// ─── Procurement / Purchase ───────────────────────────────────────────────────
export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendor: string;
  items: number;
  total: number;
  status: "draft" | "pending" | "approved" | "received" | "cancelled";
  expectedDate: string;
  createdAt: string;
}

// ─── Sales ────────────────────────────────────────────────────────────────────
export interface SalesOrder {
  id: string;
  orderNumber: string;
  customer: string;
  items: number;
  total: number;
  status: "new" | "processing" | "shipped" | "delivered" | "returned";
  orderDate: string;
  deliveryDate: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  name: string;
  manager: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  progress: number;
  status: "planning" | "active" | "on-hold" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "critical";
}

// ─── Shared ───────────────────────────────────────────────────────────────────
export type Status = "active" | "inactive" | "pending" | "completed" | "cancelled";
export type Priority = "low" | "medium" | "high" | "critical";

export interface TableMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: TableMeta;
  message?: string;
  success: boolean;
}
