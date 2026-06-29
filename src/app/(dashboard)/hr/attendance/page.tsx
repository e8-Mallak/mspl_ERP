"use client";

import { useState } from "react";
import { UserCheck, UserX, Clock, CalendarOff } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_ATTENDANCE } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STATUS_COLOR: Record<string, string> = {
  present: "bg-[#F0FDF4]", absent: "bg-[#FEF2F2]",
  half_day: "bg-[#FFFBEB]", leave: "bg-[#F1F5F9]",
};

export default function AttendancePage() {
  const [view, setView] = useState<"list" | "calendar">("list");
  const present = MOCK_ATTENDANCE.filter((a) => a.status === "present").length;
  const absent = MOCK_ATTENDANCE.filter((a) => a.status === "absent").length;
  const onLeave = MOCK_ATTENDANCE.filter((a) => a.status === "leave").length;
  const ot = MOCK_ATTENDANCE.reduce((acc, a) => acc + (a.overtimeHours ?? 0), 0);

  return (
    <div className="space-y-5">
      <PageHeader title="Attendance Register" subtitle="Employee attendance tracking — 27-Jun-2026">
        <div className="flex rounded-md border border-[#E2E8F0] overflow-hidden">
          {(["list", "calendar"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)}
              className={cn("px-3 py-1.5 text-sm font-medium transition-colors capitalize",
                view === v ? "bg-[#2563EB] text-white" : "bg-white text-[#475569] hover:bg-[#F1F5F9]")}>
              {v}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          + Mark Attendance
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Present Today", value: present, icon: <UserCheck className="w-4 h-4" />, color: "bg-green-50 text-[#16A34A]" },
          { label: "Absent Today", value: absent, icon: <UserX className="w-4 h-4" />, color: "bg-red-50 text-[#DC2626]" },
          { label: "On Leave", value: onLeave, icon: <CalendarOff className="w-4 h-4" />, color: "bg-slate-100 text-[#475569]" },
          { label: "Total OT Hours", value: `${ot.toFixed(1)}h`, icon: <Clock className="w-4 h-4" />, color: "bg-amber-50 text-[#D97706]" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${s.color}`}>{s.icon}</div>
            <div>
              <p className="text-xs text-[#94A3B8]">{s.label}</p>
              <p className="text-xl font-bold text-[#0F172A]">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Employee</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Department</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">In Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">Out Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">OT Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_ATTENDANCE.map((a) => (
                <tr key={a.id} className={cn("transition-colors", STATUS_COLOR[a.status])}>
                  <td className="px-4 py-3 font-medium text-[#0F172A]">{a.employeeName}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{a.department}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} type="generic" /></td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{a.inTime ?? "—"}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{a.outTime ?? "—"}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{a.overtimeHours ? `${a.overtimeHours}h` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
