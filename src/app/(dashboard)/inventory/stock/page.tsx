"use client";

import { useState } from "react";
import { AlertTriangle, ArrowDownToLine, ArrowUpFromLine, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { MOCK_STOCK } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function StockPage() {
  const [tab, setTab] = useState<"RM" | "FG">("FG");
  const items = MOCK_STOCK.filter((s) => s.category === tab);
  const lowStock = items.filter((s) => s.lowStock);

  return (
    <div className="space-y-5">
      <PageHeader title="Stock Register" subtitle="Inventory stock levels and movements">
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <ArrowDownToLine className="w-4 h-4" /> Record Inward
        </button>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <ArrowUpFromLine className="w-4 h-4" /> Record Outward
        </button>
      </PageHeader>

      {lowStock.length > 0 && (
        <div className="flex items-start gap-3 p-4 bg-[#FFFBEB] border-l-4 border-[#D97706] rounded-lg">
          <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">{lowStock.length} items below reorder level</p>
            <p className="text-xs text-[#475569] mt-0.5">{lowStock.map((s) => s.name).join(", ")}</p>
          </div>
        </div>
      )}

      <div className="flex gap-1 bg-white rounded-lg border border-[#E2E8F0] p-1 w-fit">
        {(["FG", "RM"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors",
              tab === t ? "bg-[#2563EB] text-white" : "text-[#475569] hover:bg-[#F1F5F9]")}>
            {t === "FG" ? "Finished Goods" : "Raw Materials"}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">Item Code</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Item Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">Current Stock</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Reorder Level</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">Last Movement</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Location</th>
                <th className="px-4 py-3 w-20" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {items.map((s) => (
                <tr key={s.id} className={cn("hover:bg-[#F8FAFC] transition-colors", s.lowStock && "bg-[#FFFBEB]")}>
                  <td className="px-4 py-3 font-mono text-xs text-[#475569]">{s.code}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0F172A]">{s.name}</p>
                    {s.lowStock && (
                      <div className="flex items-center gap-1 mt-0.5">
                        <AlertTriangle className="w-3 h-3 text-[#D97706]" />
                        <span className="text-[10px] text-[#D97706] font-medium">Low Stock</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("font-bold tabular-nums", s.lowStock ? "text-[#DC2626]" : "text-[#16A34A]")}>
                      {s.currentStockKg.toLocaleString()} kg
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#94A3B8] tabular-nums">{s.reorderLevelKg.toLocaleString()} kg</td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{s.lastMovementDate}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{s.location}</td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-[#2563EB] hover:underline">History</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
