import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  className?: string;
  alert?: boolean;
}

export function StatCard({
  title, value, subtitle, change, changeLabel,
  icon, iconColor = "bg-blue-50 text-[#2563EB]", className, alert,
}: StatCardProps) {
  const positive = change !== undefined && change >= 0;
  return (
    <div className={cn(
      "bg-white rounded-lg border border-[#E2E8F0] p-5 shadow-sm hover:shadow-md transition-shadow",
      alert && "border-l-4 border-l-[#DC2626]",
      className,
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-[#94A3B8] uppercase tracking-wide truncate">{title}</p>
          <p className="text-2xl font-bold text-[#0F172A] mt-1.5 tabular-nums">{value}</p>
          {subtitle && <p className="text-xs text-[#94A3B8] mt-0.5">{subtitle}</p>}
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {positive
                ? <ArrowUpRight className="w-3.5 h-3.5 text-[#16A34A]" />
                : <ArrowDownRight className="w-3.5 h-3.5 text-[#DC2626]" />
              }
              <span className={cn("text-xs font-semibold", positive ? "text-[#16A34A]" : "text-[#DC2626]")}>
                {positive ? "+" : ""}{change}%
              </span>
              {changeLabel && <span className="text-xs text-[#94A3B8]">{changeLabel}</span>}
            </div>
          )}
        </div>
        {icon && (
          <div className={cn("p-3 rounded-lg shrink-0 ml-3", iconColor)}>{icon}</div>
        )}
      </div>
    </div>
  );
}
