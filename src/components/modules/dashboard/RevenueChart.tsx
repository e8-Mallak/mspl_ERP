"use client";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const data = [
  { month: "Jan", revenue: 186000, expenses: 124000, profit: 62000 },
  { month: "Feb", revenue: 215000, expenses: 138000, profit: 77000 },
  { month: "Mar", revenue: 248000, expenses: 152000, profit: 96000 },
  { month: "Apr", revenue: 223000, expenses: 145000, profit: 78000 },
  { month: "May", revenue: 289000, expenses: 168000, profit: 121000 },
  { month: "Jun", revenue: 312000, expenses: 175000, profit: 137000 },
  { month: "Jul", revenue: 298000, expenses: 162000, profit: 136000 },
  { month: "Aug", revenue: 335000, expenses: 181000, profit: 154000 },
  { month: "Sep", revenue: 356000, expenses: 194000, profit: 162000 },
  { month: "Oct", revenue: 388000, expenses: 207000, profit: 181000 },
  { month: "Nov", revenue: 412000, expenses: 218000, profit: 194000 },
  { month: "Dec", revenue: 447500, expenses: 235000, profit: 212500 },
];

const fmt = (v: number) => `$${(v / 1000).toFixed(0)}k`;

export function RevenueChart() {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-900">Revenue Overview</CardTitle>
        <CardDescription className="text-xs text-gray-500">
          Annual revenue, expenses & profit — FY 2025
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={48} />
            <Tooltip
              formatter={(val) => [`$${Number(val).toLocaleString()}`, ""]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
            />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
            <Area type="monotone" dataKey="expenses" stroke="#f97316" strokeWidth={2} fill="url(#expGrad)" name="Expenses" />
            <Area type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} fill="url(#profGrad)" name="Profit" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
