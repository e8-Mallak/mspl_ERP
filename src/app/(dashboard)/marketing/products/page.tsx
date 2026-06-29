"use client";

import { useState, useMemo } from "react";
import { Search, Plus, AlertTriangle, Eye } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge, ScometBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { MOCK_PRODUCTS } from "@/lib/mock-data";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [scometFilter, setScometFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");

  const filtered = useMemo(() => {
    let data = [...MOCK_PRODUCTS];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.colourIndex.toLowerCase().includes(q) ||
        p.casNumber.toLowerCase().includes(q)
      );
    }
    if (scometFilter !== "all") data = data.filter((p) => p.scometStatus === scometFilter);
    if (statusFilter !== "all") data = data.filter((p) => p.status === statusFilter);
    return data;
  }, [search, scometFilter, statusFilter]);

  const hsnMissing = MOCK_PRODUCTS.filter((p) => p.hsnMissing).length;

  return (
    <div className="space-y-5">
      <PageHeader title="Product Master" subtitle={`${filtered.length} products`}>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New Product
        </button>
      </PageHeader>

      {/* HSN Missing Alert */}
      {hsnMissing > 0 && (
        <div className="flex items-start gap-3 p-4 bg-[#FFFBEB] border-l-4 border-[#D97706] rounded-lg">
          <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#0F172A]">
              {hsnMissing} product{hsnMissing > 1 ? "s are" : " is"} missing HSN codes
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              HSN codes are required for customs clearance. Update before creating SOs for these products.
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, code, CAS…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>
        <select value={scometFilter} onChange={(e) => setScometFilter(e.target.value)} className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white">
          <option value="all">All SCOMET Status</option>
          <option value="clear">SCOMET Clear</option>
          <option value="under_review">Under Review</option>
          <option value="flagged">Flagged</option>
        </select>
        <div className="flex rounded-md border border-[#E2E8F0] overflow-hidden">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 text-sm font-medium transition-colors ${statusFilter === s ? "bg-[#2563EB] text-white" : "bg-white text-[#475569] hover:bg-[#F1F5F9]"}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Code</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide">Product Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">Colour Index</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-32">CAS Number</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-28">HSN Code</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-36">SCOMET Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide w-24">Status</th>
                <th className="px-4 py-3 w-16" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">{p.code}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0F172A]">{p.name}</p>
                    <p className="text-xs text-[#94A3B8]">{p.ghs}</p>
                  </td>
                  <td className="px-4 py-3 text-[#475569] font-mono text-xs">{p.colourIndex}</td>
                  <td className="px-4 py-3 text-[#475569] font-mono text-xs">{p.casNumber}</td>
                  <td className="px-4 py-3">
                    {p.hsnMissing ? (
                      <span className="flex items-center gap-1 text-xs text-[#DC2626] font-medium">
                        <AlertTriangle className="w-3.5 h-3.5" /> Missing
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#475569]">{p.hsn}</span>
                    )}
                  </td>
                  <td className="px-4 py-3"><ScometBadge status={p.scometStatus} /></td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} type="generic" /></td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 text-[#94A3B8] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-md transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <EmptyState title="No products found" description="Adjust your filters or add a new product." />
          )}
        </div>
      </div>
    </div>
  );
}
