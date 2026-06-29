"use client";

import { useState, useMemo } from "react";
import { Search, Plus, Download, Globe, CreditCard, ChevronUp, ChevronDown, Eye } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { MOCK_CUSTOMERS } from "@/lib/mock-data";
import type { Customer } from "@/types/mspl";

type SortKey = keyof Customer;

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("companyName");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const pageSize = 25;

  const countries = useMemo(() => Array.from(new Set(MOCK_CUSTOMERS.map((c) => c.country))).sort(), []);
  const paymentTerms = useMemo(() => Array.from(new Set(MOCK_CUSTOMERS.map((c) => c.paymentTerms))).sort(), []);

  const filtered = useMemo(() => {
    let data = [...MOCK_CUSTOMERS];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter((c) =>
        c.companyName.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.primaryContact.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") data = data.filter((c) => c.status === statusFilter);
    if (countryFilter !== "all") data = data.filter((c) => c.country === countryFilter);
    if (paymentFilter !== "all") data = data.filter((c) => c.paymentTerms === paymentFilter);

    data.sort((a, b) => {
      const av = a[sortKey] as string | number;
      const bv = b[sortKey] as string | number;
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return data;
  }, [search, statusFilter, countryFilter, paymentFilter, sortKey, sortDir]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (col !== sortKey) return <ChevronUp className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100" />;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-[#2563EB]" /> : <ChevronDown className="w-3 h-3 text-[#2563EB]" />;
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Customer Master" subtitle={`${filtered.length} customers`}>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> New Customer
        </button>
      </PageHeader>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search company, code, contact…"
            className="w-full pl-9 pr-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>
        <select value={countryFilter} onChange={(e) => { setCountryFilter(e.target.value); setPage(1); }} className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white">
          <option value="all">All Countries</option>
          {countries.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={paymentFilter} onChange={(e) => { setPaymentFilter(e.target.value); setPage(1); }} className="px-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white">
          <option value="all">All Payment Terms</option>
          {paymentTerms.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <div className="flex rounded-md border border-[#E2E8F0] overflow-hidden">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-2 text-sm font-medium transition-colors ${statusFilter === s ? "bg-[#2563EB] text-white" : "bg-white text-[#475569] hover:bg-[#F1F5F9]"}`}
            >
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
                {[
                  { label: "Code", key: "code" as SortKey, w: "w-24" },
                  { label: "Company Name", key: "companyName" as SortKey, w: "" },
                  { label: "Country", key: "country" as SortKey, w: "w-28" },
                  { label: "Contact", key: "primaryContact" as SortKey, w: "w-36" },
                  { label: "Payment Terms", key: "paymentTerms" as SortKey, w: "w-32" },
                  { label: "Credit Limit", key: "creditLimitUsd" as SortKey, w: "w-28" },
                  { label: "Status", key: "status" as SortKey, w: "w-24" },
                  { label: "", key: "id" as SortKey, w: "w-16" },
                ].map(({ label, key, w }) => (
                  <th
                    key={key}
                    onClick={() => label && handleSort(key)}
                    className={`group px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase tracking-wide cursor-pointer select-none ${w}`}
                  >
                    <span className="flex items-center gap-1">
                      {label}
                      {label && <SortIcon col={key} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {paginated.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                  <td className="px-4 py-3 font-mono text-xs text-[#475569]">{c.code}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0F172A]">{c.companyName}</p>
                    <p className="text-xs text-[#94A3B8]">{c.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span className="text-[#475569]">{c.country}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#475569]">{c.primaryContact}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span className="text-[#475569] text-xs">{c.paymentTerms}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#0F172A] font-medium tabular-nums">
                    ${c.creditLimitUsd.toLocaleString()}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} type="generic" /></td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 text-[#94A3B8] hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-md transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {paginated.length === 0 && (
            <EmptyState title="No customers found" description="Try adjusting your filters or search query." />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#E2E8F0]">
            <p className="text-xs text-[#94A3B8]">
              {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-1">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 text-xs border border-[#E2E8F0] rounded-md disabled:opacity-40 hover:bg-[#F1F5F9] transition-colors">
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setPage(p)}
                  className={`px-3 py-1.5 text-xs border rounded-md transition-colors ${p === page ? "bg-[#2563EB] text-white border-[#2563EB]" : "border-[#E2E8F0] hover:bg-[#F1F5F9]"}`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 text-xs border border-[#E2E8F0] rounded-md disabled:opacity-40 hover:bg-[#F1F5F9] transition-colors">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
