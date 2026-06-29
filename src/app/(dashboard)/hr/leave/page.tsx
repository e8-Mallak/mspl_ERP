"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_LEAVE_REQUESTS } from "@/lib/mock-data";
import { toast } from "sonner";

export default function LeavePage() {
  const [requests, setRequests] = useState(MOCK_LEAVE_REQUESTS);

  function approve(id: string) {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: "approved" as const, approvedBy: "Deepa Iyer" } : r));
    toast.success("Leave request approved");
  }
  function reject(id: string) {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: "rejected" as const } : r));
    toast.error("Leave request rejected");
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Leave Management" subtitle="Employee leave requests and approvals">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> Apply Leave
        </button>
      </PageHeader>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Employee</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Department</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-16">Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">From</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">To</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-16">Days</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Status</th>
                <th className="px-4 py-3 w-32" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0F172A]">{r.employeeName}</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5 truncate max-w-48">{r.reason}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{r.department}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-bold bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded">{r.leaveType}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{r.fromDate}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{r.toDate}</td>
                  <td className="px-4 py-3 font-semibold text-[#0F172A]">{r.days}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} type="generic" /></td>
                  <td className="px-4 py-3">
                    {r.status === "pending" && (
                      <div className="flex gap-1.5">
                        <button onClick={() => approve(r.id)} className="px-2.5 py-1 bg-[#F0FDF4] text-[#16A34A] text-xs rounded-md border border-[#16A34A]/20 hover:bg-[#16A34A] hover:text-white transition-colors">Approve</button>
                        <button onClick={() => reject(r.id)} className="px-2.5 py-1 bg-[#FEF2F2] text-[#DC2626] text-xs rounded-md border border-[#DC2626]/20 hover:bg-[#DC2626] hover:text-white transition-colors">Reject</button>
                      </div>
                    )}
                    {r.status !== "pending" && r.approvedBy && (
                      <span className="text-xs text-[#94A3B8]">by {r.approvedBy}</span>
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
