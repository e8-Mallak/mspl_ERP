"use client";

import { Star, TrendingDown, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";

const FORWARDERS = [
  { name: "Freight Solutions India", route: "JNPT → Mersin (TR)", container: "20' FCL", rateUsd: 2200, transitDays: 18, lastQuoted: "20-Jun-2026", reliability: 4.5, preferred: true },
  { name: "Maersk Line", route: "JNPT → Hamburg (DE)", container: "20' FCL", rateUsd: 3100, transitDays: 22, lastQuoted: "22-Jun-2026", reliability: 4.8, preferred: false },
  { name: "CMA CGM India", route: "JNPT → Rotterdam (NL)", container: "20' FCL", rateUsd: 2950, transitDays: 24, lastQuoted: "18-Jun-2026", reliability: 4.3, preferred: false },
  { name: "MSC India", route: "JNPT → Mersin (TR)", container: "20' FCL", rateUsd: 2400, transitDays: 20, lastQuoted: "25-Jun-2026", reliability: 4.2, preferred: false },
  { name: "Hapag-Lloyd", route: "JNPT → Houston (US)", container: "20' FCL", rateUsd: 4500, transitDays: 28, lastQuoted: "15-Jun-2026", reliability: 4.6, preferred: false },
  { name: "Evergreen Line", route: "JNPT → Amsterdam (NL)", container: "20' FCL", rateUsd: 2800, transitDays: 26, lastQuoted: "10-Jun-2026", reliability: 3.9, preferred: false },
];

export default function FreightPage() {
  const best = FORWARDERS.reduce((a, b) => a.rateUsd < b.rateUsd ? a : b);

  return (
    <div className="space-y-5">
      <PageHeader title="Freight Comparison" subtitle="Compare forwarder quotes and rates">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> Add Quote
        </button>
      </PageHeader>

      {/* AI suggestion */}
      <div className="flex items-start gap-3 p-4 bg-[#EFF6FF] border border-[#2563EB]/20 rounded-lg">
        <TrendingDown className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#0F172A]">
            Best Value: {best.name}
          </p>
          <p className="text-xs text-[#475569] mt-0.5">
            USD {best.rateUsd.toLocaleString()} · {best.transitDays} days transit · Reliability {best.reliability}/5 · Route: {best.route}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Forwarder</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Route</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Container</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Rate (USD)</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Transit (Days)</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">Reliability</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Last Quoted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {FORWARDERS.map((f, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-[#0F172A]">{f.name}</p>
                      {f.preferred && <span className="text-[10px] bg-[#FFFBEB] text-[#D97706] px-1.5 py-0.5 rounded font-semibold">Preferred</span>}
                      {f.rateUsd === best.rateUsd && <span className="text-[10px] bg-[#F0FDF4] text-[#16A34A] px-1.5 py-0.5 rounded font-semibold">Best Rate</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#475569] text-xs">{f.route}</td>
                  <td className="px-4 py-3 text-[#475569] text-xs">{f.container}</td>
                  <td className="px-4 py-3 font-bold text-[#0F172A] tabular-nums">${f.rateUsd.toLocaleString()}</td>
                  <td className="px-4 py-3 text-[#475569]">{f.transitDays}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className={`w-3 h-3 ${s < Math.floor(f.reliability) ? "text-[#D97706] fill-[#D97706]" : "text-[#E2E8F0] fill-[#E2E8F0]"}`} />
                      ))}
                      <span className="text-xs text-[#475569] ml-1">{f.reliability}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{f.lastQuoted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
