import type {
  Customer, Product, PFI, SalesOrder, Shipment, Batch,
  StockItem, PaymentRecord, AttendanceRecord, LeaveRequest,
  AuditLog, Notification, MSPLUser,
} from "@/types/mspl";

export const MOCK_USERS: MSPLUser[] = [
  { id: "u1",  name: "Hari Shetty",    email: "hari@mspl.in",      role: "director",           department: "Management",           status: "active", lastLogin: "27-Jun-2026 09:14" },
  { id: "u2",  name: "Arunaa",         email: "arunaa@mspl.in",    role: "export_manager",     department: "Export",               status: "active", lastLogin: "27-Jun-2026 08:45" },
  { id: "u3",  name: "Ashmitha",       email: "ashmitha@mspl.in",  role: "marketing_manager",  department: "Marketing",            status: "active", lastLogin: "27-Jun-2026 08:52" },
  { id: "u4",  name: "Mokshika",       email: "mokshika@mspl.in",  role: "viewer",             department: "Marketing",            status: "active", lastLogin: "27-Jun-2026 09:05" },
  { id: "u5",  name: "Vidi",           email: "vidi@mspl.in",      role: "viewer",             department: "Marketing",            status: "active", lastLogin: "27-Jun-2026 09:10" },
  { id: "u6",  name: "Muthu",          email: "muthu@mspl.in",     role: "viewer",             department: "Marketing & Database", status: "active", lastLogin: "27-Jun-2026 09:20" },
  { id: "u7",  name: "Ritish",         email: "ritish@mspl.in",    role: "store_manager",      department: "Logistics",            status: "active", lastLogin: "27-Jun-2026 09:30" },
  { id: "u8",  name: "Anil Wagh",      email: "anil@mspl.in",      role: "production_manager", department: "Production",           status: "active", lastLogin: "27-Jun-2026 07:45" },
  { id: "u9",  name: "Shantha Shetty", email: "shantha@mspl.in",   role: "accounts_manager",   department: "Accounts",             status: "active", lastLogin: "27-Jun-2026 08:15" },
  { id: "u10", name: "Swapnile",       email: "swapnile@mspl.in",  role: "qc_manager",         department: "QC",                   status: "active", lastLogin: "27-Jun-2026 10:02" },
  { id: "u11", name: "Deepa Iyer",     email: "deepa@mspl.in",     role: "hr_admin",           department: "HR",                   status: "active", lastLogin: "26-Jun-2026 16:00" },
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "c1", code: "CUST-001",
    companyName: "Betek Boya ve Kimya San. Tic. A.Ş.",
    country: "Turkey", countryCode: "TR",
    primaryContact: "Mehmet Yilmaz", email: "mehmet@betek.com.tr", phone: "+90 212 555 0101",
    paymentTerms: "LC at Sight", creditLimitUsd: 250000, commissionPct: 2.5,
    incoterm: "CFR", currency: "USD", swiftCode: "FINANSTRISXXX",
    status: "active", totalRevenue: 487500, lastOrderDate: "15-Jun-2026",
  },
  {
    id: "c2", code: "CUST-002",
    companyName: "Ferro Corporation GmbH",
    country: "Germany", countryCode: "DE",
    primaryContact: "Klaus Fischer", email: "k.fischer@ferro.de", phone: "+49 89 444 2200",
    paymentTerms: "Usance DP", creditLimitUsd: 300000, commissionPct: 1.8,
    incoterm: "FOB", currency: "USD", swiftCode: "DEUTDEDBXXX",
    status: "active", totalRevenue: 362000, lastOrderDate: "08-Jun-2026",
  },
  {
    id: "c3", code: "CUST-003",
    companyName: "Asian Paints Limited",
    country: "India", countryCode: "IN",
    primaryContact: "Rahul Mehra", email: "r.mehra@asianpaints.com", phone: "+91 22 6221 0000",
    paymentTerms: "Open Credit", creditLimitUsd: 500000, commissionPct: 0,
    incoterm: "FOB", currency: "INR", swiftCode: "",
    status: "active", totalRevenue: 291000, lastOrderDate: "20-Jun-2026",
  },
  {
    id: "c4", code: "CUST-004",
    companyName: "Sun Chemical Corporation",
    country: "USA", countryCode: "US",
    primaryContact: "David Williams", email: "d.williams@sunchemical.com", phone: "+1 201 820 2000",
    paymentTerms: "Advance", creditLimitUsd: 150000, commissionPct: 3,
    incoterm: "CIF", currency: "USD", swiftCode: "BOFAUS3NXXX",
    status: "active", totalRevenue: 198000, lastOrderDate: "01-Jun-2026",
  },
  {
    id: "c5", code: "CUST-005",
    companyName: "Sigma Coatings B.V.",
    country: "Netherlands", countryCode: "NL",
    primaryContact: "Jan van Berg", email: "j.berg@sigmacoatings.nl", phone: "+31 10 400 4400",
    paymentTerms: "Sight DP", creditLimitUsd: 200000, commissionPct: 2,
    incoterm: "CIF", currency: "EUR",
    status: "active", totalRevenue: 156000, lastOrderDate: "18-May-2026",
  },
  {
    id: "c6", code: "CUST-006",
    companyName: "Berger Paints India Ltd.",
    country: "India", countryCode: "IN",
    primaryContact: "Sunil Ghosh", email: "s.ghosh@bergerpaints.com", phone: "+91 33 2217 8100",
    paymentTerms: "Open Credit", creditLimitUsd: 400000, commissionPct: 0,
    incoterm: "FOB", currency: "INR",
    status: "inactive", totalRevenue: 87000, lastOrderDate: "10-Feb-2026",
  },
];

