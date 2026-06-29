"use client";

import { useState } from "react";
import { Plus, Shield } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MOCK_USERS } from "@/lib/mock-data";
import { ROLE_LABELS } from "@/store/auth";
import type { MSPLUser } from "@/types/mspl";
import { toast } from "sonner";

export default function UsersPage() {
  const [users, setUsers] = useState<MSPLUser[]>(MOCK_USERS);

  return (
    <div className="space-y-5">
      <PageHeader title="User Management" subtitle="Manage ERP user accounts and role assignments">
        <button className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Plus className="w-4 h-4" /> Create User
        </button>
      </PageHeader>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-36">Role</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Department</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-36">Last Login</th>
                <th className="px-4 py-3 w-32" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#1B2A4A] flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <p className="font-medium text-[#0F172A]">{u.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{u.email}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {u.role === "director" && <Shield className="w-3.5 h-3.5 text-[#2563EB]" />}
                      <span className="text-xs font-medium text-[#475569]">{ROLE_LABELS[u.role]}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{u.department}</td>
                  <td className="px-4 py-3"><StatusBadge status={u.status} type="generic" /></td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{u.lastLogin ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => toast.success(`Editing ${u.name}`)} className="text-xs text-[#2563EB] hover:underline">Edit</button>
                      <button onClick={() => toast.success(`Password reset sent to ${u.email}`)} className="text-xs text-[#94A3B8] hover:text-[#475569] hover:underline">Reset PW</button>
                    </div>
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
