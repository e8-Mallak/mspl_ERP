// ─── Auth / Roles ─────────────────────────────────────────────────────────────
export type UserRole =
  | "director"
  | "marketing_manager"
  | "export_manager"
  | "production_manager"
  | "qc_manager"
  | "store_manager"
  | "accounts_manager"
  | "hr_admin"
  | "viewer";

export interface MSPLUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
  lastLogin?: string;
  status: "active" | "inactive";
}

// ─── Document Status ──────────────────────────────────────────────────────────
export type DocStatus =
  | "draft"
  | "pending_review"
  | "approved"
  | "rejected"
  | "revision_req"
  | "archived";

export type ShipmentDocStatus =
  | "not_started"
  | "draft"
  | "generated"
  | "approved"
  | "sent";

// ─── Customer Master ──────────────────────────────────────────────────────────
export interface Customer {
  id: string;
  code: string;
  companyName: string;
  country: string;
  countryCode: string;
  primaryContact: string;
  email: string;
  phone: string;
  paymentTerms: "Sight DP" | "Usance DP" | "LC at Sight" | "Advance" | "Open Credit";
  creditLimitUsd: number;
  commissionPct: number;
  incoterm: "FOB" | "CIF" | "CFR";
  currency: string;
  swiftCode?: string;
  status: "active" | "inactive";
  totalRevenue?: number;
  lastOrderDate?: string;
}

// ─── Product Master ───────────────────────────────────────────────────────────
export type ScometStatus = "clear" | "under_review" | "flagged";

export interface Product {
  id: string;
  code: string;
  name: string;
  colourIndex: string;
  casNumber: string;
  hsn: string;
  hsnMissing?: boolean;
  scometStatus: ScometStatus;
  ghs: string;
  status: "active" | "inactive";
  density?: number;
  softeningPoint?: string;
  moisture?: string;
  tintingStrength?: string;
  moshValue?: string;
  pfasStatus?: string;
  reachRegistered?: boolean;
  rohsCompliant?: boolean;
  drumCapacityKg?: number;
  drumsPerPallet?: number;
  shelfLifeMonths?: number;
}

// ─── PFI (Proforma Invoice) ───────────────────────────────────────────────────
export interface PFILineItem {
  productId: string;
  productName: string;
  quantityKg: number;
  unitPriceUsd: number;
  totalUsd: number;
}

export interface PFI {
  id: string;
  number: string;
  customerId: string;
  customerName: string;
  lines: PFILineItem[];
  totalUsd: number;
  currency: string;
  incoterm: string;
  paymentTerms: string;
  validityDate: string;
  remarks?: string;
  status: DocStatus;
  createdBy: string;
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
  comments?: ApprovalComment[];
}

export interface ApprovalComment {
  author: string;
  role: string;
  action: "submitted" | "approved" | "rejected" | "revision_requested" | "commented";
  comment: string;
  timestamp: string;
}

// ─── Sales Order ──────────────────────────────────────────────────────────────
export interface SalesOrder {
  id: string;
  number: string;
  pfiRef?: string;
  customerId: string;
  customerName: string;
  country: string;
  lines: PFILineItem[];
  totalUsd: number;
  commissionUsd: number;
  paymentTerms: string;
  incoterm: string;
  etd: string;
  status: DocStatus | "processing" | "dispatched" | "completed";
  anomalies?: AnomalyAlert[];
  createdBy: string;
  createdAt: string;
}

// ─── Anomaly Alert ────────────────────────────────────────────────────────────
export interface AnomalyAlert {
  code: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  acknowledged: boolean;
  triggeredAt: string;
}

// ─── Shipment & Documents ─────────────────────────────────────────────────────
export type ShipmentStage =
  | "pre_shipment"
  | "dispatch_packing"
  | "customs"
  | "shipping"
  | "final_docs"
  | "banking";

export interface ShipmentDocument {
  code: string;
  name: string;
  stage: ShipmentStage;
  status: ShipmentDocStatus;
  generatedAt?: string;
  approvedBy?: string;
  pdfUrl?: string;
}

export interface Shipment {
  id: string;
  soRef: string;
  customerId: string;
  customerName: string;
  country: string;
  product: string;
  quantityKg: number;
  totalUsd: number;
  etd: string;
  eta: string;
  vessel?: string;
  container?: string;
  blNumber?: string;
  status: "preparing" | "in_transit" | "delivered" | "on_hold";
  paymentStatus: "pending" | "partial" | "received";
  documents: ShipmentDocument[];
  docsComplete: number;
  docsTotal: number;
}

// ─── Production / Batch ───────────────────────────────────────────────────────
export type BatchStatus =
  | "planned"
  | "in_progress"
  | "qc_pending"
  | "qc_approved"
  | "qc_rejected"
  | "dispatched";

export interface Batch {
  id: string;
  batchNumber: string;
  product: string;
  soRef?: string;
  plannedQtyKg: number;
  actualQtyKg?: number;
  yieldPct?: number;
  status: BatchStatus;
  startDate: string;
  endDate?: string;
  qcResult?: "pass" | "fail";
  coaGenerated?: boolean;
}

// ─── Inventory ────────────────────────────────────────────────────────────────
export type StockCategory = "RM" | "FG";

export interface StockItem {
  id: string;
  code: string;
  name: string;
  category: StockCategory;
  currentStockKg: number;
  reorderLevelKg: number;
  lastMovementDate: string;
  location: string;
  unitCost?: number;
  lowStock: boolean;
}

// ─── Accounts ─────────────────────────────────────────────────────────────────
export interface PaymentRecord {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  amountUsd: number;
  dueDate: string;
  daysOverdue: number;
  status: "pending" | "partial" | "received";
  paymentMode: "DP" | "LC" | "Advance" | "Open Credit";
  paidAmountUsd?: number;
  paidDate?: string;
  bankRef?: string;
}

// ─── HR ───────────────────────────────────────────────────────────────────────
export type AttendanceStatus = "present" | "absent" | "half_day" | "leave" | "holiday";

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  status: AttendanceStatus;
  inTime?: string;
  outTime?: string;
  overtimeHours?: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: "CL" | "SL" | "EL";
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  appliedOn: string;
  approvedBy?: string;
}

// ─── Shared ───────────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  type: "approval" | "anomaly" | "payment" | "system" | "sync";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "APPROVE" | "REJECT" | "LOGIN" | "EXPORT";
  entityType: string;
  entityId: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
}
