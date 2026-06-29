"use client";

import { useState } from "react";
import { Plus, Download, FileText, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ApprovalFlow } from "@/components/shared/ApprovalFlow";
import { EmptyState } from "@/components/shared/EmptyState";
import { MOCK_PFIS } from "@/lib/mock-data";
import type { PFI } from "@/types/mspl";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function PFIPage() {
  const [pfis, setPfis] = useState<PFI[]>(MOCK_PFIS);
  const [selected, setSelected] = useState<PFI | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = statusFilter === "all" ? pfis : pfis.filter((p) => p.status === statusFilter);

  function handleApprove(id: string, comment: string) {
    setPfis((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p, status: "approved",
              comments: [...(p.comments ?? []), { author: "Rajiv Mallak", role: "Director", action: "approved", comment, timestamp: new Date().toLocaleString() }],
            }
          : p
      )
    );
    if (selected?.id === id) setSelected((s) => s ? { ...s, status: "approved" } : null);
    toast.success("PFI approved successfully");
  }

  function handleReject(id: string, comment: string) {
    setPfis((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: "rejected", comments: [...(p.comments ?? []), { author: "Rajiv Mallak", role: "Director", action: "rejected", comment, timestamp: new Date().toLocaleString() }] } : p
      )
    );
    if (selected?.id === id) setSelected((s) => s ? { ...s, status: "rejected" } : null);
    toast.error("PFI rejected");
  }

  const statusCounts = {
    all: pfis.length,
    draft: pfis.filter((p) => p.status === "draft").length,
    pending_review: pfis.filter((p) => p.status === "pending_review").length,
    approved: pfis.filter((p) => p.status === "approved").length,
    rejected: pfis.filter((p) => p.status === "rejected").length,
  };

  return (
    <div className="space-y-5">
      <PageHeader title="PFI Register" subtitle="Proforma Invoice management">
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors"
        >
          <Plus className="w-4 h-4" /> New PFI
        </button>
      </PageHeader>

      {/* Status filter tabs */}
      <div className="flex gap-1 bg-white rounded-lg border border-[#E2E8F0] p-1">
        {[
          { key: "all", label: "All" },
          { key: "draft", label: "Draft" },
          { key: "pending_review", label: "Pending Review" },
          { key: "approved", label: "Approved" },
          { key: "rejected", label: "Rejected" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setStatusFilter(key)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
              statusFilter === key ? "bg-[#2563EB] text-white" : "text-[#475569] hover:bg-[#F1F5F9]"
            )}
          >
            {label}
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-semibold",
              statusFilter === key ? "bg-white/20 text-white" : "bg-[#F1F5F9] text-[#94A3B8]")}>
              {statusCounts[key as keyof typeof statusCounts]}
            </span>
          </button>
        ))}
      </div>

      <div className={cn("grid gap-6", selected ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1")}>
        {/* List */}
        <div className={selected ? "lg:col-span-2" : ""}>
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">PFI Number</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Products</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Total USD</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F8FAFC]">
                  {filtered.map((pfi) => (
                    <tr
                      key={pfi.id}
                      onClick={() => setSelected(selected?.id === pfi.id ? null : pfi)}
                      className={cn("cursor-pointer transition-colors", selected?.id === pfi.id ? "bg-[#EFF6FF]" : "hover:bg-[#F8FAFC]")}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-[#94A3B8] shrink-0" />
                          <span className="font-mono text-xs font-semibold text-[#2563EB]">{pfi.number}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#0F172A] truncate max-w-48">{pfi.customerName}</p>
                        <p className="text-xs text-[#94A3B8]">{pfi.paymentTerms} · {pfi.incoterm}</p>
                      </td>
                      <td className="px-4 py-3 text-[#475569]">{pfi.lines.length} item{pfi.lines.length > 1 ? "s" : ""}</td>
                      <td className="px-4 py-3 font-semibold text-[#0F172A] tabular-nums">
                        ${pfi.totalUsd.toLocaleString()}
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={pfi.status} type="doc" /></td>
                      <td className="px-4 py-3 text-xs text-[#94A3B8]">{pfi.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <EmptyState
                  title="No PFIs found"
                  description="Create your first Proforma Invoice."
                  action={<button onClick={() => setShowCreate(true)} className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8]"><Plus className="w-4 h-4" /> New PFI</button>}
                />
              )}
            </div>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#0F172A]">PFI Detail</h3>
                <button onClick={() => setSelected(null)} className="text-[#94A3B8] hover:text-[#475569] text-xs">Close ✕</button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94A3B8]">Number</span>
                  <span className="font-mono font-semibold text-[#2563EB] text-xs">{selected.number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94A3B8]">Customer</span>
                  <span className="font-medium text-[#0F172A] text-right max-w-40 text-xs">{selected.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94A3B8]">Payment Terms</span>
                  <span className="text-xs text-[#475569]">{selected.paymentTerms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94A3B8]">Incoterm</span>
                  <span className="text-xs text-[#475569]">{selected.incoterm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#94A3B8]">Valid Until</span>
                  <span className="text-xs text-[#475569]">{selected.validityDate}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
                <p className="text-xs font-semibold text-[#0F172A] mb-2">Line Items</p>
                <div className="space-y-2">
                  {selected.lines.map((line, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <div className="min-w-0">
                        <p className="font-medium text-[#0F172A] truncate">{line.productName}</p>
                        <p className="text-[#94A3B8]">{line.quantityKg.toLocaleString()} kg @ ${line.unitPriceUsd}/kg</p>
                      </div>
                      <p className="font-semibold text-[#0F172A] ml-3 shrink-0">${line.totalUsd.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-2 border-t border-[#F1F5F9] mt-2">
                  <span className="text-sm font-semibold text-[#0F172A]">Total</span>
                  <span className="text-sm font-bold text-[#0F172A]">${selected.totalUsd.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-sm text-[#475569] rounded-lg hover:bg-[#F1F5F9] transition-colors text-xs">
                  <FileText className="w-3.5 h-3.5" /> Preview PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-sm text-[#475569] rounded-lg hover:bg-[#F1F5F9] transition-colors text-xs">
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
              </div>
            </div>

            {/* Approval */}
            <ApprovalFlow
              documentNumber={selected.number}
              status={selected.status as any}
              submittedBy={selected.createdBy}
              submittedAt={selected.createdAt}
              comments={selected.comments}
              canActOn={selected.status === "pending_review"}
              onApprove={(c) => handleApprove(selected.id, c)}
              onReject={(c) => handleReject(selected.id, c)}
              onRevision={(c) => toast.info("Revision requested — " + c)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