export const MOCK_PRODUCTS: Product[] = [
  // ── Pigments ──────────────────────────────────────────────────────────────
  {
    id: "p1", code: "PB15:4", name: "Pigment Blue 15:4",
    colourIndex: "PB 15:4", casNumber: "147-14-8", hsn: "32041700",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.60, moisture: "< 0.5%", tintingStrength: "Very High",
    moshValue: "< 1 mg/kg", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 36,
  },
  {
    id: "p2", code: "PB15:3", name: "Pigment Blue 15:3",
    colourIndex: "PB 15:3", casNumber: "147-14-8", hsn: "32041700",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.60, moisture: "< 0.5%", tintingStrength: "Very High",
    moshValue: "< 1 mg/kg", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 36,
  },
  {
    id: "p3", code: "PB15:1", name: "Pigment Blue 15:1",
    colourIndex: "PB 15:1", casNumber: "147-14-8", hsn: "32041700",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.58, moisture: "< 0.5%", tintingStrength: "High",
    moshValue: "< 1 mg/kg", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 36,
  },
  {
    id: "p4", code: "PB15:0", name: "Pigment Blue 15:0",
    colourIndex: "PB 15:0", casNumber: "147-14-8", hsn: "32041700",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.57, moisture: "< 0.5%", tintingStrength: "Standard",
    moshValue: "< 2 mg/kg", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 36,
  },
  {
    id: "p5", code: "PG7", name: "Pigment Green 7",
    colourIndex: "PG 7", casNumber: "1328-53-6", hsn: "32041700",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.92, moisture: "< 0.3%", tintingStrength: "High",
    moshValue: "< 1 mg/kg", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 36,
  },
  // ── Additives (MA Spersh series) ──────────────────────────────────────────
  {
    id: "p6", code: "MAS-3033", name: "MA Spersh 3033",
    colourIndex: "—", casNumber: "Proprietary", hsn: "38249990",
    scometStatus: "clear", ghs: "GHS07 - Irritant", status: "active",
    density: 1.05, moisture: "N/A", tintingStrength: "N/A",
    moshValue: "Not applicable", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 24,
  },
  {
    id: "p7", code: "MAS-3033I", name: "MA Spersh 3033-I",
    colourIndex: "—", casNumber: "Proprietary", hsn: "38249990",
    scometStatus: "clear", ghs: "GHS07 - Irritant", status: "active",
    density: 1.05, moisture: "N/A", tintingStrength: "N/A",
    moshValue: "Not applicable", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 24,
  },
  {
    id: "p8", code: "MAS-3034", name: "MA Spersh 3034",
    colourIndex: "—", casNumber: "Proprietary", hsn: "38249990",
    scometStatus: "clear", ghs: "GHS07 - Irritant", status: "active",
    density: 1.06, moisture: "N/A", tintingStrength: "N/A",
    moshValue: "Not applicable", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 24,
  },
  {
    id: "p9", code: "MAS-3036", name: "MA Spersh 3036",
    colourIndex: "—", casNumber: "Proprietary", hsn: "38249990",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.04, moisture: "N/A", tintingStrength: "N/A",
    moshValue: "Not applicable", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 24,
  },
  {
    id: "p10", code: "MAS-3039", name: "MA Spersh 3039",
    colourIndex: "—", casNumber: "Proprietary", hsn: "38249990",
    scometStatus: "clear", ghs: "Non-Hazardous", status: "active",
    density: 1.04, moisture: "N/A", tintingStrength: "N/A",
    moshValue: "Not applicable", pfasStatus: "Not applicable", reachRegistered: true, rohsCompliant: true,
    drumCapacityKg: 25, drumsPerPallet: 40, shelfLifeMonths: 24,
  },
];

