"use client";

import {
  DollarSign, ShoppingBag, AlertTriangle, Clock, Ship, Package,
  CheckCircle2, Eye, FileText, Users, TrendingUp, Truck,
  BarChart2, FlaskConical, Banknote, CalendarDays, AlertCircle,
  ClipboardList, ArrowRight,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar,
} from "recharts";
import { StatCard } from "@/components/shared/StatCard";
import { PageHeader } from "@/components/shared/PageHeader";
import Link from "next/link";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  MOCK_REVENUE_DATA, MOCK_PRODUCT_REVENUE, MOCK_PFIS, MOCK_SOS,
  MOCK_PAYMENTS, MOCK_NOTIFICATIONS, MOCK_SHIPMENTS, MOCK_BATCHES,
  MOCK_STOCK, MOCK_ATTENDANCE, MOCK_LEAVE_REQUESTS, MOCK_CUSTOMERS,
} from "@/lib/mock-data";
import { useAuthStore } from "@/store/auth";
import type { UserRole } from "@/types/mspl";

// ─── helpers ──────────────────────────────────────────────────────────────────
const fmt = (v: number) => `$${(v / 1000).toFixed(0)}k`;

const TODAY = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const SHIPMENT_STATUS: Record<string, string> = {
  preparing: "bg-[#DBEAFE] text-[#1D4ED8]",
  in_transit: "bg-[#D1FAE5] text-[#065F46]",
  delivered: "bg-[#DCFCE7] text-[#15803D]",
  on_hold: "bg-[#FEE2E2] text-[#B91C1C]",
};
const SHIPMENT_LABEL: Record<string, string> = {
  preparing: "Preparing", in_transit: "In Transit", delivered: "Delivered", on_hold: "On Hold",
};

const MONTHLY_ORDERS = [
  { month: "Jan", orders: 4 }, { month: "Feb", orders: 6 }, { month: "Mar", orders: 5 },
  { month: "Apr", orders: 8 }, { month: "May", orders: 7 }, { month: "Jun", orders: 9 },
];

const DEPT_HEALTH = [
  { dept: "Marketing",  kpis: ["6 active SOs", "4 pending PFIs", "Quote-to-Order: 71%"], status: "green" },
  { dept: "Export",     kpis: ["3 shipments active", "8/26 docs: SH-001", "2 docs overdue"], status: "amber" },
  { dept: "Production", kpis: ["4 batches active", "QC pass rate: 80%", "1 batch rejected"], status: "amber" },
  { dept: "Inventory",  kpis: ["3 low-stock alerts", "FG: 8,840 kg total", "RM: 21,960 kg"], status: "amber" },
  { dept: "Accounts",   kpis: ["USD 117,800 outstanding", "1 payment 87d overdue", "Tally synced 6h ago"], status: "red" },
  { dept: "HR",         kpis: ["Present: 9/11", "3 leave requests pending", "OT: 4.5 hrs/month"], status: "green" },
];

const DOT: Record<string, string>   = { green: "bg-[#16A34A]", amber: "bg-[#D97706]", red: "bg-[#DC2626]" };
const BORDER: Record<string, string> = { green: "border-l-[#16A34A]", amber: "border-l-[#D97706]", red: "border-l-[#DC2626]" };

