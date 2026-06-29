"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { toast } from "sonner";

export default function ConfigPage() {
  const [company] = useState({
    name: "Mallak Specialties Pvt. Ltd.",
    gstin: "27AAECM096501ZM",
    cin: "U24200MH2004PTC147466",
    factoryAddress: "Plot No. 23, MIDC Industrial Area, Mahad, Maharashtra — 402301",
    officeAddress: "Office 504, Trade Centre, BKC, Mumbai — 400051",
    authorizedSignatory: "Rajiv Mallak",
  });

  const [sequences] = useState({
    pfi: 4, so: 4, invoice: 3, grn: 4,
  });

  const [anomalyRules] = useState({
    "A-01": { name: "Price Mismatch SO vs PFI", threshold: "2%", enabled: true },
    "A-02": { name: "Credit Limit Exceeded", threshold: "USD 0", enabled: true },
    "A-03": { name: "Payment Overdue Alert", threshold: "30 days", enabled: true },
    "A-04": { name: "Missing HSN Code", threshold: "N/A", enabled: true },
    "A-05": { name: "SCOMET Flagged Product", threshold: "N/A", enabled: true },
  });

  return (
    <div className="space-y-6">
      <PageHeader title="System Configuration" subtitle="Company settings, numbering, and anomaly rules">
        <button onClick={() => toast.success("Configuration saved")}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </PageHeader>

      {/* Company Master */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-6">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Company Master</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(company).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs font-medium text-[#475569] mb-1.5 capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </label>
              <input defaultValue={val} disabled className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-md bg-[#F8FAFC] text-[#0F172A]" />
            </div>
          ))}
        </div>
      </div>

      {/* Document Numbering */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-6">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-1">Document Numbering</h3>
        <p className="text-xs text-[#94A3B8] mb-4">Current sequence numbers for FY 26-27</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(sequences).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs font-medium text-[#475569] mb-1.5 uppercase">{key}</label>
              <div className="flex items-center gap-2">
                <input defaultValue={val} type="number" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Anomaly Rules */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-6">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-4">Anomaly Detection Rules</h3>
        <div className="space-y-3">
          {Object.entries(anomalyRules).map(([code, rule]) => (
            <div key={code} className="flex items-center gap-4 p-3 bg-[#F8FAFC] rounded-lg">
              <span className="font-mono text-xs font-bold text-[#2563EB] w-12">{code}</span>
              <span className="text-sm text-[#0F172A] flex-1">{rule.name}</span>
              <div className="flex items-center gap-2">
                <label className="text-xs text-[#94A3B8]">Threshold:</label>
                <input defaultValue={rule.threshold} className="px-2 py-1 text-xs border border-[#E2E8F0] rounded-md w-24 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
              </div>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" defaultChecked={rule.enabled} className="w-4 h-4 rounded border-[#E2E8F0] text-[#2563EB]" />
                <span className="text-xs text-[#475569]">Active</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