export const MOCK_PFIS: PFI[] = [
  {
    id: "pfi1", number: "MSPL/PFI/001/26-27",
    customerId: "c1", customerName: "Betek Boya ve Kimya San. Tic. A.Ş.",
    lines: [{ productId: "p2", productName: "Pigment Blue 15:3", quantityKg: 5000, unitPriceUsd: 9.80, totalUsd: 49000 }],
    totalUsd: 49000, currency: "USD", incoterm: "CFR", paymentTerms: "LC at Sight",
    validityDate: "15-Jul-2026", status: "approved",
    createdBy: "Ashmitha", createdAt: "02-Jun-2026",
    approvedBy: "Hari Shetty", approvedAt: "03-Jun-2026",
    comments: [
      { author: "Ashmitha", role: "Marketing Manager", action: "submitted", comment: "Standard PFI for Betek Q2 order.", timestamp: "02-Jun-2026 14:32" },
      { author: "Hari Shetty", role: "Director", action: "approved", comment: "Approved. Proceed with SO.", timestamp: "03-Jun-2026 09:15" },
    ],
  },
  {
    id: "pfi2", number: "MSPL/PFI/002/26-27",
    customerId: "c2", customerName: "Ferro Corporation GmbH",
    lines: [
      { productId: "p1", productName: "Pigment Blue 15:4", quantityKg: 2500, unitPriceUsd: 10.20, totalUsd: 25500 },
      { productId: "p5", productName: "Pigment Green 7", quantityKg: 1500, unitPriceUsd: 14.50, totalUsd: 21750 },
    ],
    totalUsd: 47250, currency: "USD", incoterm: "FOB", paymentTerms: "Usance DP",
    validityDate: "30-Jun-2026", status: "pending_review",
    createdBy: "Ashmitha", createdAt: "20-Jun-2026",
    comments: [
      { author: "Ashmitha", role: "Marketing Manager", action: "submitted", comment: "Ferro repeat order. Prices as per framework.", timestamp: "20-Jun-2026 11:05" },
    ],
  },
  {
    id: "pfi3", number: "MSPL/PFI/003/26-27",
    customerId: "c4", customerName: "Sun Chemical Corporation",
    lines: [{ productId: "p5", productName: "Pigment Green 7", quantityKg: 1000, unitPriceUsd: 14.50, totalUsd: 14500 }],
    totalUsd: 14500, currency: "USD", incoterm: "CIF", paymentTerms: "Advance",
    validityDate: "25-Jul-2026", status: "draft",
    createdBy: "Ashmitha", createdAt: "25-Jun-2026", comments: [],
  },
  {
    id: "pfi4", number: "MSPL/PFI/004/26-27",
    customerId: "c5", customerName: "Sigma Coatings B.V.",
    lines: [{ productId: "p2", productName: "Pigment Blue 15:3", quantityKg: 3000, unitPriceUsd: 9.20, totalUsd: 27600 }],
    totalUsd: 27600, currency: "USD", incoterm: "CIF", paymentTerms: "Sight DP",
    validityDate: "10-Jul-2026", status: "rejected",
    createdBy: "Ashmitha", createdAt: "15-Jun-2026",
    comments: [
      { author: "Ashmitha", role: "Marketing Manager", action: "submitted", comment: "", timestamp: "15-Jun-2026 10:00" },
      { author: "Hari Shetty", role: "Director", action: "rejected", comment: "Price is below framework rate for PB15:3. Resubmit at USD 9.80/kg minimum.", timestamp: "15-Jun-2026 17:42" },
    ],
  },
];

