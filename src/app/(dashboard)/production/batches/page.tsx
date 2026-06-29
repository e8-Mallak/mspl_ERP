"use client";

import { Plus, FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_BATCHES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function BatchesPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Batch Register" subtitle="Production batch management">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New Batch
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Batches", value: MOCK_BATCHES.length },
          { label: "In Progress", value: MOCK_BATCHES.filter((b) => b.status === "in_progress").length, color: "text-[#2563EB]" },
          { label: "QC Pending", value: MOCK_BATCHES.filter((b) => b.status === "qc_pending").length, color: "text-[#D97706]" },
          { label: "QC Approved", value: MOCK_BATCHES.filter((b) => b.status === "qc_approved").length, color: "text-[#16A34A]" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <p className="text-xs text-[#94A3B8] uppercase tracking-wide">{s.label}</p>
            <p className={cn("text-2xl font-bold mt-1", s.color ?? "text-[#0F172A]")}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Batch Number</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Product</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">SO Ref</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Planned Qty</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Actual Qty</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Yield %</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Start Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_BATCHES.map((b) => (
                <tr key={b.id} className="hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FlaskConical className="w-4 h-4 text-[#94A3B8]" />
                      <span className="font-mono text-xs font-semibold text-[#2563EB]">{b.batchNumber}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-[#0F172A]">{b.product}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{b.soRef ?? "—"}</td>
                  <td className="px-4 py-3 text-[#475569] tabular-nums">{b.plannedQtyKg.toLocaleString()} kg</td>
                  <td className="px-4 py-3 text-[#475569] tabular-nums">{b.actualQtyKg ? `${b.actualQtyKg.toLocaleString()} kg` : "—"}</td>
                  <td className="px-4 py-3">
                    {b.yieldPct !== undefined ? (
                      <span className={cn("font-semibold tabular-nums", b.yieldPct >= 95 ? "text-[#16A34A]" : b.yieldPct >= 90 ? "text-[#D97706]" : "text-[#DC2626]")}>
                        {b.yieldPct.toFixed(1)}%
                      </span>
                    ) : "—"}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} type="batch" /></td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{b.startDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
