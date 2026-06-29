import { PageHeader } from "@/components/shared/PageHeader";
import { MOCK_BATCHES, MOCK_SOS } from "@/lib/mock-data";

export default function LotsPage() {
  const approvedBatches = MOCK_BATCHES.filter((b) => b.status === "qc_approved");

  return (
    <div className="space-y-5">
      <PageHeader title="Lot Allocation" subtitle="Link QC-approved batches to Sales Orders" />

      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-[#F1F5F9]">
          <h3 className="text-sm font-semibold text-[#0F172A]">Available Batches for Allocation</h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">{approvedBatches.length} QC-approved batches ready</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Batch Number</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Product</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Available Qty</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">Allocate to SO</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase w-28">Allocate Qty</th>
                <th className="px-4 py-3 w-24" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {approvedBatches.map((b) => (
                <tr key={b.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#2563EB]">{b.batchNumber}</td>
                  <td className="px-4 py-3 font-medium text-[#0F172A]">{b.product}</td>
                  <td className="px-4 py-3 tabular-nums font-semibold text-[#16A34A]">{b.actualQtyKg?.toLocaleString()} kg</td>
                  <td className="px-4 py-3">
                    <select className="px-2 py-1.5 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] bg-white">
                      <option>Select SO…</option>
                      {MOCK_SOS.map((so) => (
                        <option key={so.id} value={so.number}>{so.number} — {so.customerName}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <input type="number" placeholder="0" className="w-24 px-2 py-1.5 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
                  </td>
                  <td className="px-4 py-3">
                    <button className="px-3 py-1.5 bg-[#2563EB] text-white text-xs font-semibold rounded-md hover:bg-[#1D4ED8] transition-colors">
                      Allocate
                    </button>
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
