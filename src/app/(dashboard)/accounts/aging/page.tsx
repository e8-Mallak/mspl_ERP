import { PageHeader } from "@/components/shared/PageHeader";

const AGING_DATA = [
  { customer: "Betek Boya ve Kimya", current: 37800, d31_60: 0, d61_90: 0, d90plus: 0, total: 37800 },
  { customer: "Ferro Corporation GmbH", current: 0, d31_60: 31000, d61_90: 0, d90plus: 0, total: 31000 },
  { customer: "Asian Paints Limited", current: 32000, d31_60: 0, d61_90: 0, d90plus: 0, total: 32000 },
  { customer: "Sun Chemical Corporation", current: 0, d31_60: 0, d61_90: 0, d90plus: 24500, total: 24500 },
  { customer: "Sigma Coatings B.V.", current: 0, d31_60: 0, d61_90: 0, d90plus: 0, total: 0 },
];

function AmtCell({ value, bucket }: { value: number; bucket: "current" | "30_60" | "60_90" | "90plus" }) {
  if (value === 0) return <span className="text-[#94A3B8]">—</span>;
  const color = bucket === "current" ? "text-[#0F172A]"
    : bucket === "30_60" ? "text-[#D97706]"
    : bucket === "60_90" ? "text-[#EA580C]"
    : "text-[#DC2626]";
  return <span className={`font-semibold tabular-nums ${color}`}>${value.toLocaleString()}</span>;
}

export default function AgingPage() {
  const totals = AGING_DATA.reduce(
    (acc, r) => ({ current: acc.current + r.current, d31_60: acc.d31_60 + r.d31_60, d61_90: acc.d61_90 + r.d61_90, d90plus: acc.d90plus + r.d90plus, total: acc.total + r.total }),
    { current: 0, d31_60: 0, d61_90: 0, d90plus: 0, total: 0 }
  );

  return (
    <div className="space-y-5">
      <PageHeader title="Aging Report" subtitle="Accounts receivable aging analysis" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "0–30 Days", value: `$${totals.current.toLocaleString()}`, color: "text-[#16A34A]" },
          { label: "31–60 Days", value: `$${totals.d31_60.toLocaleString()}`, color: "text-[#D97706]" },
          { label: "61–90 Days", value: `$${totals.d61_90.toLocaleString()}`, color: "text-[#EA580C]" },
          { label: "90+ Days", value: `$${totals.d90plus.toLocaleString()}`, color: "text-[#DC2626]" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg border border-[#E2E8F0] p-4">
            <p className="text-xs text-[#94A3B8] uppercase tracking-wide">{s.label}</p>
            <p className={`text-xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Customer</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#16A34A] uppercase w-32">0–30 Days</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#D97706] uppercase w-32">31–60 Days</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#EA580C] uppercase w-32">61–90 Days</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#DC2626] uppercase w-32">90+ Days</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#0F172A] uppercase w-32">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {AGING_DATA.filter((r) => r.total > 0).map((r) => (
                <tr key={r.customer} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-medium text-[#0F172A]">{r.customer}</td>
                  <td className="px-4 py-3 text-right"><AmtCell value={r.current} bucket="current" /></td>
                  <td className="px-4 py-3 text-right"><AmtCell value={r.d31_60} bucket="30_60" /></td>
                  <td className="px-4 py-3 text-right"><AmtCell value={r.d61_90} bucket="60_90" /></td>
                  <td className="px-4 py-3 text-right"><AmtCell value={r.d90plus} bucket="90plus" /></td>
                  <td className="px-4 py-3 text-right font-bold text-[#0F172A]">${r.total.toLocaleString()}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-[#E2E8F0] bg-[#F8FAFC] font-semibold">
                <td className="px-4 py-3 text-xs uppercase tracking-wide text-[#475569]">Total</td>
                <td className="px-4 py-3 text-right text-[#16A34A]">${totals.current.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-[#D97706]">${totals.d31_60.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-[#EA580C]">${totals.d61_90.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-[#DC2626]">${totals.d90plus.toLocaleString()}</td>
                <td className="px-4 py-3 text-right text-[#0F172A]">${totals.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
