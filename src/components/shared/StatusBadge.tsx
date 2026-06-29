import { cn } from "@/lib/utils";
import type { DocStatus, ShipmentDocStatus, BatchStatus } from "@/types/mspl";

const DOC_STATUS_MAP: Record<DocStatus, { label: string; cls: string }> = {
  draft:          { label: "Draft",         cls: "status-draft" },
  pending_review: { label: "Pending Review", cls: "status-pending" },
  approved:       { label: "Approved",      cls: "status-approved" },
  rejected:       { label: "Rejected",      cls: "status-rejected" },
  revision_req:   { label: "Revision Req.", cls: "status-revision" },
  archived:       { label: "Archived",      cls: "status-archived" },
};

const SHIP_DOC_STATUS: Record<ShipmentDocStatus, { label: string; cls: string }> = {
  not_started: { label: "Not Started", cls: "status-draft" },
  draft:       { label: "Draft",       cls: "status-pending" },
  generated:   { label: "Generated",   cls: "bg-[#EFF6FF] text-[#2563EB]" },
  approved:    { label: "Approved",    cls: "status-approved" },
  sent:        { label: "Sent",        cls: "status-shipped" },
};

const BATCH_STATUS: Record<BatchStatus, { label: string; cls: string }> = {
  planned:      { label: "Planned",      cls: "status-draft" },
  in_progress:  { label: "In Progress",  cls: "bg-[#EFF6FF] text-[#2563EB]" },
  qc_pending:   { label: "QC Pending",   cls: "status-pending" },
  qc_approved:  { label: "QC Approved",  cls: "status-approved" },
  qc_rejected:  { label: "QC Rejected",  cls: "status-rejected" },
  dispatched:   { label: "Dispatched",   cls: "status-completed" },
};

interface StatusBadgeProps {
  status: string;
  type?: "doc" | "ship_doc" | "batch" | "generic";
  className?: string;
}

export function StatusBadge({ status, type = "doc", className }: StatusBadgeProps) {
  let label = status;
  let cls = "status-draft";

  if (type === "doc" && status in DOC_STATUS_MAP) {
    const s = DOC_STATUS_MAP[status as DocStatus];
    label = s.label; cls = s.cls;
  } else if (type === "ship_doc" && status in SHIP_DOC_STATUS) {
    const s = SHIP_DOC_STATUS[status as ShipmentDocStatus];
    label = s.label; cls = s.cls;
  } else if (type === "batch" && status in BATCH_STATUS) {
    const s = BATCH_STATUS[status as BatchStatus];
    label = s.label; cls = s.cls;
  } else {
    // generic fallbacks
    const generic: Record<string, string> = {
      active: "status-active", inactive: "status-inactive",
      clear: "status-approved", under_review: "status-pending", flagged: "status-rejected",
      present: "status-active", absent: "status-rejected", half_day: "status-pending",
      leave: "status-draft", pending: "status-pending", received: "status-approved",
      partial: "status-pending", overdue: "status-rejected",
      preparing: "status-pending", in_transit: "bg-[#EFF6FF] text-[#2563EB]",
      delivered: "status-approved", on_hold: "status-rejected",
      approved: "status-approved", rejected: "status-rejected",
      dispatched: "status-completed", completed: "status-completed",
      processing: "bg-[#EFF6FF] text-[#2563EB]",
    };
    cls = generic[status] ?? "status-draft";
    label = status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium leading-none", cls, className)}>
      {label}
    </span>
  );
}

interface ScometBadgeProps { status: "clear" | "under_review" | "flagged"; }
export function ScometBadge({ status }: ScometBadgeProps) {
  const map = {
    clear:        { label: "SCOMET Clear",     cls: "status-approved" },
    under_review: { label: "Under Review",      cls: "status-pending" },
    flagged:      { label: "SCOMET Flagged",   cls: "status-rejected" },
  };
  const { label, cls } = map[status];
  return <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", cls)}>{label}</span>;
}
