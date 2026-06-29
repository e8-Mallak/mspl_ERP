import { DollarSign, Users, Package, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const kpis = [
  {
    title: "Total Revenue",
    value: "$2,847,500",
    change: 12.5,
    sub: "vs last month",
    icon: DollarSign,
    color: "blue",
  },
  {
    title: "Active Employees",
    value: "1,248",
    change: 3.2,
    sub: "8 new this month",
    icon: Users,
    color: "green",
  },
  {
    title: "Inventory Items",
    value: "14,832",
    change: -2.1,
    sub: "42 low stock alerts",
    icon: Package,
    color: "orange",
  },
  {
    title: "Open Orders",
    value: "384",
    change: 8.7,
    sub: "68 pending approval",
    icon: TrendingUp,
    color: "purple",
  },
];

const colorMap = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  orange: "bg-orange-50 text-orange-600",
  purple: "bg-purple-50 text-purple-600",
};

export function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        const positive = kpi.change >= 0;
        return (
          <Card key={kpi.title} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    {positive ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
                    )}
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        positive ? "text-green-600" : "text-red-500"
                      )}
                    >
                      {positive ? "+" : ""}
                      {kpi.change}%
                    </span>
                    <span className="text-xs text-gray-400">{kpi.sub}</span>
                  </div>
                </div>
                <div className={cn("p-2.5 rounded-lg", colorMap[kpi.color as keyof typeof colorMap])}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
