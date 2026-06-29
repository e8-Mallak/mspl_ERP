"use client";
import { useState } from "react";
import { CheckCircle, XCircle, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import type { DocStatus, ApprovalComment } from "@/types/mspl";
import { cn } from "@/lib/utils";

interface ApprovalFlowProps {
  documentNumber: string;
  status: DocStatus;
  submittedBy: string;
  submittedAt: string;
  comments?: ApprovalComment[];
  onApprove?: (comment: string) => void;
  onReject?: (comment: string) => void;
  onRevision?: (comment: string) => void;
  canActOn?: boolean;
}

const ACTION_ICONS: Record<string, React.ReactNode> = {
  submitted: <div className="w-2 h-2 rounded-full bg-[#94A3B8]" />,
  approved:  <CheckCircle className="w-3.5 h-3.5 text-[#16A34A]" />,
  rejected:  <XCircle className="w-3.5 h-3.5 text-[#DC2626]" />,
  revision_requested: <RotateCcw className="w-3.5 h-3.5 text-[#D97706]" />,
  commented: <div className="w-2 h-2 rounded-full bg-[#2563EB]" />,
};

export function ApprovalFlow({
  documentNumber, status, submittedBy, submittedAt,
  comments = [], onApprove, onReject, onRevision, canActOn = true,
}: ApprovalFlowProps) {
  const [comment, setComment] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);
  const isPending = status === "pending_review";

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide font-medium">Document</p>
          <p className="text-sm font-semibold text-[#0F172A]">{documentNumber}</p>
        </div>
        <StatusBadge status={status} type="doc" />
      </div>

      <p className="text-xs text-[#475569] mb-3">
        Submitted by <span className="font-medium">{submittedBy}</span> on {submittedAt}
      </p>

      {isPending && canActOn && (
        <>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment (optional)..."
            rows={2}
            className="w-full text-sm border border-[#E2E8F0] rounded-md px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
          />
          <div className="flex gap-2">
            <button
              onClick={() => onApprove?.(comment)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F0FDF4] text-[#16A34A] border border-[#16A34A]/20 rounded-md text-sm font-medium hover:bg-[#16A34A] hover:text-white transition-colors"
            >
              <CheckCircle className="w-3.5 h-3.5" /> Approve
            </button>
            <button
              onClick={() => onReject?.(comment)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/20 rounded-md text-sm font-medium hover:bg-[#DC2626] hover:text-white transition-colors"
            >
              <XCircle className="w-3.5 h-3.5" /> Reject
            </button>
            <button
              onClick={() => onRevision?.(comment)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFBEB] text-[#D97706] border border-[#D97706]/20 rounded-md text-sm font-medium hover:bg-[#D97706] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Request Revision
            </button>
          </div>
        </>
      )}

      {comments.length > 0 && (
        <div className="mt-3 pt-3 border-t border-[#F1F5F9]">
          <button
            onClick={() => setHistoryOpen(!historyOpen)}
            className="flex items-center gap-1 text-xs text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            {historyOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {historyOpen ? "Hide" : "Show"} history ({comments.length})
          </button>
          {historyOpen && (
            <div className="mt-3 space-y-3">
              {comments.map((c, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="mt-1">{ACTION_ICONS[c.action] ?? ACTION_ICONS.commented}</div>
                  <div>
                    <p className="text-xs font-medium text-[#0F172A]">{c.author} <span className="text-[#94A3B8] font-normal">({c.role})</span></p>
                    {c.comment && <p className="text-xs text-[#475569] mt-0.5">{c.comment}</p>}
                    <p className="text-[10px] text-[#94A3B8] mt-0.5">{c.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
