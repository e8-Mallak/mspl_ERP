"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, FileText, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_BATCHES } from "@/lib/mock-data";
import { toast } from "sonner";

const QC_PARAMS = [
  { name: "Tinting Strength (%)", unit: "%", min: 95, max: 105, value: 102 },
  { name: "Oil Absorption (g/100g)", unit: "g/100g", min: 35, max: 55, value: 42 },
  { name: "Moisture Content (%)", unit: "%", min: 0, max: 1.0, value: 0.4 },
  { name: "Residue on 45μ Sieve (%)", unit: "%", min: 0, max: 0.3, value: 0.18 },
  { name: "Density (g/cm³)", unit: "g/cm³", min: 1.45, max: 1.60, value: 1.52 },
  { name: "Appearance", unit: "visual", min: 0, max: 0, value: 0, isVisual: true },
];

export default function QCPage() {
  const [selectedBatch, setSelectedBatch] = useState(MOCK_BATCHES[0]?.batchNumber ?? "");

  const qcBatches = MOCK_BATCHES.filter((b) => ["qc_pending", "qc_approved", "qc_rejected"].includes(b.status));

  return (
    <div className="space-y-5">
      <PageHeader title="QC Planning" subtitle="Quality control test entry and COA generation">
        <button onClick={() => toast.success("COA generated!")} className="flex items-center gap-1.5 px-4 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <FileText className="w-4 h-4" /> Generate COA
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New QC Entry
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Batch list */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-[#F1F5F9]">
            <h3 className="text-sm font-semibold text-[#0F172A]">QC Queue</h3>
          </div>
          <div className="divide-y divide-[#F8FAFC]">
            {qcBatches.map((b) => (
              <div
                key={b.id}
                onClick={() => setSelectedBatch(b.batchNumber)}
                className={`px-4 py-3 cursor-pointer transition-colors ${selectedBatch === b.batchNumber ? "bg-[#EFF6FF]" : "hover:bg-[#F8FAFC]"}`}
              >
                <p className="font-mono text-xs font-semibold text-[#2563EB]">{b.batchNumber}</p>
                <p className="text-xs text-[#475569] mt-0.5">{b.product}</p>
                <div className="mt-1.5"><StatusBadge status={b.status} type="batch" /></div>
              </div>
            ))}
          </div>
        </div>

        {/* QC Entry */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-[#E2E8F0] shadow-sm">
          <div className="px-5 py-4 border-b border-[#F1F5F9]">
            <h3 className="text-sm font-semibold text-[#0F172A]">Test Parameters — {selectedBatch}</h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">Pigment Yellow 83 · Batch size: 5,080 kg</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Parameter</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-20">Spec Min</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-20">Spec Max</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Actual</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-20">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FAFC]">
                {QC_PARAMS.map((p) => {
                  const pass = p.isVisual ? true : p.value >= p.min && p.value <= p.max;
                  return (
                    <tr key={p.name} className={`transition-colors ${!pass ? "bg-[#FEF2F2]" : "hover:bg-[#F8FAFC]"}`}>
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{p.name}</td>
                      <td className="px-4 py-3 text-[#94A3B8] text-xs">{p.isVisual ? "—" : p.min} {p.unit !== "visual" && p.unit}</td>
                      <td className="px-4 py-3 text-[#94A3B8] text-xs">{p.isVisual ? "—" : p.max} {p.unit !== "visual" && p.unit}</td>
                      <td className="px-4 py-3">
                        {p.isVisual ? (
                          <span className="text-xs text-[#16A34A] font-medium">Conforming</span>
                        ) : (
                          <span className={`font-semibold tabular-nums text-sm ${pass ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
                            {p.value} {p.unit}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {pass
                          ? <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                          : <XCircle className="w-4 h-4 text-[#DC2626]" />
                        }
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-4 border-t border-[#F1F5F9] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
              <span className="text-sm font-semibold text-[#16A34A]">Overall Result: PASS</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toast.error("Batch rejected")} className="px-4 py-2 border border-[#DC2626]/30 text-[#DC2626] text-sm rounded-lg hover:bg-[#FEF2F2] transition-colors">Reject Batch</button>
              <button onClick={() => toast.success("Batch QC approved. COA can now be generated.")} className="px-4 py-2 bg-[#16A34A] text-white text-sm font-semibold rounded-lg hover:bg-[#15803D] transition-colors">Approve Batch</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