export const MOCK_SOS: SalesOrder[] = [
  {
    id: "so1", number: "DES/0001/26-27", pfiRef: "MSPL/PFI/001/26-27",
    customerId: "c1", customerName: "Betek Boya ve Kimya San. Tic. A.Ş.", country: "Turkey",
    lines: [{ productId: "p2", productName: "Pigment Blue 15:3", quantityKg: 5000, unitPriceUsd: 9.80, totalUsd: 49000 }],
    totalUsd: 49000, commissionUsd: 1225,
    paymentTerms: "LC at Sight", incoterm: "CFR",
    etd: "15-Jul-2026", status: "approved",
    createdBy: "Ashmitha", createdAt: "04-Jun-2026",
    anomalies: [],
  },
  {
    id: "so2", number: "DES/0002/26-27", pfiRef: "MSPL/PFI/002/26-27",
    customerId: "c2", customerName: "Ferro Corporation GmbH", country: "Germany",
    lines: [
      { productId: "p1", productName: "Pigment Blue 15:4", quantityKg: 2500, unitPriceUsd: 10.20, totalUsd: 25500 },
      { productId: "p5", productName: "Pigment Green 7", quantityKg: 1500, unitPriceUsd: 14.50, totalUsd: 21750 },
    ],
    totalUsd: 47250, commissionUsd: 850.50,
    paymentTerms: "Usance DP", incoterm: "FOB",
    etd: "30-Jul-2026", status: "draft",
    createdBy: "Ashmitha", createdAt: "21-Jun-2026",
    anomalies: [
      {
        code: "A-01", title: "Price Mismatch SO vs PFI",
        description: "PB15:4 unit price on SO (USD 10.20) differs from PFI (USD 10.20) — verify commission deduction.",
        severity: "warning", acknowledged: false, triggeredAt: "21-Jun-2026 11:07",
      },
    ],
  },
  {
    id: "so3", number: "DES/0003/26-27",
    customerId: "c3", customerName: "Asian Paints Limited", country: "India",
    lines: [{ productId: "p6", productName: "MA Spersh 3033", quantityKg: 5000, unitPriceUsd: 6.40, totalUsd: 32000 }],
    totalUsd: 32000, commissionUsd: 0,
    paymentTerms: "Open Credit", incoterm: "FOB",
    etd: "05-Jul-2026", status: "dispatched",
    createdBy: "Ashmitha", createdAt: "10-Jun-2026",
    anomalies: [],
  },
];

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: "sh1", soRef: "DES/0001/26-27",
    customerId: "c1", customerName: "Betek Boya ve Kimya San. Tic. A.Ş.", country: "Turkey",
    product: "Pigment Blue 15:3", quantityKg: 5000, totalUsd: 49000,
    etd: "15-Jul-2026", eta: "02-Aug-2026",
    vessel: "MSC FLAMINIA", container: "MSCU4821934",
    status: "preparing", paymentStatus: "pending",
    docsComplete: 6, docsTotal: 26,
    documents: [
      // Stage 1 — Pre-Shipment (4)
      { code: "PFI",  name: "Proforma Invoice",              stage: "pre_shipment",     status: "approved" },
      { code: "SO",   name: "Sales Order",                   stage: "pre_shipment",     status: "approved" },
      { code: "EO",   name: "Export Order",                  stage: "pre_shipment",     status: "approved" },
      { code: "SM",   name: "Sample Memo",                   stage: "pre_shipment",     status: "generated" },
      // Stage 2 — Dispatch & Packing (5)
      { code: "DI",   name: "Dispatch Instruction",          stage: "dispatch_packing", status: "draft" },
      { code: "SMRK", name: "Shipping Marks",                stage: "dispatch_packing", status: "draft" },
      { code: "INV",  name: "Invoice",                       stage: "dispatch_packing", status: "not_started" },
      { code: "ER",   name: "Examination Report",            stage: "dispatch_packing", status: "not_started" },
      { code: "PL",   name: "Packing List",                  stage: "dispatch_packing", status: "not_started" },
      // Stage 3 — Customs / CHA (4)
      { code: "CHA",  name: "Letter to CHA",                 stage: "customs",          status: "not_started" },
      { code: "AXA",  name: "Annexure A",                    stage: "customs",          status: "not_started" },
      { code: "NHD",  name: "Non-Hazardous Declaration",     stage: "customs",          status: "not_started" },
      { code: "SCD",  name: "SCOMET Declaration",            stage: "customs",          status: "not_started" },
      // Stage 4 — Shipping (4)
      { code: "SDET", name: "Shipping Details",              stage: "shipping",         status: "not_started" },
      { code: "BLD",  name: "B/L Draft",                     stage: "shipping",         status: "not_started" },
      { code: "SLEO", name: "Shipping Bill / LEO",           stage: "shipping",         status: "not_started" },
      { code: "BL",   name: "Bill of Lading",                stage: "shipping",         status: "not_started" },
      // Stage 5 — Final Documents (5)
      { code: "CINV", name: "Commercial Invoice (Final)",    stage: "final_docs",       status: "not_started" },
      { code: "PLF",  name: "Packing List (Final)",          stage: "final_docs",       status: "not_started" },
      { code: "COO",  name: "Certificate of Origin",         stage: "final_docs",       status: "not_started" },
      { code: "FC",   name: "Fumigation Certificate",        stage: "final_docs",       status: "not_started" },
      { code: "IC",   name: "Insurance Certificate",         stage: "final_docs",       status: "not_started" },
      // Stage 6 — Post-Shipment Banking (4)
      { code: "CLB",  name: "Covering Letter (Bank)",        stage: "banking",          status: "not_started" },
      { code: "BCL",  name: "Bill Collection Letter",        stage: "banking",          status: "not_started" },
      { code: "BOE",  name: "Bill of Exchange",              stage: "banking",          status: "not_started" },
      { code: "CCL",  name: "Customer Cover Letter",         stage: "banking",          status: "not_started" },
    ],
  },
  {
    id: "sh2", soRef: "DES/9987/25-26",
    customerId: "c2", customerName: "Ferro Corporation GmbH", country: "Germany",
    product: "Pigment Blue 15:4", quantityKg: 2500, totalUsd: 25500,
    etd: "25-May-2026", eta: "12-Jun-2026",
    vessel: "MSC MAYA", container: "MSCU9934211",
    blNumber: "MSCUTY001234",
    status: "in_transit", paymentStatus: "pending",
    docsComplete: 22, docsTotal: 26,
    documents: [
      // Stage 1 — Pre-Shipment (4) — all approved
      { code: "PFI",  name: "Proforma Invoice",              stage: "pre_shipment",     status: "approved" },
      { code: "SO",   name: "Sales Order",                   stage: "pre_shipment",     status: "approved" },
      { code: "EO",   name: "Export Order",                  stage: "pre_shipment",     status: "approved" },
      { code: "SM",   name: "Sample Memo",                   stage: "pre_shipment",     status: "approved" },
      // Stage 2 — Dispatch & Packing (5) — all approved
      { code: "DI",   name: "Dispatch Instruction",          stage: "dispatch_packing", status: "approved" },
      { code: "SMRK", name: "Shipping Marks",                stage: "dispatch_packing", status: "approved" },
      { code: "INV",  name: "Invoice",                       stage: "dispatch_packing", status: "approved" },
      { code: "ER",   name: "Examination Report",            stage: "dispatch_packing", status: "approved" },
      { code: "PL",   name: "Packing List",                  stage: "dispatch_packing", status: "approved" },
      // Stage 3 — Customs / CHA (4) — all approved
      { code: "CHA",  name: "Letter to CHA",                 stage: "customs",          status: "approved" },
      { code: "AXA",  name: "Annexure A",                    stage: "customs",          status: "approved" },
      { code: "NHD",  name: "Non-Hazardous Declaration",     stage: "customs",          status: "approved" },
      { code: "SCD",  name: "SCOMET Declaration",            stage: "customs",          status: "approved" },
      // Stage 4 — Shipping (4) — all approved
      { code: "SDET", name: "Shipping Details",              stage: "shipping",         status: "approved" },
      { code: "BLD",  name: "B/L Draft",                     stage: "shipping",         status: "approved" },
      { code: "SLEO", name: "Shipping Bill / LEO",           stage: "shipping",         status: "approved" },
      { code: "BL",   name: "Bill of Lading",                stage: "shipping",         status: "approved" },
      // Stage 5 — Final Documents (5) — 2 done, 3 pending
      { code: "CINV", name: "Commercial Invoice (Final)",    stage: "final_docs",       status: "approved" },
      { code: "PLF",  name: "Packing List (Final)",          stage: "final_docs",       status: "approved" },
      { code: "COO",  name: "Certificate of Origin",         stage: "final_docs",       status: "draft" },
      { code: "FC",   name: "Fumigation Certificate",        stage: "final_docs",       status: "not_started" },
      { code: "IC",   name: "Insurance Certificate",         stage: "final_docs",       status: "not_started" },
      // Stage 6 — Post-Shipment Banking (4) — pending
      { code: "CLB",  name: "Covering Letter (Bank)",        stage: "banking",          status: "not_started" },
      { code: "BCL",  name: "Bill Collection Letter",        stage: "banking",          status: "not_started" },
      { code: "BOE",  name: "Bill of Exchange",              stage: "banking",          status: "not_started" },
      { code: "CCL",  name: "Customer Cover Letter",         stage: "banking",          status: "not_started" },
    ],
  },
  {
    id: "sh3", soRef: "DES/9950/25-26",
    customerId: "c5", customerName: "Sigma Coatings B.V.", country: "Netherlands",
    product: "Pigment Green 7", quantityKg: 3000, totalUsd: 43500,
    etd: "10-Apr-2026", eta: "28-Apr-2026",
    vessel: "CMA CGM MARCO POLO", container: "CMAU1234567",
    blNumber: "CMADUB0012345",
    status: "delivered", paymentStatus: "received",
    docsComplete: 26, docsTotal: 26,
    documents: [
      { code: "PFI",  name: "Proforma Invoice",              stage: "pre_shipment",     status: "approved" },
      { code: "SO",   name: "Sales Order",                   stage: "pre_shipment",     status: "approved" },
      { code: "EO",   name: "Export Order",                  stage: "pre_shipment",     status: "approved" },
      { code: "SM",   name: "Sample Memo",                   stage: "pre_shipment",     status: "approved" },
      { code: "DI",   name: "Dispatch Instruction",          stage: "dispatch_packing", status: "approved" },
      { code: "SMRK", name: "Shipping Marks",                stage: "dispatch_packing", status: "approved" },
      { code: "INV",  name: "Invoice",                       stage: "dispatch_packing", status: "approved" },
      { code: "ER",   name: "Examination Report",            stage: "dispatch_packing", status: "approved" },
      { code: "PL",   name: "Packing List",                  stage: "dispatch_packing", status: "approved" },
      { code: "CHA",  name: "Letter to CHA",                 stage: "customs",          status: "approved" },
      { code: "AXA",  name: "Annexure A",                    stage: "customs",          status: "approved" },
      { code: "NHD",  name: "Non-Hazardous Declaration",     stage: "customs",          status: "approved" },
      { code: "SCD",  name: "SCOMET Declaration",            stage: "customs",          status: "approved" },
      { code: "SDET", name: "Shipping Details",              stage: "shipping",         status: "approved" },
      { code: "BLD",  name: "B/L Draft",                     stage: "shipping",         status: "approved" },
      { code: "SLEO", name: "Shipping Bill / LEO",           stage: "shipping",         status: "approved" },
      { code: "BL",   name: "Bill of Lading",                stage: "shipping",         status: "approved" },
      { code: "CINV", name: "Commercial Invoice (Final)",    stage: "final_docs",       status: "approved" },
      { code: "PLF",  name: "Packing List (Final)",          stage: "final_docs",       status: "approved" },
      { code: "COO",  name: "Certificate of Origin",         stage: "final_docs",       status: "approved" },
      { code: "FC",   name: "Fumigation Certificate",        stage: "final_docs",       status: "approved" },
      { code: "IC",   name: "Insurance Certificate",         stage: "final_docs",       status: "approved" },
      { code: "CLB",  name: "Covering Letter (Bank)",        stage: "banking",          status: "sent" },
      { code: "BCL",  name: "Bill Collection Letter",        stage: "banking",          status: "sent" },
      { code: "BOE",  name: "Bill of Exchange",              stage: "banking",          status: "sent" },
      { code: "CCL",  name: "Customer Cover Letter",         stage: "banking",          status: "sent" },
    ],
  },
];

