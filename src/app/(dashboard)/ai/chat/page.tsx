"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Info } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  sourceNote?: string;
}

const SUGGESTED = [
  "What is the MOSH/MOAH status of Pigment Yellow 83?",
  "Show overdue payments for Betek Boya",
  "What documents are required for Turkey shipments?",
  "What was the yield variance for last 5 batches of PY83?",
  "Which products are missing HSN codes?",
  "What is the current stock of PY83 finished goods?",
];

const MOCK_RESPONSES: Record<string, { content: string; source?: string }> = {
  default: {
    content: "I've analysed the available MSPL data. Based on the current records, I can provide information about your products, customers, shipments, inventory, and financial data. Could you please be more specific about what you need?",
  },
  "mosh": {
    content: "**MOSH/MOAH Status for Pigment Yellow 83 (PY83)**\n\nAccording to the MSPL Product Master:\n- **MOSH Value:** < 4 mg/kg (compliant)\n- **MOAH:** Not detected in last 3 test reports\n- **Test Date:** March 2026\n- **Lab:** INTERTEK Chennai\n- **Certificate:** Available in Document Management\n\nPY83 is fully MOSH/MOAH compliant for food packaging applications.",
    source: "Product Master — PY83, Regulatory Tab",
  },
  "overdue": {
    content: "**Overdue Payments — Betek Boya ve Kimya**\n\nCurrent payment status:\n\n| Invoice | Amount | Due Date | Days Overdue |\n|---------|--------|----------|--------------|\n| INV/0001/26-27 | USD 37,800 | 15-Jul-2026 | Not yet due |\n\n**No overdue payments** for Betek Boya currently. The LC at Sight payment for DES/0001/26-27 is within terms.\n\nNote: Sun Chemical (INV/9900/25-26) has USD 24,500 overdue by 87 days.",
    source: "Accounts Module — Payment Tracker",
  },
  "turkey": {
    content: "**Documents Required for Turkey Shipments (Standard)**\n\n1. Commercial Invoice\n2. Packing List\n3. Bill of Lading\n4. Certificate of Origin (Form A)\n5. Insurance Certificate\n6. Fumigation Certificate\n7. Test Report / COA\n8. REACH Compliance Declaration\n9. Safety Data Sheet (SDS)\n10. SCOMET Clearance Certificate (if applicable)\n\n**Customs specifics for Turkey:**\n- All documents must be in English\n- Commercial Invoice must show HS code + MSPL GSTIN\n- Betek Boya's Turkish customs code: TR-IST-0242\n\nFor LC at Sight shipments, ensure BL is consigned to the issuing bank.",
    source: "Export Procedures Manual + Customer Master (Betek Boya)",
  },
  "hsn": {
    content: "**Products Missing HSN Codes**\n\nFound **1 product** with missing HSN code:\n\n| Code | Product | SCOMET Status |\n|------|---------|---------------|\n| PG36 | Pigment Green 36 | Under Review |\n\n**Action Required:** Update HSN for PG36 before creating any Sales Orders. PG36 is also under SCOMET review — contact Compliance team.\n\nAll other active products (PY83, PR254, PB15:3, PW6, CB-SPEC) have valid HSN codes assigned.",
    source: "Product Master — HSN Validation Check",
  },
  "stock": {
    content: "**Current Stock — Pigment Yellow 83 (FG)**\n\n- **Location:** FG Store-1\n- **Current Stock:** 5,080 kg\n- **Reorder Level:** 500 kg\n- **Status:** In Stock (above reorder)\n- **Last Movement:** 24-Jun-2026 (from BATCH-PY83-001-26)\n\nAllocated to DES/0001/26-27 (Betek Boya): 5,000 kg pending dispatch.\nNet available after allocation: **80 kg**\n\nRecommendation: Start BATCH-PY83-004-26 (planned 30-Jun-2026) to replenish stock.",
    source: "Inventory Module — Stock Register",
  },
};

function getResponse(input: string): { content: string; source?: string } {
  const lower = input.toLowerCase();
  if (lower.includes("mosh") || lower.includes("moah")) return MOCK_RESPONSES["mosh"];
  if (lower.includes("overdue") || lower.includes("payment") || lower.includes("betek")) return MOCK_RESPONSES["overdue"];
  if (lower.includes("turkey") || lower.includes("document")) return MOCK_RESPONSES["turkey"];
  if (lower.includes("hsn")) return MOCK_RESPONSES["hsn"];
  if (lower.includes("stock") || lower.includes("py83") || lower.includes("inventory")) return MOCK_RESPONSES["stock"];
  return MOCK_RESPONSES["default"];
}

function formatMessage(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <p key={i} className="font-bold mt-2 first:mt-0">{line.slice(2, -2)}</p>;
    }
    if (line.startsWith("| ")) {
      return <code key={i} className="block text-xs font-mono bg-black/10 px-1 py-0.5 rounded">{line}</code>;
    }
    if (line.startsWith("- ")) {
      return <li key={i} className="ml-4 list-disc">{line.slice(2)}</li>;
    }
    if (line.startsWith("1.") || line.match(/^\d+\./)) {
      return <li key={i} className="ml-4 list-decimal">{line.slice(line.indexOf(".") + 2)}</li>;
    }
    if (line === "") return <div key={i} className="h-1" />;
    return <p key={i}>{line}</p>;
  });
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm the MSPL AI Assistant. I can help you with product compliance data, shipment status, payment tracking, inventory levels, and more. What would you like to know?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  async function sendMessage(text = input) {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600));
    const resp = getResponse(text);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: resp.content,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      sourceNote: resp.source,
    };
    setTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  }

  return (
    <div className="space-y-0 h-[calc(100vh-13rem)] flex flex-col">
      <PageHeader title="AI Assistant" subtitle="Role-aware ERP intelligence" className="mb-4 flex-shrink-0" />

      <div className="flex-1 flex flex-col bg-white rounded-lg border border-[#E2E8F0] shadow-sm overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={cn("flex gap-3", msg.role === "user" && "flex-row-reverse")}>
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.role === "assistant" ? "bg-[#1B2A4A] text-white" : "bg-[#2563EB] text-white")}>
                {msg.role === "assistant" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={cn("max-w-2xl", msg.role === "user" && "items-end flex flex-col")}>
                <div className={cn("rounded-xl px-4 py-3 text-sm leading-relaxed",
                  msg.role === "assistant"
                    ? "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]"
                    : "bg-[#2563EB] text-white")}>
                  <div className="space-y-1">{formatMessage(msg.content)}</div>
                </div>
                {msg.sourceNote && (
                  <div className="flex items-center gap-1.5 mt-1.5 ml-1">
                    <Info className="w-3 h-3 text-[#94A3B8]" />
                    <span className="text-[10px] text-[#94A3B8]">Source: {msg.sourceNote}</span>
                  </div>
                )}
                <p className="text-[10px] text-[#94A3B8] mt-1 px-1">{msg.timestamp}</p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1B2A4A] flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2 h-2 bg-[#94A3B8] rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested questions */}
        {messages.length <= 1 && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {SUGGESTED.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] rounded-full hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
              >
                <Sparkles className="w-3 h-3" />{q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-4 py-3 border-t border-[#E2E8F0]">
          <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, shipments, payments, compliance…"
              className="flex-1 px-4 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              disabled={typing}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="px-4 py-2.5 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-[#94A3B8] mt-2">AI responses are based on MSPL ERP data. Always verify with source documents.</p>
        </div>
      </div>
    </div>
  );
}
