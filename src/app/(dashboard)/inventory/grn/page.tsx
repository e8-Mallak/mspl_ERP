import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";

const GRNS = [
  { id: "GRN-001-26", supplier: "BASF India Ltd.", items: 3, date: "24-Jun-2026", verifiedBy: "Kavita Nair", total: "4,500 kg" },
  { id: "GRN-002-26", supplier: "Sudarshan Chemical Ind.", items: 2, date: "18-Jun-2026", verifiedBy: "Kavita Nair", total: "2,000 kg" },
  { id: "GRN-003-26", supplier: "Clariant Chemicals India", items: 1, date: "10-Jun-2026", verifiedBy: "Kavita Nair", total: "1,200 kg" },
];

export default function GRNPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="GRN Log" subtitle="Goods Received Notes">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New GRN
        </button>
      </PageHeader>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">GRN Number</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Supplier</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">Items</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Total Qty</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Date</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">Verified By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {GRNS.map((g) => (
                <tr key={g.id} className="hover:bg-[#F8FAFC] cursor-pointer">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#2563EB]">{g.id}</td>
                  <td className="px-4 py-3 font-medium text-[#0F172A]">{g.supplier}</td>
                  <td className="px-4 py-3 text-[#475569]">{g.items}</td>
                  <td className="px-4 py-3 text-[#475569] tabular-nums">{g.total}</td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{g.date}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{g.verifiedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
