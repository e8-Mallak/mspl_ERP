import { Download, Lock } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { MOCK_AUDIT_LOGS } from "@/lib/mock-data";

const ACTION_COLOR: Record<string, string> = {
  CREATE: "bg-[#EFF6FF] text-[#2563EB]",
  UPDATE: "bg-[#FFFBEB] text-[#D97706]",
  DELETE: "bg-[#FEF2F2] text-[#DC2626]",
  APPROVE: "bg-[#F0FDF4] text-[#16A34A]",
  REJECT: "bg-[#FEF2F2] text-[#DC2626]",
  LOGIN: "bg-[#F1F5F9] text-[#475569]",
  EXPORT: "bg-[#ECFEFF] text-[#0891B2]",
};

export default function AuditPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Audit Log" subtitle="Immutable system activity log">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#FFFBEB] border border-[#D97706]/20 rounded-lg text-xs text-[#D97706] font-medium">
          <Lock className="w-3.5 h-3.5" /> Read-only · Cannot be modified
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-[#E2E8F0] text-[#475569] text-sm rounded-lg hover:bg-[#F1F5F9] transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </PageHeader>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-40">Timestamp</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">User</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-24">Action</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-32">Entity Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Entity ID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Changes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_AUDIT_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs text-[#94A3B8]">{log.timestamp}</td>
                  <td className="px-4 py-3 font-medium text-[#0F172A] text-xs">{log.user}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${ACTION_COLOR[log.action] ?? "bg-[#F1F5F9] text-[#475569]"}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{log.entityType}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#2563EB]">{log.entityId}</td>
                  <td className="px-4 py-3">
                    {log.after && (
                      <code className="text-[10px] bg-[#F8FAFC] px-1.5 py-0.5 rounded font-mono text-[#475569]">
                        {JSON.stringify(log.after)}
                      </code>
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