export const MOCK_BATCHES: Batch[] = [
  { id: "b1", batchNumber: "BATCH-PB153-001-26", product: "Pigment Blue 15:3", soRef: "DES/0001/26-27", plannedQtyKg: 5200, actualQtyKg: 5080, yieldPct: 97.7, status: "qc_approved", startDate: "20-Jun-2026", endDate: "24-Jun-2026", qcResult: "pass", coaGenerated: true },
  { id: "b2", batchNumber: "BATCH-PB154-002-26", product: "Pigment Blue 15:4", soRef: "DES/0002/26-27", plannedQtyKg: 2600, actualQtyKg: 2420, yieldPct: 93.1, status: "qc_pending", startDate: "24-Jun-2026", endDate: "27-Jun-2026" },
  { id: "b3", batchNumber: "BATCH-PG7-003-26", product: "Pigment Green 7", plannedQtyKg: 1600, actualQtyKg: 1580, yieldPct: 98.8, status: "in_progress", startDate: "26-Jun-2026" },
  { id: "b4", batchNumber: "BATCH-PB153-004-26", product: "Pigment Blue 15:3", plannedQtyKg: 5000, status: "planned", startDate: "30-Jun-2026" },
  { id: "b5", batchNumber: "BATCH-MAS3033-005-26", product: "MA Spersh 3033", soRef: "DES/9970/25-26", plannedQtyKg: 800, actualQtyKg: 760, yieldPct: 95.0, status: "qc_rejected", startDate: "15-Jun-2026", endDate: "18-Jun-2026", qcResult: "fail" },
];

