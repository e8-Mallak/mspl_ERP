import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const activities = [
  { user: "Ravi K", action: "Created invoice", target: "INV-2024-0892", module: "Finance", time: "2m ago", initials: "RK" },
  { user: "Priya S", action: "Approved PO", target: "PO-2024-1138", module: "Procurement", time: "15m ago", initials: "PS" },
  { user: "Amit D", action: "Updated employee", target: "John Fernandez", module: "HR", time: "34m ago", initials: "AD" },
  { user: "Sneha M", action: "Added product", target: "SKU-BLU-1042", module: "Inventory", time: "1h ago", initials: "SM" },
  { user: "Vikram R", action: "Closed deal", target: "TechCorp Ltd", module: "Sales", time: "2h ago", initials: "VR" },
  { user: "Anita L", action: "Started work order", target: "WO-2024-0231", module: "Manufacturing", time: "3h ago", initials: "AL" },
];

const moduleBadge: Record<string, string> = {
  Finance: "bg-blue-100 text-blue-700",
  Procurement: "bg-purple-100 text-purple-700",
  HR: "bg-green-100 text-green-700",
  Inventory: "bg-orange-100 text-orange-700",
  Sales: "bg-pink-100 text-pink-700",
  Manufacturing: "bg-yellow-100 text-yellow-700",
};

export function RecentActivity() {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-900">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {activities.map((act, i) => (
          <div key={i} className="flex items-center gap-3">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="bg-gray-200 text-gray-700 text-xs font-semibold">
                {act.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 leading-snug">
                <span className="font-medium">{act.user}</span>{" "}
                <span className="text-gray-500">{act.action}</span>{" "}
                <span className="font-medium text-blue-600">{act.target}</span>
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">{act.time}</p>
            </div>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${moduleBadge[act.module] ?? "bg-gray-100 text-gray-600"}`}>
              {act.module}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
