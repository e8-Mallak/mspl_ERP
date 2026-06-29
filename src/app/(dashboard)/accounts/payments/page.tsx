"use client";

import { useState } from "react";
import { CheckCircle2, Clock, AlertTriangle, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_PAYMENTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function PaymentsPage() {
  const [syncTime] = useState("08:30");
  const totalOutstanding = MOCK_PAYMENTS.filter((p) => p.status !== "received").reduce((acc, p) => acc + p.amountUsd - (p.paidAmountUsd ?? 0), 0);
  const overdueCount = MOCK_PAYMENTS.filter((p) => p.daysOverdue > 0 && p.status !== "received").length;

  return (
    <div className="space-y-5">
      <PageHeader title="Payment Tracker" subtitle="Export payment monitoring">
        <div className="flex items-center gap-2 px-3 py-2 bg-[#F0FDF4] border border-[#16A34A]/20 rounded-lg">
          <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
          <span className="text-xs font-medium text-[#16A34A]">Tally Synced {syncTime}</span>
          <button onClick={() => toast.success("Tally sync initiated")} className="text-[#94A3B8] hover:text-[#16A34A]">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Total Outstanding</p>
          <p className="text-2xl font-bold text-[#DC2626] mt-1">${totalOutstanding.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Overdue Invoices</p>
          <p className="text-2xl font-bold text-[#D97706] mt-1">{overdueCount}</p>
        </div>
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Received This Month</p>
          <p className="text-2xl font-bold text-[#16A34A] mt-1">$21,570</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Invoice</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Amount USD</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Due Date</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Days Overdue</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">Mode</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Status</th>
                <th className="px-4 py-3 w-24" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_PAYMENTS.map((p) => (
                <tr key={p.id} className={cn("hover:bg-[#F8FAFC] transition-colors", p.daysOverdue > 30 && p.status !== "received" && "bg-[#FEF2F2]/50")}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#2563EB]">{p.invoiceNumber}</td>
                  <td className="px-4 py-3 font-medium text-[#0F172A] text-xs">{p.customerName}</td>
                  <td className="px-4 py-3 font-bold tabular-nums">${p.amountUsd.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{p.dueDate}</td>
                  <td className="px-4 py-3">
                    {p.daysOverdue > 0 && p.status !== "received" ? (
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle className={cn("w-3.5 h-3.5", p.daysOverdue > 60 ? "text-[#DC2626]" : "text-[#D97706]")} />
                        <span className={cn("font-semibold text-sm", p.daysOverdue > 60 ? "text-[#DC2626]" : "text-[#D97706]")}>
                          {p.daysOverdue}d
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#94A3B8]">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{p.paymentMode}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} type="generic" /></td>
                  <td className="px-4 py-3">
                    {p.status !== "received" && (
                      <button onClick={() => toast.success("Payment recording form opened")} className="text-xs text-[#2563EB] hover:underline">Record</button>
                    )}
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