export const MOCK_STOCK: StockItem[] = [
  { id: "s1", code: "RM-PHTH-001", name: "Phthalocyanine Blue (Crude)", category: "RM", currentStockKg: 8500, reorderLevelKg: 2000, lastMovementDate: "27-Jun-2026", location: "Warehouse A-1", lowStock: false },
  { id: "s2", code: "RM-PHTH-002", name: "Phthalocyanine Green (Crude)", category: "RM", currentStockKg: 320, reorderLevelKg: 500, lastMovementDate: "25-Jun-2026", location: "Warehouse B-3", lowStock: true },
  { id: "s3", code: "FG-PB153-001", name: "Pigment Blue 15:3 (FG)", category: "FG", currentStockKg: 5080, reorderLevelKg: 500, lastMovementDate: "24-Jun-2026", location: "FG Store-1", lowStock: false },
  { id: "s4", code: "FG-PB154-001", name: "Pigment Blue 15:4 (FG)", category: "FG", currentStockKg: 180, reorderLevelKg: 200, lastMovementDate: "18-Jun-2026", location: "FG Store-2", lowStock: true },
  { id: "s5", code: "FG-PG7-001", name: "Pigment Green 7 (FG)", category: "FG", currentStockKg: 1580, reorderLevelKg: 300, lastMovementDate: "27-Jun-2026", location: "FG Store-1", lowStock: false },
  { id: "s6", code: "FG-MAS3033-001", name: "MA Spersh 3033 (FG)", category: "FG", currentStockKg: 760, reorderLevelKg: 200, lastMovementDate: "18-Jun-2026", location: "FG Store-2", lowStock: false },
  { id: "s7", code: "RM-DISPRS-001", name: "Dispersant / Surfactant Base", category: "RM", currentStockKg: 140, reorderLevelKg: 250, lastMovementDate: "22-Jun-2026", location: "Chemical Store", lowStock: true },
];

