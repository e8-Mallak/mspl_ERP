"use client";

import { useState } from "react";
import { Ship, FileText, CheckCircle2, Clock, ChevronDown, ChevronRight, Download, Package, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { MOCK_SHIPMENTS } from "@/lib/mock-data";
import type { Shipment, ShipmentDocument, ShipmentStage } from "@/types/mspl";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STAGES: { key: ShipmentStage; label: string; short: string; count: number }[] = [
  { key: "pre_shipment",     label: "Pre-Shipment",          short: "Pre-Ship", count: 4 },
  { key: "dispatch_packing", label: "Dispatch & Packing",    short: "Dispatch", count: 5 },
  { key: "customs",          label: "Customs / CHA",         short: "Customs",  count: 4 },
  { key: "shipping",         label: "Shipping",              short: "Shipping", count: 4 },
  { key: "final_docs",       label: "Final Documents",       short: "Final",    count: 5 },
  { key: "banking",          label: "Post-Shipment Banking", short: "Banking",  count: 4 },
];

function stageProgress(docs: ShipmentDocument[], stage: ShipmentStage) {
  const stageDocs = docs.filter((d) => d.stage === stage);
  if (!stageDocs.length) return "locked";
  const approved = stageDocs.filter((d) => d.status === "approved" || d.status === "sent").length;
  if (approved === stageDocs.length) return "complete";
  if (stageDocs.some((d) => d.status !== "not_started")) return "active";
  return "pending";
}

function DocStatusIcon({ status }: { status: string }) {
  if (status === "approved" || status === "sent") return <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />;
  if (status === "generated") return <FileText className="w-4 h-4 text-[#2563EB]" />;
  if (status === "draft") return <Clock className="w-4 h-4 text-[#D97706]" />;
  return <div className="w-4 h-4 rounded-full border-2 border-[#E2E8F0]" />;
}

export default function ShipmentsPage() {
  const [shipments] = useState<Shipment[]>(MOCK_SHIPMENTS);
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [openStages, setOpenStages] = useState<ShipmentStage[]>(["pre_shipment", "dispatch_packing"]);

  function toggleStage(stage: ShipmentStage) {
    setOpenStages((prev) => prev.includes(stage) ? prev.filter((s) => s !== stage) : [...prev, stage]);
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Shipment Tracker" subtitle="26-document shipment management">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          + New Shipment
        </button>
      </PageHeader>

      <div className={cn("grid gap-6", selected ? "grid-cols-1 xl:grid-cols-5" : "grid-cols-1")}>
        {/* List */}
        <div className={selected ? "xl:col-span-2" : ""}>
          <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">SO Ref</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Customer</th>
                    {!selected && <>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">ETD</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">Docs Progress</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Payment</th>
                    </>}
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F8FAFC]">
                  {shipments.map((sh) => (
                    <tr
                      key={sh.id}
                      onClick={() => setSelected(selected?.id === sh.id ? null : sh)}
                      className={cn("cursor-pointer transition-colors", selected?.id === sh.id ? "bg-[#EFF6FF]" : "hover:bg-[#F8FAFC]")}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <Ship className="w-3.5 h-3.5 text-[#94A3B8]" />
                          <span className="font-mono text-xs font-semibold text-[#2563EB]">{sh.soRef}</span>
                        </div>
                        {sh.blNumber && <p className="text-[10px] text-[#94A3B8] mt-0.5 ml-5">BL: {sh.blNumber}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#0F172A] text-xs truncate max-w-32">{sh.customerName}</p>
                        <p className="text-[10px] text-[#94A3B8]">{sh.country}</p>
                      </td>
                      {!selected && <>
                        <td className="px-4 py-3 text-xs text-[#475569]">{sh.etd}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-[#F1F5F9] rounded-full h-1.5">
                              <div
                                className="bg-[#2563EB] h-1.5 rounded-full transition-all"
                                style={{ width: `${(sh.docsComplete / sh.docsTotal) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-[#475569] shrink-0">{sh.docsComplete}/{sh.docsTotal}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><StatusBadge status={sh.paymentStatus} type="generic" /></td>
                      </>}
                      <td className="px-4 py-3"><StatusBadge status={sh.status} type="generic" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {shipments.length === 0 && <EmptyState title="No shipments yet" />}
            </div>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="xl:col-span-3 space-y-4">
            {/* Header card */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">{selected.soRef}</h3>
                  <p className="text-sm text-[#475569]">{selected.customerName} · {selected.country}</p>
                </div>
                <button onClick={() => setSelected(null)} className="text-[#94A3B8] hover:text-[#475569] text-xs">✕</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                {[
                  ["Product", selected.product],
                  ["Qty", `${selected.quantityKg.toLocaleString()} kg`],
                  ["Value", `$${selected.totalUsd.toLocaleString()}`],
                  ["ETD", selected.etd],
                  ["ETA", selected.eta],
                  ["Vessel", selected.vessel ?? "TBD"],
                  ["Container", selected.container ?? "TBD"],
                  ["BL Number", selected.blNumber ?? "Pending"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[#94A3B8] mb-0.5">{k}</p>
                    <p className="font-semibold text-[#0F172A]">{v}</p>
                  </div>
                ))}
              </div>
              {/* Doc progress */}
              <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#0F172A]">Documents Complete</span>
                  <span className="text-xs text-[#475569]">{selected.docsComplete} / {selected.docsTotal}</span>
                </div>
                <div className="w-full bg-[#F1F5F9] rounded-full h-2">
                  <div
                    className="bg-[#2563EB] h-2 rounded-full transition-all"
                    style={{ width: `${(selected.docsComplete / selected.docsTotal) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Stage timeline */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-[#F1F5F9]">
                <h3 className="text-sm font-semibold text-[#0F172A]">6-Stage Document Timeline</h3>
              </div>

              {/* Horizontal stepper */}
              <div className="px-5 py-3 border-b border-[#F1F5F9] overflow-x-auto">
                <div className="flex items-center min-w-max gap-0">
                  {STAGES.map((stage, i) => {
                    const prog = stageProgress(selected.documents, stage.key);
                    return (
                      <div key={stage.key} className="flex items-center">
                        <button
                          onClick={() => toggleStage(stage.key)}
                          className={cn(
                            "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                            prog === "complete" ? "text-[#16A34A]" :
                            prog === "active" ? "text-[#2563EB]" :
                            prog === "pending" ? "text-[#D97706]" : "text-[#94A3B8]"
                          )}
                        >
                          <div className={cn(
                            "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold",
                            prog === "complete" ? "bg-[#F0FDF4] text-[#16A34A]" :
                            prog === "active" ? "bg-[#EFF6FF] text-[#2563EB]" :
                            prog === "pending" ? "bg-[#FFFBEB] text-[#D97706]" : "bg-[#F1F5F9] text-[#94A3B8]"
                          )}>
                            {i + 1}
                          </div>
                          <span className="text-[10px] font-medium">{stage.short}</span>
                        </button>
                        {i < STAGES.length - 1 && (
                          <div className={cn("w-6 h-px mx-1", prog === "complete" ? "bg-[#16A34A]" : "bg-[#E2E8F0]")} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stage documents */}
              <div className="divide-y divide-[#F8FAFC]">
                {STAGES.map((stage) => {
                  const stageDocs = selected.documents.filter((d) => d.stage === stage.key);
                  const isOpen = openStages.includes(stage.key);
                  const prog = stageProgress(selected.documents, stage.key);

                  if (stageDocs.length === 0 && prog === "locked") {
                    return (
                      <div key={stage.key} className="flex items-center gap-3 px-5 py-3 opacity-50">
                        <div className="w-4 h-4 rounded-full border-2 border-[#E2E8F0]" />
                        <span className="text-xs text-[#94A3B8]">{stage.label} — Locked</span>
                      </div>
                    );
                  }

                  return (
                    <div key={stage.key}>
                      <button
                        onClick={() => toggleStage(stage.key)}
                        className="w-full flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          {isOpen ? <ChevronDown className="w-4 h-4 text-[#94A3B8]" /> : <ChevronRight className="w-4 h-4 text-[#94A3B8]" />}
                          <span className="text-sm font-semibold text-[#0F172A]">{stage.label}</span>
                          <span className="text-xs text-[#94A3B8]">({stageDocs.length} docs)</span>
                        </div>
                        <div className={cn("w-2 h-2 rounded-full",
                          prog === "complete" ? "bg-[#16A34A]" :
                          prog === "active" ? "bg-[#2563EB]" :
                          prog === "pending" ? "bg-[#D97706]" : "bg-[#E2E8F0]"
                        )} />
                      </button>

                      {isOpen && stageDocs.length > 0 && (
                        <div className="px-5 pb-3 space-y-2">
                          {stageDocs.map((doc) => (
                            <div key={doc.code} className="flex items-center justify-between py-2 px-3 bg-[#F8FAFC] rounded-lg">
                              <div className="flex items-center gap-2.5">
                                <DocStatusIcon status={doc.status} />
                                <div>
                                  <p className="text-xs font-semibold text-[#0F172A]">{doc.name}</p>
                                  <p className="text-[10px] text-[#94A3B8]">{doc.code}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <StatusBadge status={doc.status} type="ship_doc" />
                                {doc.status === "not_started" ? (
                                  <button
                                    onClick={() => toast.success(`Generating ${doc.name}…`)}
                                    className="text-xs px-2.5 py-1 bg-[#2563EB] text-white rounded-md hover:bg-[#1D4ED8] transition-colors"
                                  >
                                    Generate
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => toast.success(`Downloading ${doc.name}…`)}
                                    className="p-1 text-[#94A3B8] hover:text-[#2563EB] transition-colors"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
