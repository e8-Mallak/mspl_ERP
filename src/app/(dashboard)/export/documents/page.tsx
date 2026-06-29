"use client";

import { useState } from "react";
import { FileText, CheckCircle2, Clock, Download, Eye } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_SOS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const DOCUMENTS = [
  { code: "INV", name: "Commercial Invoice", required: true },
  { code: "IB", name: "Insurance Bill", required: true },
  { code: "PL", name: "Packing List", required: true },
  { code: "CHA", name: "Letter to CHA", required: true },
  { code: "AX", name: "Annexure A", required: true },
  { code: "NH", name: "Non-Hazardous Declaration", required: false },
  { code: "SC", name: "SCOMET Declaration", required: false },
  { code: "BLD", name: "B/L Draft", required: true },
  { code: "SD", name: "Shipping Declaration", required: true },
  { code: "BOE", name: "Bill of Exchange", required: true },
  { code: "CO", name: "Certificate of Origin Request", required: false },
];

export default function DocumentsPage() {
  const [selectedSO, setSelectedSO] = useState(MOCK_SOS[0]?.number ?? "");
  const [generating, setGenerating] = useState<string[]>([]);
  const [generated, setGenerated] = useState<string[]>(["INV", "IB", "PL"]);
  const [selected, setSelected] = useState<string[]>([]);

  async function generateDoc(code: string) {
    setGenerating((prev) => [...prev, code]);
    await new Promise((r) => setTimeout(r, 1200));
    setGenerating((prev) => prev.filter((c) => c !== code));
    setGenerated((prev) => [...prev, code]);
    toast.success(`${code} generated successfully`);
  }

  async function generateSelected() {
    for (const code of selected) {
      await generateDoc(code);
    }
    setSelected([]);
  }

  function toggleSelect(code: string) {
    setSelected((prev) => prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]);
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Document Generation" subtitle="Batch-generate export documents per SO">
        <button
          disabled={selected.length === 0}
          onClick={generateSelected}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Generate Selected ({selected.length})
        </button>
      </PageHeader>

      <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
        <label className="text-xs font-semibold text-[#0F172A] mb-1.5 block">Select Sales Order</label>
        <select
          value={selectedSO}
          onChange={(e) => setSelectedSO(e.target.value)}
          className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white"
        >
          {MOCK_SOS.map((so) => (
            <option key={so.id} value={so.number}>{so.number} — {so.customerName}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-[#F1F5F9] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#0F172A]">Export Documents — {selectedSO}</h3>
          <div className="flex gap-2 text-xs text-[#94A3B8]">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" /> {generated.length} Generated</span>
            <span>· {DOCUMENTS.length - generated.length} Pending</span>
          </div>
        </div>

        <div className="divide-y divide-[#F8FAFC]">
          {DOCUMENTS.map((doc) => {
            const isGenerated = generated.includes(doc.code);
            const isGenerating = generating.includes(doc.code);
            const isSelected = selected.includes(doc.code);

            return (
              <div key={doc.code} className={cn("flex items-center gap-3 px-5 py-3 transition-colors", isSelected && "bg-[#EFF6FF]")}>
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => !isGenerated && toggleSelect(doc.code)}
                  disabled={isGenerated}
                  className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB] cursor-pointer disabled:opacity-40"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#475569] w-12">{doc.code}</span>
                    <span className="text-sm font-medium text-[#0F172A]">{doc.name}</span>
                    {doc.required && <span className="text-[10px] bg-[#EFF6FF] text-[#2563EB] px-1.5 py-0.5 rounded font-medium">Required</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {isGenerated ? (
                    <>
                      <StatusBadge status="generated" type="ship_doc" />
                      <button className="p-1.5 text-[#94A3B8] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-[#94A3B8] hover:text-[#16A34A] hover:bg-[#F0FDF4] rounded transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </>
                  ) : isGenerating ? (
                    <div className="flex items-center gap-1.5 text-xs text-[#2563EB]">
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Generating…
                    </div>
                  ) : (
                    <button
                      onClick={() => generateDoc(doc.code)}
                      className="px-3 py-1.5 text-xs border border-[#2563EB] text-[#2563EB] rounded-md hover:bg-[#2563EB] hover:text-white transition-colors font-medium"
                    >
                      Generate
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
