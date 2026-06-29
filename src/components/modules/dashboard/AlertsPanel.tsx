import { AlertTriangle, Info, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const alerts = [
  { type: "error", message: "42 inventory items below reorder level", time: "5m ago" },
  { type: "warning", message: "15 invoices overdue by 30+ days", time: "12m ago" },
  { type: "warning", message: "Q4 payroll processing due tomorrow", time: "1h ago" },
  { type: "info", message: "System backup completed successfully", time: "2h ago" },
  { type: "success", message: "Purchase order PO-2024-1138 approved", time: "3h ago" },
  { type: "info", message: "3 new vendor applications pending", time: "4h ago" },
  { type: "error", message: "API sync failure — accounting module", time: "6h ago" },
];

const config = {
  error: { icon: XCircle, color: "text-red-500", bg: "bg-red-50", badge: "bg-red-100 text-red-700" },
  warning: { icon: AlertTriangle, color: "text-orange-500", bg: "bg-orange-50", badge: "bg-orange-100 text-orange-700" },
  info: { icon: Info, color: "text-blue-500", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700" },
  success: { icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50", badge: "bg-green-100 text-green-700" },
};

export function AlertsPanel() {
  return (
    <Card className="border border-gray-200 shadow-sm h-full">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold text-gray-900">System Alerts</CardTitle>
        <Badge variant="secondary" className="text-xs">
          {alerts.filter((a) => a.type === "error" || a.type === "warning").length} urgent
        </Badge>
      </CardHeader>
      <CardContent className="pt-0 space-y-2">
        {alerts.map((alert, i) => {
          const { icon: Icon, color, bg } = config[alert.type as keyof typeof config];
          return (
            <div key={i} className={cn("flex items-start gap-2.5 p-2.5 rounded-lg", bg)}>
              <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", color)} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-700 leading-snug">{alert.message}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{alert.time}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