export const MOCK_PAYMENTS: PaymentRecord[] = [
  { id: "pay1", invoiceNumber: "INV/0001/26-27", customerId: "c1", customerName: "Betek Boya", amountUsd: 37800, dueDate: "15-Jul-2026", daysOverdue: 0, status: "pending", paymentMode: "LC" },
  { id: "pay2", invoiceNumber: "INV/9987/25-26", customerId: "c2", customerName: "Ferro Corporation GmbH", amountUsd: 31000, dueDate: "25-Jun-2026", daysOverdue: 2, status: "pending", paymentMode: "DP" },
  { id: "pay3", invoiceNumber: "INV/9950/25-26", customerId: "c5", customerName: "Sigma Coatings B.V.", amountUsd: 21570, dueDate: "28-Apr-2026", daysOverdue: 60, status: "received", paymentMode: "DP", paidAmountUsd: 21570, paidDate: "28-Apr-2026", bankRef: "REF2026042801" },
  { id: "pay4", invoiceNumber: "INV/9900/25-26", customerId: "c4", customerName: "Sun Chemical Corporation", amountUsd: 24500, dueDate: "01-Apr-2026", daysOverdue: 87, status: "pending", paymentMode: "Advance" },
  { id: "pay5", invoiceNumber: "INV/0002/26-27", customerId: "c3", customerName: "Asian Paints Limited", amountUsd: 32000, dueDate: "20-Jul-2026", daysOverdue: 0, status: "partial", paymentMode: "Open Credit", paidAmountUsd: 15000 },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: "att1",  employeeId: "u8",  employeeName: "Anil Wagh",       department: "Production",           date: "27-Jun-2026", status: "present",  inTime: "08:02", outTime: "17:15", overtimeHours: 0.5 },
  { id: "att2",  employeeId: "u10", employeeName: "Swapnile",         department: "QC",                   date: "27-Jun-2026", status: "present",  inTime: "08:30", outTime: "17:00" },
  { id: "att3",  employeeId: "u9",  employeeName: "Shantha Shetty",   department: "Accounts",             date: "27-Jun-2026", status: "leave" },
  { id: "att4",  employeeId: "u2",  employeeName: "Arunaa",           department: "Export",               date: "27-Jun-2026", status: "present",  inTime: "09:00", outTime: "18:30", overtimeHours: 1.5 },
  { id: "att5",  employeeId: "u3",  employeeName: "Ashmitha",         department: "Marketing",            date: "27-Jun-2026", status: "present",  inTime: "09:00", outTime: "17:00" },
  { id: "att6",  employeeId: "u4",  employeeName: "Mokshika",         department: "Marketing",            date: "27-Jun-2026", status: "present",  inTime: "09:05", outTime: "17:00" },
  { id: "att7",  employeeId: "u5",  employeeName: "Vidi",             department: "Marketing",            date: "27-Jun-2026", status: "half_day", inTime: "09:00", outTime: "13:00" },
  { id: "att8",  employeeId: "u6",  employeeName: "Muthu",            department: "Marketing & Database", date: "27-Jun-2026", status: "present",  inTime: "09:15", outTime: "17:15" },
  { id: "att9",  employeeId: "u7",  employeeName: "Ritish",           department: "Logistics",            date: "27-Jun-2026", status: "present",  inTime: "08:45", outTime: "17:30" },
  { id: "att10", employeeId: "u11", employeeName: "Deepa Iyer",       department: "HR",                   date: "27-Jun-2026", status: "present",  inTime: "09:00", outTime: "17:00" },
];

