import Link from "next/link";
import {
  DollarSign, Users, Package, ShoppingCart,
  TrendingUp, Factory, FolderKanban, BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const modules = [
  { label: "Finance", href: "/finance", icon: DollarSign, color: "bg-blue-100 text-blue-700", sub: "Invoices & Accounts" },
  { label: "HR", href: "/hr", icon: Users, color: "bg-green-100 text-green-700", sub: "Employees & Payroll" },
  { label: "Inventory", href: "/inventory", icon: Package, color: "bg-orange-100 text-orange-700", sub: "Stock & Warehouses" },
  { label: "Procurement", href: "/procurement", icon: ShoppingCart, color: "bg-purple-100 text-purple-700", sub: "PO & Vendors" },
  { label: "Sales", href: "/sales", icon: TrendingUp, color: "bg-pink-100 text-pink-700", sub: "Orders & CRM" },
  { label: "Manufacturing", href: "/manufacturing", icon: Factory, color: "bg-yellow-100 text-yellow-700", sub: "Work Orders & BOM" },
  { label: "Projects", href: "/projects", icon: FolderKanban, color: "bg-cyan-100 text-cyan-700", sub: "Tasks & Timelines" },
  { label: "Reports", href: "/reports", icon: BarChart3, color: "bg-rose-100 text-rose-700", sub: "Analytics & Exports" },
];

export function ModuleQuickAccess() {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-gray-900">Quick Access</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-100 hover:border-gray-300 hover:bg-gray-50 transition-all group"
              >
                <div className={`p-2.5 rounded-lg ${mod.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-gray-800">{mod.label}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 leading-tight hidden sm:block">{mod.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