// ─── sub-components (one per role) ────────────────────────────────────────────

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-lg border border-[#E2E8F0] shadow-sm ${className}`}>{children}</div>;
}
function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9]">
      <div>
        <p className="text-sm font-semibold text-[#0F172A]">{title}</p>
        {subtitle && <p className="text-xs text-[#94A3B8] mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ── Director ──────────────────────────────────────────────────────────────────
function DirectorDashboard() {
  const pendingApprovals = MOCK_PFIS.filter(p => p.status === "pending_review").length;
  const activeAlerts     = MOCK_NOTIFICATIONS.filter(n => !n.read && (n.type === "anomaly" || n.type === "approval")).length;
  const overduePayments  = MOCK_PAYMENTS.filter(p => p.daysOverdue > 0 && p.status !== "received");
  const totalOverdueUsd  = overduePayments.reduce((s, p) => s + p.amountUsd, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Revenue This Quarter" value="$544,500" change={14.2} changeLabel="vs last quarter" icon={<DollarSign className="w-5 h-5" />} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Active Sales Orders" value={MOCK_SOS.length} subtitle="3 require action" icon={<ShoppingBag className="w-5 h-5" />} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Pending Approvals" value={pendingApprovals} subtitle="Awaiting Director review" alert={pendingApprovals > 0} icon={<Clock className="w-5 h-5" />} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="Active Anomaly Alerts" value={activeAlerts} subtitle="Requires attention" alert={activeAlerts > 0} icon={<AlertTriangle className="w-5 h-5" />} iconColor="bg-red-50 text-[#DC2626]" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5">
          <p className="text-sm font-semibold text-[#0F172A] mb-1">Revenue Trend — FY 26-27</p>
          <p className="text-xs text-[#94A3B8] mb-4">Actual vs target</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/><stop offset="95%" stopColor="#2563EB" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={44} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, ""]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2} fill="url(#rg)" name="Revenue" />
              <Area type="monotone" dataKey="target" stroke="#94A3B8" strokeWidth={1.5} fill="none" strokeDasharray="4 2" name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5">
          <p className="text-sm font-semibold text-[#0F172A] mb-1">Revenue by Product</p>
          <p className="text-xs text-[#94A3B8] mb-2">Q1 FY 26-27</p>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart><Pie data={MOCK_PRODUCT_REVENUE} cx="50%" cy="50%" innerRadius={46} outerRadius={72} paddingAngle={2} dataKey="value">{MOCK_PRODUCT_REVENUE.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, ""]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-5">
          <p className="text-sm font-semibold text-[#0F172A] mb-1">Monthly Order Volume</p>
          <p className="text-xs text-[#94A3B8] mb-3">SOs raised FY 26-27</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={MONTHLY_ORDERS} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }} />
              <Bar dataKey="orders" fill="#2563EB" radius={[4, 4, 0, 0]} name="Orders" maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <Card className="xl:col-span-2">
          <CardHeader title="Live Shipment Status" subtitle="Active export shipments" action={<Link href="/export/shipments" className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"><Eye className="w-3.5 h-3.5"/>View tracker</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_SHIPMENTS.map(sh => (
              <div key={sh.id} className="flex items-center gap-4 px-5 py-3 hover:bg-[#F8FAFC]">
                <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center shrink-0"><Ship className="w-4 h-4 text-[#2563EB]"/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#0F172A]">{sh.soRef}</p>
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${SHIPMENT_STATUS[sh.status]}`}>{SHIPMENT_LABEL[sh.status]}</span>
                  </div>
                  <p className="text-xs text-[#94A3B8] truncate">{sh.product} · {sh.country} · {sh.vessel ?? "—"}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-[#0F172A]">{sh.docsComplete}/{sh.docsTotal} docs</p>
                  <div className="mt-1 w-20 h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${Math.round((sh.docsComplete / sh.docsTotal) * 100)}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Approval Queue" action={<Link href="/marketing/pfi" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_PFIS.filter(p => p.status === "pending_review").map(pfi => (
              <div key={pfi.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-[#F8FAFC] border-l-2 border-l-[#D97706]">
                <div className="min-w-0"><p className="text-sm font-semibold text-[#0F172A]">{pfi.number}</p><p className="text-xs text-[#94A3B8] mt-0.5 truncate">{pfi.customerName}</p></div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="text-sm font-bold text-[#0F172A]">USD {pfi.totalUsd.toLocaleString()}</p>
                  <Link href="/marketing/pfi" className="text-xs text-[#2563EB] hover:underline">Review</Link>
                </div>
              </div>
            ))}
            {MOCK_PFIS.filter(p => p.status === "pending_review").length === 0 && <div className="flex flex-col items-center py-8 gap-1"><CheckCircle2 className="w-8 h-8 text-[#16A34A]"/><p className="text-sm text-[#94A3B8]">No pending approvals</p></div>}
          </div>
        </Card>
        <Card>
          <CardHeader title="Overdue Payments" subtitle={`Total: USD ${totalOverdueUsd.toLocaleString()}`} action={<Link href="/accounts/payments" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {overduePayments.map(pay => (
              <div key={pay.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-[#F8FAFC] border-l-2 border-l-[#DC2626]">
                <div className="min-w-0"><p className="text-sm font-semibold text-[#0F172A]">{pay.invoiceNumber}</p><p className="text-xs text-[#94A3B8] truncate mt-0.5">{pay.customerName}</p></div>
                <div className="text-right shrink-0"><p className="text-sm font-bold text-[#0F172A]">USD {pay.amountUsd.toLocaleString()}</p><p className="text-xs text-[#DC2626] font-semibold mt-0.5">{pay.daysOverdue}d overdue</p></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <p className="text-sm font-semibold text-[#0F172A] mb-3">Department Health Snapshot</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {DEPT_HEALTH.map(d => (
            <div key={d.dept} className={`bg-white rounded-lg border border-[#E2E8F0] border-l-4 ${BORDER[d.status]} p-4 shadow-sm`}>
              <div className="flex items-center gap-2 mb-3"><div className={`w-2 h-2 rounded-full shrink-0 ${DOT[d.status]}`}/><p className="text-xs font-bold text-[#0F172A]">{d.dept}</p></div>
              <div className="space-y-1.5">{d.kpis.map((k, i) => <p key={i} className="text-[11px] text-[#475569] leading-snug">{k}</p>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Export Manager ────────────────────────────────────────────────────────────
function ExportDashboard() {
  const activeSOs   = MOCK_SOS.filter(s => s.status !== "dispatched");
  const totalDocs   = MOCK_SHIPMENTS.reduce((s, sh) => s + sh.docsTotal, 0);
  const doneDocs    = MOCK_SHIPMENTS.reduce((s, sh) => s + sh.docsComplete, 0);
  const pendingDocs = totalDocs - doneDocs;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Active Shipments" value={MOCK_SHIPMENTS.filter(s => s.status !== "delivered").length} subtitle="Ongoing exports" icon={<Ship className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Docs Pending" value={pendingDocs} subtitle={`${doneDocs}/${totalDocs} complete`} alert={pendingDocs > 0} icon={<FileText className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="Active SOs" value={activeSOs.length} subtitle="Requiring export action" icon={<ShoppingBag className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Overdue Payments" value={MOCK_PAYMENTS.filter(p => p.daysOverdue > 0 && p.status !== "received").length} subtitle="Follow-up needed" alert icon={<AlertTriangle className="w-5 h-5"/>} iconColor="bg-red-50 text-[#DC2626]" />
      </div>

      <Card>
        <CardHeader title="Shipment Pipeline" subtitle="All active export shipments" action={<Link href="/export/shipments" className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"><Eye className="w-3.5 h-3.5"/>Full tracker</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              {["SO Ref","Customer","Country","Product","ETD","Vessel","Status","Docs"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_SHIPMENTS.map(sh => (
                <tr key={sh.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#2563EB]">{sh.soRef}</td>
                  <td className="px-4 py-3 text-xs font-medium text-[#0F172A] max-w-[140px] truncate">{sh.customerName}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{sh.country}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{sh.product}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{sh.etd}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{sh.vessel ?? "TBD"}</td>
                  <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${SHIPMENT_STATUS[sh.status]}`}>{SHIPMENT_LABEL[sh.status]}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden"><div className="h-full bg-[#2563EB] rounded-full" style={{ width: `${Math.round((sh.docsComplete/sh.docsTotal)*100)}%` }}/></div>
                      <span className="text-xs text-[#475569]">{sh.docsComplete}/{sh.docsTotal}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Pending Sales Orders" action={<Link href="/marketing/so" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_SOS.map(so => (
              <div key={so.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div><p className="text-sm font-semibold text-[#0F172A]">{so.number}</p><p className="text-xs text-[#94A3B8]">{so.customerName} · {so.country}</p></div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#0F172A]">USD {so.totalUsd.toLocaleString()}</span>
                  <StatusBadge status={so.status} type="doc" />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Payment Status" action={<Link href="/accounts/payments" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_PAYMENTS.map(pay => (
              <div key={pay.id} className={`flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC] ${pay.daysOverdue > 0 && pay.status !== "received" ? "border-l-2 border-l-[#DC2626]" : ""}`}>
                <div><p className="text-sm font-semibold text-[#0F172A]">{pay.invoiceNumber}</p><p className="text-xs text-[#94A3B8]">{pay.customerName}</p></div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#0F172A]">USD {pay.amountUsd.toLocaleString()}</p>
                  {pay.daysOverdue > 0 && pay.status !== "received" ? <p className="text-xs text-[#DC2626] font-semibold">{pay.daysOverdue}d overdue</p> : <StatusBadge status={pay.status} type="generic" />}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Marketing Manager ─────────────────────────────────────────────────────────
function MarketingDashboard() {
  const draftPFIs    = MOCK_PFIS.filter(p => p.status === "draft").length;
  const pendingPFIs  = MOCK_PFIS.filter(p => p.status === "pending_review").length;
  const approvedPFIs = MOCK_PFIS.filter(p => p.status === "approved").length;
  const pipelineUsd  = MOCK_PFIS.reduce((s, p) => s + p.totalUsd, 0);

  const PFI_FUNNEL = [
    { label: "Draft",          count: draftPFIs,    color: "bg-[#F1F5F9] text-[#475569]", link: "/marketing/pfi" },
    { label: "Pending Review", count: pendingPFIs,  color: "bg-[#FFFBEB] text-[#D97706]", link: "/marketing/pfi" },
    { label: "Approved",       count: approvedPFIs, color: "bg-[#F0FDF4] text-[#16A34A]", link: "/marketing/pfi" },
    { label: "Active SOs",     count: MOCK_SOS.length, color: "bg-[#EFF6FF] text-[#2563EB]", link: "/marketing/so" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total PFIs" value={MOCK_PFIS.length} subtitle="This financial year" icon={<FileText className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Pending Approval" value={pendingPFIs} subtitle="Awaiting Director" alert={pendingPFIs > 0} icon={<Clock className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="Active SOs" value={MOCK_SOS.length} subtitle="In progress" icon={<ShoppingBag className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Pipeline Value" value={`$${(pipelineUsd/1000).toFixed(0)}k`} subtitle="Open PFI total" icon={<DollarSign className="w-5 h-5"/>} iconColor="bg-purple-50 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="PFI Pipeline" subtitle="Funnel overview" action={<Link href="/marketing/pfi" className="text-xs text-[#2563EB] hover:underline">Manage PFIs</Link>} />
          <div className="p-5 grid grid-cols-2 gap-3">
            {PFI_FUNNEL.map(f => (
              <Link key={f.label} href={f.link} className={`rounded-lg p-4 ${f.color} hover:opacity-90 transition-opacity`}>
                <p className="text-2xl font-bold">{f.count}</p>
                <p className="text-xs font-medium mt-1">{f.label}</p>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Recent PFIs" action={<Link href="/marketing/pfi" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_PFIS.map(pfi => (
              <div key={pfi.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">{pfi.number}</p>
                  <p className="text-xs text-[#94A3B8] truncate">{pfi.customerName}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-[#0F172A]">USD {pfi.totalUsd.toLocaleString()}</span>
                  <StatusBadge status={pfi.status} type="doc" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Active Sales Orders" action={<Link href="/marketing/so" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_SOS.map(so => (
              <div key={so.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div><p className="text-sm font-semibold text-[#0F172A]">{so.number}</p><p className="text-xs text-[#94A3B8]">{so.customerName} · ETD {so.etd}</p></div>
                <div className="flex items-center gap-3"><span className="text-sm font-bold">USD {so.totalUsd.toLocaleString()}</span><StatusBadge status={so.status} type="doc" /></div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Customer Activity" action={<Link href="/marketing/customers" className="text-xs text-[#2563EB] hover:underline">All customers</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_CUSTOMERS.slice(0, 5).map(c => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div><p className="text-sm font-medium text-[#0F172A]">{c.companyName.split(" ").slice(0, 3).join(" ")}</p><p className="text-xs text-[#94A3B8]">{c.country} · {c.paymentTerms}</p></div>
                <div className="text-right"><p className="text-xs font-semibold text-[#0F172A]">${(c.totalRevenue ?? 0).toLocaleString()}</p><p className="text-[10px] text-[#94A3B8]">Total revenue</p></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Production Manager ────────────────────────────────────────────────────────
function ProductionDashboard() {
  const active   = MOCK_BATCHES.filter(b => b.status === "in_progress").length;
  const pending  = MOCK_BATCHES.filter(b => b.status === "qc_pending").length;
  const approved = MOCK_BATCHES.filter(b => b.status === "qc_approved").length;
  const avgYield = MOCK_BATCHES.filter(b => b.yieldPct).reduce((s, b) => s + (b.yieldPct ?? 0), 0) / MOCK_BATCHES.filter(b => b.yieldPct).length;

  const YIELD_COLOR = (y?: number) => !y ? "text-[#94A3B8]" : y >= 95 ? "text-[#16A34A] font-semibold" : y >= 90 ? "text-[#D97706] font-semibold" : "text-[#DC2626] font-semibold";
  const STATUS_CHIP: Record<string, string> = {
    qc_approved: "bg-[#F0FDF4] text-[#16A34A]", qc_pending: "bg-[#FFFBEB] text-[#D97706]",
    in_progress: "bg-[#EFF6FF] text-[#2563EB]", planned: "bg-[#F1F5F9] text-[#475569]", qc_rejected: "bg-[#FEF2F2] text-[#DC2626]",
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Batches In Progress" value={active} subtitle="Active production runs" icon={<FlaskConical className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Awaiting QC" value={pending} subtitle="Ready for inspection" alert={pending > 0} icon={<ClipboardList className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="QC Approved" value={approved} subtitle="Ready to dispatch" icon={<CheckCircle2 className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Avg Yield" value={`${avgYield.toFixed(1)}%`} subtitle="Across completed batches" icon={<BarChart2 className="w-5 h-5"/>} iconColor="bg-purple-50 text-purple-600" />
      </div>

      <Card>
        <CardHeader title="Batch Register" subtitle="All production batches FY 26-27" action={<Link href="/production/batches" className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"><ArrowRight className="w-3.5 h-3.5"/>Full register</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              {["Batch No","Product","SO Ref","Planned (kg)","Actual (kg)","Yield %","Status"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_BATCHES.map(b => (
                <tr key={b.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-4 py-3 font-mono text-xs text-[#0F172A]">{b.batchNumber}</td>
                  <td className="px-4 py-3 text-xs font-medium text-[#0F172A]">{b.product}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#2563EB]">{b.soRef ?? "—"}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{b.plannedQtyKg.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{b.actualQtyKg?.toLocaleString() ?? "—"}</td>
                  <td className={`px-4 py-3 text-xs ${YIELD_COLOR(b.yieldPct)}`}>{b.yieldPct ? `${b.yieldPct}%` : "—"}</td>
                  <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${STATUS_CHIP[b.status] ?? ""}`}>{b.status.replace("_", " ").toUpperCase()}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Lot Allocation" subtitle="Link batches to SOs" action={<Link href="/production/lots" className="text-xs text-[#2563EB] hover:underline">Manage lots</Link>} />
          <div className="p-5 space-y-3">
            {MOCK_BATCHES.filter(b => b.status === "qc_approved").map(b => (
              <div key={b.id} className="flex items-center justify-between p-3 bg-[#F0FDF4] rounded-lg">
                <div><p className="text-xs font-semibold text-[#0F172A]">{b.batchNumber}</p><p className="text-xs text-[#475569]">{b.product} · {b.actualQtyKg?.toLocaleString()} kg</p></div>
                <Link href="/production/lots" className="text-xs text-[#2563EB] hover:underline">Allocate</Link>
              </div>
            ))}
            {MOCK_BATCHES.filter(b => b.status === "qc_approved").length === 0 && <p className="text-sm text-[#94A3B8] text-center py-4">No approved batches</p>}
          </div>
        </Card>
        <Card>
          <CardHeader title="QC Pending" action={<Link href="/production/qc" className="text-xs text-[#2563EB] hover:underline">QC console</Link>} />
          <div className="p-5 space-y-3">
            {MOCK_BATCHES.filter(b => b.status === "qc_pending").map(b => (
              <div key={b.id} className="flex items-center justify-between p-3 bg-[#FFFBEB] rounded-lg border border-[#D97706]/20">
                <div><p className="text-xs font-semibold text-[#0F172A]">{b.batchNumber}</p><p className="text-xs text-[#475569]">{b.product} · {b.actualQtyKg?.toLocaleString()} kg</p></div>
                <Link href="/production/qc" className="text-xs bg-[#D97706] text-white px-2.5 py-1 rounded-md hover:bg-[#B45309] transition-colors">Inspect</Link>
              </div>
            ))}
            {MOCK_BATCHES.filter(b => b.status === "qc_pending").length === 0 && <div className="flex flex-col items-center py-6 gap-1"><CheckCircle2 className="w-7 h-7 text-[#16A34A]"/><p className="text-sm text-[#94A3B8]">No batches pending QC</p></div>}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── QC Manager ────────────────────────────────────────────────────────────────
function QCDashboard() {
  const pending  = MOCK_BATCHES.filter(b => b.status === "qc_pending").length;
  const approved = MOCK_BATCHES.filter(b => b.status === "qc_approved").length;
  const rejected = MOCK_BATCHES.filter(b => b.status === "qc_rejected").length;
  const coaReady = MOCK_BATCHES.filter(b => b.coaGenerated).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Awaiting QC" value={pending} subtitle="Inspection required" alert={pending > 0} icon={<ClipboardList className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="QC Approved" value={approved} subtitle="This cycle" icon={<CheckCircle2 className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="QC Rejected" value={rejected} subtitle="Requires rework" alert={rejected > 0} icon={<AlertCircle className="w-5 h-5"/>} iconColor="bg-red-50 text-[#DC2626]" />
        <StatCard title="COA Generated" value={coaReady} subtitle="Certificates ready" icon={<FileText className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
      </div>

      <Card>
        <CardHeader title="QC Inspection Queue" action={<Link href="/production/qc" className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"><ArrowRight className="w-3.5 h-3.5"/>QC Console</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              {["Batch No","Product","Qty (kg)","Start Date","End Date","QC Result","Action"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_BATCHES.map(b => {
                const resultColor = !b.qcResult ? "text-[#94A3B8]" : b.qcResult === "pass" ? "text-[#16A34A] font-semibold" : "text-[#DC2626] font-semibold";
                return (
                  <tr key={b.id} className={`hover:bg-[#F8FAFC] ${b.qcResult === "fail" ? "bg-[#FEF2F2]" : ""}`}>
                    <td className="px-4 py-3 font-mono text-xs text-[#0F172A]">{b.batchNumber}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#0F172A]">{b.product}</td>
                    <td className="px-4 py-3 text-xs text-[#475569]">{(b.actualQtyKg ?? b.plannedQtyKg).toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-[#475569]">{b.startDate}</td>
                    <td className="px-4 py-3 text-xs text-[#475569]">{b.endDate ?? "In progress"}</td>
                    <td className={`px-4 py-3 text-xs uppercase ${resultColor}`}>{b.qcResult ?? "Pending"}</td>
                    <td className="px-4 py-3">
                      {b.status === "qc_pending" && <Link href="/production/qc" className="text-xs bg-[#2563EB] text-white px-2.5 py-1 rounded-md hover:bg-[#1D4ED8]">Inspect</Link>}
                      {b.status === "qc_approved" && <span className="text-xs text-[#16A34A] font-semibold">✓ Approved</span>}
                      {b.status === "qc_rejected" && <span className="text-xs text-[#DC2626] font-semibold">✗ Rejected</span>}
                      {b.status === "in_progress" && <span className="text-xs text-[#94A3B8]">Batch running</span>}
                      {b.status === "planned" && <span className="text-xs text-[#94A3B8]">Not started</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── Accounts Manager ──────────────────────────────────────────────────────────
function AccountsDashboard() {
  const overdue      = MOCK_PAYMENTS.filter(p => p.daysOverdue > 0 && p.status !== "received");
  const totalReceiv  = MOCK_PAYMENTS.filter(p => p.status !== "received").reduce((s, p) => s + p.amountUsd, 0);
  const totalOverdue = overdue.reduce((s, p) => s + p.amountUsd, 0);
  const usdExposure  = MOCK_SOS.reduce((s, o) => s + o.totalUsd, 0);

  const AGING = [
    { bucket: "0–30 days",  amount: 37800 + 32000, color: "text-[#16A34A]", bg: "bg-[#F0FDF4]" },
    { bucket: "31–60 days", amount: 31000,          color: "text-[#D97706]", bg: "bg-[#FFFBEB]" },
    { bucket: "61–90 days", amount: 0,              color: "text-[#EA580C]", bg: "bg-[#FFF7ED]" },
    { bucket: "90+ days",   amount: 24500,          color: "text-[#DC2626]", bg: "bg-[#FEF2F2]" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Receivables" value={`$${(totalReceiv/1000).toFixed(0)}k`} subtitle="Outstanding USD" icon={<DollarSign className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Overdue Amount" value={`$${(totalOverdue/1000).toFixed(0)}k`} subtitle={`${overdue.length} invoices`} alert={overdue.length > 0} icon={<AlertTriangle className="w-5 h-5"/>} iconColor="bg-red-50 text-[#DC2626]" />
        <StatCard title="USD Exposure" value={`$${(usdExposure/1000).toFixed(0)}k`} subtitle="Active SO value" icon={<Banknote className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Tally Sync" value="6h ago" subtitle="24 entries pushed" icon={<CheckCircle2 className="w-5 h-5"/>} iconColor="bg-purple-50 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Aging Buckets" subtitle="Receivables by overdue period" action={<Link href="/accounts/aging" className="text-xs text-[#2563EB] hover:underline">Full report</Link>} />
          <div className="p-5 space-y-3">
            {AGING.map(a => (
              <div key={a.bucket} className={`flex items-center justify-between p-3 ${a.bg} rounded-lg`}>
                <p className="text-sm font-semibold text-[#0F172A]">{a.bucket}</p>
                <p className={`text-sm font-bold ${a.color}`}>${a.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Invoice Status" action={<Link href="/accounts/payments" className="text-xs text-[#2563EB] hover:underline">All payments</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_PAYMENTS.map(pay => (
              <div key={pay.id} className={`flex items-center justify-between px-5 py-3.5 hover:bg-[#F8FAFC] ${pay.daysOverdue > 0 && pay.status !== "received" ? "border-l-2 border-l-[#DC2626]" : ""}`}>
                <div><p className="text-sm font-semibold text-[#0F172A]">{pay.invoiceNumber}</p><p className="text-xs text-[#94A3B8] mt-0.5">{pay.customerName}</p></div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#0F172A]">USD {pay.amountUsd.toLocaleString()}</p>
                  {pay.daysOverdue > 0 && pay.status !== "received" ? <p className="text-xs text-[#DC2626] font-semibold mt-0.5">{pay.daysOverdue}d overdue</p> : <StatusBadge status={pay.status} type="generic" />}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Store / Logistics Manager ─────────────────────────────────────────────────
function InventoryDashboard() {
  const lowStock  = MOCK_STOCK.filter(s => s.lowStock).length;
  const rmItems   = MOCK_STOCK.filter(s => s.category === "RM");
  const fgItems   = MOCK_STOCK.filter(s => s.category === "FG");
  const totalFgKg = fgItems.reduce((s, i) => s + i.currentStockKg, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Low Stock Alerts" value={lowStock} subtitle="Below reorder level" alert={lowStock > 0} icon={<AlertTriangle className="w-5 h-5"/>} iconColor="bg-red-50 text-[#DC2626]" />
        <StatCard title="RM Items" value={rmItems.length} subtitle="Raw material lines" icon={<Package className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="FG Ready (kg)" value={totalFgKg.toLocaleString()} subtitle="Finished goods stock" icon={<Truck className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Pending GRNs" value={2} subtitle="Awaiting receipt" icon={<ClipboardList className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
      </div>

      <Card>
        <CardHeader title="Stock Levels" subtitle="Current inventory" action={<Link href="/inventory/stock" className="flex items-center gap-1 text-xs text-[#2563EB] hover:underline"><ArrowRight className="w-3.5 h-3.5"/>Full inventory</Link>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              {["Code","Item","Category","Current Stock","Reorder Level","Location","Status"].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#475569] uppercase">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-[#F8FAFC]">
              {MOCK_STOCK.map(item => (
                <tr key={item.id} className={`hover:bg-[#F8FAFC] ${item.lowStock ? "bg-[#FEF2F2]" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs text-[#2563EB]">{item.code}</td>
                  <td className="px-4 py-3 text-xs font-medium text-[#0F172A]">{item.name}</td>
                  <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${item.category === "FG" ? "bg-[#EFF6FF] text-[#2563EB]" : "bg-[#F1F5F9] text-[#475569]"}`}>{item.category}</span></td>
                  <td className="px-4 py-3 text-xs font-semibold text-[#0F172A]">{item.currentStockKg.toLocaleString()} kg</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{item.reorderLevelKg.toLocaleString()} kg</td>
                  <td className="px-4 py-3 text-xs text-[#475569]">{item.location}</td>
                  <td className="px-4 py-3">
                    {item.lowStock
                      ? <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-[#FEF2F2] text-[#DC2626] px-2 py-0.5 rounded"><AlertCircle className="w-3 h-3"/>Low Stock</span>
                      : <span className="inline-flex text-[10px] font-bold bg-[#F0FDF4] text-[#16A34A] px-2 py-0.5 rounded">OK</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardHeader title="Pending GRNs" action={<Link href="/inventory/grn" className="text-xs text-[#2563EB] hover:underline">GRN register</Link>} />
        <div className="p-5 space-y-3">
          {[{ grn: "GRN-0012-26", supplier: "Aditya Chemicals", item: "Phthalocyanine Blue (Crude)", qty: "2,000 kg", eta: "28-Jun-2026" },
            { grn: "GRN-0013-26", supplier: "Sudarshan Chemicals", item: "Dispersant Base", qty: "500 kg", eta: "30-Jun-2026" }].map(g => (
            <div key={g.grn} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg">
              <div><p className="text-xs font-semibold text-[#0F172A]">{g.grn}</p><p className="text-xs text-[#475569]">{g.supplier} · {g.item}</p></div>
              <div className="text-right"><p className="text-xs font-semibold text-[#0F172A]">{g.qty}</p><p className="text-[10px] text-[#94A3B8]">ETA {g.eta}</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── HR Admin ──────────────────────────────────────────────────────────────────
function HRDashboard() {
  const presentToday = MOCK_ATTENDANCE.filter(a => a.status === "present").length;
  const onLeave      = MOCK_ATTENDANCE.filter(a => a.status === "leave").length;
  const halfDay      = MOCK_ATTENDANCE.filter(a => a.status === "half_day").length;
  const pendingLeave = MOCK_LEAVE_REQUESTS.filter(l => l.status === "pending").length;

  const LEAVE_CHIP: Record<string, string> = {
    CL: "bg-[#EFF6FF] text-[#2563EB]", SL: "bg-[#FFFBEB] text-[#D97706]", EL: "bg-[#F0FDF4] text-[#16A34A]",
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Present Today" value={presentToday} subtitle={`of ${MOCK_ATTENDANCE.length} total`} icon={<Users className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="On Leave" value={onLeave} subtitle="Today" icon={<CalendarDays className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Half Day" value={halfDay} subtitle="Today" icon={<Clock className="w-5 h-5"/>} iconColor="bg-amber-50 text-[#D97706]" />
        <StatCard title="Pending Leave Req." value={pendingLeave} subtitle="Awaiting approval" alert={pendingLeave > 0} icon={<AlertCircle className="w-5 h-5"/>} iconColor="bg-red-50 text-[#DC2626]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Today's Attendance" subtitle={TODAY} action={<Link href="/hr/attendance" className="text-xs text-[#2563EB] hover:underline">Full view</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_ATTENDANCE.map(a => {
              const dot = a.status === "present" ? "bg-[#16A34A]" : a.status === "leave" ? "bg-[#DC2626]" : "bg-[#D97706]";
              const label = a.status === "present" ? "Present" : a.status === "leave" ? "On Leave" : "Half Day";
              return (
                <div key={a.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${dot}`} />
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">{a.employeeName}</p>
                      <p className="text-xs text-[#94A3B8]">{a.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-[#0F172A]">{label}</p>
                    {a.inTime && <p className="text-[10px] text-[#94A3B8]">{a.inTime} – {a.outTime ?? "—"}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <CardHeader title="Leave Requests" action={<Link href="/hr/leave" className="text-xs text-[#2563EB] hover:underline">Manage leaves</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_LEAVE_REQUESTS.map(lr => (
              <div key={lr.id} className={`flex items-center justify-between px-5 py-3.5 hover:bg-[#F8FAFC] ${lr.status === "pending" ? "border-l-2 border-l-[#D97706]" : ""}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#0F172A]">{lr.employeeName}</p>
                    <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold ${LEAVE_CHIP[lr.leaveType]}`}>{lr.leaveType}</span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-0.5">{lr.fromDate} → {lr.toDate} · {lr.days}d · {lr.department}</p>
                </div>
                <StatusBadge status={lr.status} type="generic" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Viewer (Marketing staff) ──────────────────────────────────────────────────
function ViewerDashboard({ name }: { name: string }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Open PFIs" value={MOCK_PFIS.length} subtitle="This FY" icon={<FileText className="w-5 h-5"/>} iconColor="bg-blue-50 text-[#2563EB]" />
        <StatCard title="Active SOs" value={MOCK_SOS.length} subtitle="In progress" icon={<ShoppingBag className="w-5 h-5"/>} iconColor="bg-green-50 text-[#16A34A]" />
        <StatCard title="Active Customers" value={MOCK_CUSTOMERS.filter(c => c.status === "active").length} subtitle="In database" icon={<Users className="w-5 h-5"/>} iconColor="bg-purple-50 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Recent PFIs" action={<Link href="/marketing/pfi" className="text-xs text-[#2563EB] hover:underline">View all</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_PFIS.slice(0, 4).map(pfi => (
              <div key={pfi.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div><p className="text-sm font-semibold text-[#0F172A]">{pfi.number}</p><p className="text-xs text-[#94A3B8] truncate">{pfi.customerName}</p></div>
                <StatusBadge status={pfi.status} type="doc" />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Customer List" action={<Link href="/marketing/customers" className="text-xs text-[#2563EB] hover:underline">All customers</Link>} />
          <div className="divide-y divide-[#F8FAFC]">
            {MOCK_CUSTOMERS.slice(0, 4).map(c => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 hover:bg-[#F8FAFC]">
                <div><p className="text-sm font-medium text-[#0F172A] truncate max-w-[160px]">{c.companyName}</p><p className="text-xs text-[#94A3B8]">{c.country} · {c.paymentTerms}</p></div>
                <StatusBadge status={c.status} type="generic" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── Route ────────────────────────────────────────────────────────────────────
const ROLE_BADGE: Record<UserRole, { label: string; color: string }> = {
  director:           { label: "Director View",              color: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]" },
  export_manager:     { label: "Export Manager View",        color: "bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]" },
  marketing_manager:  { label: "Marketing Manager View",     color: "bg-[#FDF4FF] text-[#9333EA] border-[#E9D5FF]" },
  production_manager: { label: "Production Manager View",    color: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]" },
  qc_manager:         { label: "QC Manager View",            color: "bg-[#ECFEFF] text-[#0891B2] border-[#A5F3FC]" },
  store_manager:      { label: "Logistics View",             color: "bg-[#FFF7ED] text-[#EA580C] border-[#FED7AA]" },
  accounts_manager:   { label: "Accounts View",              color: "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]" },
  hr_admin:           { label: "HR Admin View",              color: "bg-[#FEF2F2] text-[#DC2626] border-[#FECACA]" },
  viewer:             { label: "Marketing Team",             color: "bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]" },
};

export default function DashboardPage() {
  const { user } = useAuthStore();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const role = user?.role ?? "viewer";
  const badge = ROLE_BADGE[role];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${greeting}, ${user?.name?.split(" ")[0]} 👋`}
        subtitle={`${user?.department} · Enterprise overview · ${TODAY}`}
      >
        <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${badge.color}`}>
          {badge.label}
        </span>
      </PageHeader>

      {role === "director"           && <DirectorDashboard />}
      {role === "export_manager"     && <ExportDashboard />}
      {role === "marketing_manager"  && <MarketingDashboard />}
      {role === "production_manager" && <ProductionDashboard />}
      {role === "qc_manager"         && <QCDashboard />}
      {role === "store_manager"      && <InventoryDashboard />}
      {role === "accounts_manager"   && <AccountsDashboard />}
      {role === "hr_admin"           && <HRDashboard />}
      {role === "viewer"             && <ViewerDashboard name={user?.name ?? ""} />}
    </div>
  );
}