export const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
  { id: "lr1", employeeId: "u9",  employeeName: "Shantha Shetty", department: "Accounts",  leaveType: "SL", fromDate: "27-Jun-2026", toDate: "27-Jun-2026", days: 1, reason: "Medical appointment",         status: "approved", appliedOn: "26-Jun-2026", approvedBy: "Deepa Iyer" },
  { id: "lr2", employeeId: "u8",  employeeName: "Anil Wagh",      department: "Production", leaveType: "CL", fromDate: "30-Jun-2026", toDate: "01-Jul-2026", days: 2, reason: "Personal work",               status: "pending",  appliedOn: "26-Jun-2026" },
  { id: "lr3", employeeId: "u5",  employeeName: "Vidi",           department: "Marketing",  leaveType: "EL", fromDate: "07-Jul-2026", toDate: "11-Jul-2026", days: 5, reason: "Annual leave – family function", status: "pending",  appliedOn: "20-Jun-2026" },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "approval", title: "PFI Awaiting Approval", message: "MSPL/PFI/002/26-27 from Ferro Corporation needs your approval.", read: false, createdAt: "5m ago" },
  { id: "n2", type: "anomaly", title: "Price Anomaly Detected", message: "A-01: Price mismatch on DES/0002/26-27 — variance USD 1,850", read: false, createdAt: "18m ago" },
  { id: "n3", type: "payment", title: "Payment Overdue", message: "INV/9900/25-26 (Sun Chemical) — 87 days overdue. USD 24,500 outstanding.", read: false, createdAt: "2h ago" },
  { id: "n4", type: "system", title: "Batch QC Complete", message: "BATCH-PB153-001-26 passed QC. COA generated.", read: true, createdAt: "4h ago" },
  { id: "n5", type: "sync", title: "Tally Sync Completed", message: "Last sync at 08:30 — 24 entries pushed successfully.", read: true, createdAt: "6h ago" },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: "a1", timestamp: "27-Jun-2026 10:14:32", user: "Hari Shetty", action: "APPROVE", entityType: "PFI", entityId: "MSPL/PFI/001/26-27", after: { status: "approved" } },
  { id: "a2", timestamp: "27-Jun-2026 09:52:11", user: "Ashmitha", action: "CREATE", entityType: "PFI", entityId: "MSPL/PFI/003/26-27", after: { status: "draft", totalUsd: 14500 } },
  { id: "a3", timestamp: "27-Jun-2026 08:30:05", user: "System", action: "CREATE", entityType: "TallySync", entityId: "SYNC-20260627", after: { entries: 24, status: "success" } },
  { id: "a4", timestamp: "26-Jun-2026 17:31:44", user: "Arunaa", action: "UPDATE", entityType: "Shipment", entityId: "sh1", before: { status: "planned" }, after: { status: "preparing" } },
  { id: "a5", timestamp: "26-Jun-2026 14:20:18", user: "Swapnile", action: "APPROVE", entityType: "Batch", entityId: "BATCH-PB153-001-26", after: { qcResult: "pass", status: "qc_approved" } },
];

// ─── Revenue mock data for dashboard charts ───────────────────────────────────
export const MOCK_REVENUE_DATA = [
  { month: "Apr", revenue: 142000, target: 130000, orders: 8 },
  { month: "May", revenue: 188000, target: 155000, orders: 11 },
  { month: "Jun", revenue: 214500, target: 170000, orders: 14 },
  { month: "Jul", revenue: 0, target: 180000, orders: 0 },
  { month: "Aug", revenue: 0, target: 190000, orders: 0 },
  { month: "Sep", revenue: 0, target: 200000, orders: 0 },
];

export const MOCK_PRODUCT_REVENUE = [
  { name: "PB15:3", value: 49000, color: "#2563EB" },
  { name: "PB15:4", value: 25500, color: "#0891B2" },
  { name: "PG7",    value: 36250, color: "#16A34A" },
  { name: "MAS-3033", value: 32000, color: "#D97706" },
  { name: "Others", value: 18750, color: "#94A3B8" },
];
