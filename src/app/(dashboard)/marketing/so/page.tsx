"use client";

import { useState } from "react";
import { Plus, Download, ShoppingBag, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { AnomalyBanner } from "@/components/shared/AnomalyBanner";
import { EmptyState } from "@/components/shared/EmptyState";
import { MOCK_SOS } from "@/lib/mock-data";
import type { SalesOrder, AnomalyAlert } from "@/types/mspl";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function SOPage() {
  const [sos, setSos] = useState<SalesOrder[]>(MOCK_SOS);
  const [selected, setSelected] = useState<SalesOrder | null>(null);

  function acknowledgeAnomaly(soId: string, code: string) {
    setSos((prev) =>
      prev.map((so) =>
        so.id === soId
          ? { ...so, anomalies: so.anomalies?.map((a) => a.code === code ? { ...a, acknowledged: true } : a) }
          : so
      )
    );
    if (selected?.id === soId) {
      setSelected((s) => s ? { ...s, anomalies: s.anomalies?.map((a) => a.code === code ? { ...a, acknowledged: true } : a) } : null);
    }
    toast.success(`Anomaly ${code} acknowledged and overridden`);
  }

  const totalValue = sos.reduce((acc, s) => acc + s.totalUsd, 0);

  return (
    <div className="space-y-5">
      <PageHeader title="SO Register" subtitle="Sales Order management">
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <Download className="w-4 h-4" /> Export
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New SO
        </button>
      </PageHeader>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total SOs", value: sos.length, color: "text-[#0F172A]" },
          { label: "Total Value", value: `$${totalValue.toLocaleString()}`, color: "text-[#2563EB]" },
          { label: "Pending Approval", value: sos.filter((s) => s.status === "draft").length, color: "text-[#D97706]" },
          { label: "Active Anomalies", value: sos.reduce((acc, s) => acc + (s.anomalies?.filter((a) => !a.acknowledged).length ?? 0), 0), color: "text-[#DC2626]" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <p className="text-xs text-[#94A3B8] uppercase tracking-wide">{s.label}</p>
            <p className={`text-xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className={cn("grid gap-6", selected ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1")}>
        <div className={selected ? "lg:col-span-2" : ""}>
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">SO Number</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Country</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Total USD</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">ETD</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">Status</th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F8FAFC]">
                  {sos.map((so) => {
                    const activeAnomalies = so.anomalies?.filter((a) => !a.acknowledged) ?? [];
                    return (
                      <tr
                        key={so.id}
                        onClick={() => setSelected(selected?.id === so.id ? null : so)}
                        className={cn("cursor-pointer transition-colors", selected?.id === so.id ? "bg-[#EFF6FF]" : "hover:bg-[#F8FAFC]")}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <ShoppingBag className="w-4 h-4 text-[#94A3B8]" />
                            <span className="font-mono text-xs font-semibold text-[#2563EB]">{so.number}</span>
                          </div>
                          {so.pfiRef && <p className="text-[10px] text-[#94A3B8] mt-0.5 ml-6">PFI: {so.pfiRef}</p>}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#0F172A] truncate max-w-40">{so.customerName}</p>
                          <p className="text-xs text-[#94A3B8]">{so.paymentTerms}</p>
                        </td>
                        <td className="px-4 py-3 text-[#475569] text-xs">{so.country}</td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#0F172A]">${so.totalUsd.toLocaleString()}</p>
                          {so.commissionUsd > 0 && (
                            <p className="text-[10px] text-[#94A3B8]">Comm: ${so.commissionUsd.toFixed(2)}</p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#475569]">{so.etd}</td>
                        <td className="px-4 py-3"><StatusBadge status={so.status} type="doc" /></td>
                        <td className="px-4 py-3">
                          {activeAnomalies.length > 0 && (
                            <span title={`${activeAnomalies.length} anomaly alert${activeAnomalies.length > 1 ? "s" : ""}`}>
                              <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {sos.length === 0 && <EmptyState title="No sales orders yet" description="Create your first Sales Order." />}
            </div>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#0F172A]">SO Detail</h3>
                <button onClick={() => setSelected(null)} className="text-[#94A3B8] hover:text-[#475569] text-xs">✕</button>
              </div>

              {selected.anomalies && selected.anomalies.length > 0 && (
                <AnomalyBanner
                  anomalies={selected.anomalies}
                  onAcknowledge={(code) => acknowledgeAnomaly(selected.id, code)}
                />
              )}

              <div className="space-y-3 text-sm">
                {[
                  ["SO Number", selected.number],
                  ["PFI Ref", selected.pfiRef ?? "—"],
                  ["Customer", selected.customerName],
                  ["Country", selected.country],
                  ["Payment Terms", selected.paymentTerms],
                  ["Incoterm", selected.incoterm],
                  ["ETD", selected.etd],
                  ["Commission", `$${selected.commissionUsd.toFixed(2)}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-[#94A3B8] text-xs">{k}</span>
                    <span className="text-xs font-medium text-[#0F172A] text-right">{v}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
                <p className="text-xs font-semibold text-[#0F172A] mb-2">Line Items</p>
                {selected.lines.map((l, i) => (
                  <div key={i} className="flex justify-between text-xs mb-2">
                    <div>
                      <p className="font-medium">{l.productName}</p>
                      <p className="text-[#94A3B8]">{l.quantityKg.toLocaleString()} kg @ ${l.unitPriceUsd}/kg</p>
                    </div>
                    <p className="font-semibold">${l.totalUsd.toLocaleString()}</p>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-[#F1F5F9]">
                  <span className="text-sm font-semibold">Total USD</span>
                  <span className="text-sm font-bold">${selected.totalUsd.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => toast.success("Document generation initiated for " + selected.number)}
                className="mt-4 w-full flex items-center justify-center gap-1.5 px-4 py-2 bg-[#1B2A4A] text-white text-sm font-semibold rounded-lg hover:bg-[#253A66] transition-colors"
              >
                Generate Export Documents
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
