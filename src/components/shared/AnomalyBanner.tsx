"use client";
import { useState } from "react";
import { AlertTriangle, X, ChevronDown, ChevronUp } from "lucide-react";
import type { AnomalyAlert } from "@/types/mspl";
import { cn } from "@/lib/utils";

interface AnomalyBannerProps {
  anomalies: AnomalyAlert[];
  onAcknowledge?: (code: string) => void;
}

export function AnomalyBanner({ anomalies, onAcknowledge }: AnomalyBannerProps) {
  const [expanded, setExpanded] = useState(false);
  const active = anomalies.filter((a) => !a.acknowledged);
  if (active.length === 0) return null;

  const severityColor = active.some((a) => a.severity === "critical")
    ? "border-[#DC2626] bg-[#FEF2F2]"
    : "border-[#D97706] bg-[#FFFBEB]";
  const iconColor = active.some((a) => a.severity === "critical") ? "text-[#DC2626]" : "text-[#D97706]";

  return (
    <div className={cn("rounded-lg border-l-4 p-4 mb-4", severityColor)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className={cn("w-4 h-4 mt-0.5 shrink-0", iconColor)} />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0F172A]">
              {active.length} Anomaly Alert{active.length > 1 ? "s" : ""} Detected
            </p>
            <p className="text-xs text-[#475569] mt-0.5">{active[0].title}</p>
            {!expanded && active.length > 1 && (
              <p className="text-xs text-[#94A3B8]">+{active.length - 1} more</p>
            )}
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-[#475569] hover:text-[#0F172A] transition-colors shrink-0"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 space-y-2.5 pl-6">
          {active.map((a) => (
            <div key={a.code} className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-xs font-semibold text-[#0F172A]">{a.code}: {a.title}</p>
                <p className="text-xs text-[#475569] mt-0.5">{a.description}</p>
                <p className="text-[10px] text-[#94A3B8] mt-0.5">{a.triggeredAt}</p>
              </div>
              {onAcknowledge && (
                <button
                  onClick={() => onAcknowledge(a.code)}
                  className="text-xs text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
                >
                  Acknowledge
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
