export const NAV_ITEMS = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    title: "Finance",
    href: "/finance",
    icon: "DollarSign",
    children: [
      { title: "Overview", href: "/finance", icon: "BarChart2" },
      { title: "Invoices", href: "/finance/invoices", icon: "FileText" },
      { title: "Transactions", href: "/finance/transactions", icon: "ArrowLeftRight" },
      { title: "Accounts", href: "/finance/accounts", icon: "CreditCard" },
      { title: "Reports", href: "/finance/reports", icon: "TrendingUp" },
    ],
  },
  {
    title: "Human Resources",
    href: "/hr",
    icon: "Users",
    children: [
      { title: "Employees", href: "/hr", icon: "UserCheck" },
      { title: "Payroll", href: "/hr/payroll", icon: "Banknote" },
      { title: "Attendance", href: "/hr/attendance", icon: "Clock" },
      { title: "Leave", href: "/hr/leave", icon: "CalendarOff" },
      { title: "Recruitment", href: "/hr/recruitment", icon: "UserPlus" },
    ],
  },
  {
    title: "Inventory",
    href: "/inventory",
    icon: "Package",
    children: [
      { title: "Products", href: "/inventory", icon: "Boxes" },
      { title: "Warehouses", href: "/inventory/warehouses", icon: "Warehouse" },
      { title: "Stock Movements", href: "/inventory/movements", icon: "ArrowUpDown" },
      { title: "Adjustments", href: "/inventory/adjustments", icon: "SlidersHorizontal" },
    ],
  },
  {
    title: "Procurement",
    href: "/procurement",
    icon: "ShoppingCart",
    children: [
      { title: "Purchase Orders", href: "/procurement", icon: "ClipboardList" },
      { title: "Vendors", href: "/procurement/vendors", icon: "Building2" },
      { title: "RFQ", href: "/procurement/rfq", icon: "FilePlus" },
      { title: "Receipts", href: "/procurement/receipts", icon: "PackageCheck" },
    ],
  },
  {
    title: "Sales",
    href: "/sales",
    icon: "TrendingUp",
    children: [
      { title: "Orders", href: "/sales", icon: "ShoppingBag" },
      { title: "Customers", href: "/sales/customers", icon: "Users2" },
      { title: "Quotations", href: "/sales/quotations", icon: "FileQuestion" },
      { title: "CRM Pipeline", href: "/sales/crm", icon: "Kanban" },
    ],
  },
  {
    title: "Manufacturing",
    href: "/manufacturing",
    icon: "Factory",
    children: [
      { title: "Work Orders", href: "/manufacturing", icon: "ClipboardEdit" },
      { title: "BOM", href: "/manufacturing/bom", icon: "GitBranch" },
      { title: "Routing", href: "/manufacturing/routing", icon: "Route" },
    ],
  },
  {
    title: "Projects",
    href: "/projects",
    icon: "FolderKanban",
  },
  {
    title: "Reports",
    href: "/reports",
    icon: "BarChart3",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: "Settings",
  },
];
