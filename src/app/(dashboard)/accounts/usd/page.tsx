import { PageHeader } from "@/components/shared/PageHeader";

const USD_DATA = [
  { invoice: "INV/9950/25-26", amountUsd: 21570, bankInr: 1796080, rateRealised: 83.27, rbiRate: 83.15, gainLossInr: 2584, date: "28-Apr-2026" },
  { invoice: "INV/9910/25-26", amountUsd: 18200, bankInr: 1497132, rateRealised: 82.26, rbiRate: 82.50, gainLossInr: -4368, date: "15-Mar-2026" },
  { invoice: "INV/9875/25-26", amountUsd: 31000, bankInr: 2585000, rateRealised: 83.39, rbiRate: 83.20, gainLossInr: 5890, date: "05-Jan-2026" },
];

export default function USDPage() {
  const totalGain = USD_DATA.reduce((acc, r) => acc + r.gainLossInr, 0);
  return (
    <div className="space-y-5">
      <PageHeader title="USD Realisation" subtitle="Foreign exchange realisation tracking" />
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Total Receipts (USD)</p>
          <p className="text-xl font-bold text-[#0F172A] mt-1">${USD_DATA.reduce((a, r) => a + r.amountUsd, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Total Receipts (INR)</p>
          <p className="text-xl font-bold text-[#0F172A] mt-1">₹{USD_DATA.reduce((a, r) => a + r.bankInr, 0).toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-4">
          <p className="text-xs text-[#94A3B8] uppercase tracking-wide">Net Forex Gain/Loss</p>
          <p className={`text-xl font-bold mt-1 ${totalGain >= 0 ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
            {totalGain >= 0 ? "+" : ""}₹{totalGain.toLocaleString()}
          </p>
        </div>
      </div>
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                {["Invoice", "Date", "Amount (USD)", "Bank Receipt (INR)", "Rate Realised", "RBI Rate", "Gain/Loss (INR)"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {USD_DATA.map((r) => (
                <tr key={r.invoice} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs text-[#2563EB] font-semibold">{r.invoice}</td>
                  <td className="px-4 py-3 text-xs text-[#94A3B8]">{r.date}</td>
                  <td className="px-4 py-3 font-semibold tabular-nums">${r.amountUsd.toLocaleString()}</td>
                  <td className="px-4 py-3 tabular-nums text-[#475569]">₹{r.bankInr.toLocaleString()}</td>
                  <td className="px-4 py-3 tabular-nums text-[#475569]">{r.rateRealised.toFixed(2)}</td>
                  <td className="px-4 py-3 tabular-nums text-[#475569]">{r.rbiRate.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`font-semibold tabular-nums ${r.gainLossInr >= 0 ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
                      {r.gainLossInr >= 0 ? "+" : ""}₹{r.gainLossInr.toLocaleString()}
                    </span>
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
