import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const customers = [
  { name: "TechCorp Solutions", revenue: 487500, deals: 24, progress: 92 },
  { name: "Meridian Industries", revenue: 362000, deals: 18, progress: 78 },
  { name: "Apex Manufacturing", revenue: 291000, deals: 15, progress: 64 },
  { name: "Novus Global Ltd", revenue: 234500, deals: 12, progress: 52 },
  { name: "Stellar Dynamics", revenue: 198000, deals: 9, progress: 44 },
  { name: "Pinnacle Systems", revenue: 156000, deals: 7, progress: 35 },
];

export function TopCustomers() {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-900">Top Customers</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {customers.map((c, i) => (
          <div key={i}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-gray-400 w-4 text-right">{i + 1}</span>
                <span className="text-sm font-medium text-gray-800">{c.name}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  ${(c.revenue / 1000).toFixed(0)}k
                </p>
                <p className="text-[10px] text-gray-400">{c.deals} deals</p>
              </div>
            </div>
            <Progress value={c.progress} className="h-1.5 bg-gray-100" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
