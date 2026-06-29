"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { MOCK_USERS } from "@/lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (attempts >= 5) return;
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 800));
    const user = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user && password.length >= 4) {
      login(user);
      router.push("/dashboard");
    } else {
      const n = attempts + 1;
      setAttempts(n);
      if (n >= 5) {
        setError("Account locked for 15 minutes after 5 failed attempts.");
      } else {
        setError(`Invalid email or password. ${5 - n} attempt${5 - n === 1 ? "" : "s"} remaining.`);
      }
      setLoading(false);
    }
  }

  const locked = attempts >= 5;

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#1B2A4A] text-white text-2xl font-bold mb-4 shadow-md">
            M
          </div>
          <h1 className="text-xl font-bold text-[#0F172A]">Mallak Specialties</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Enterprise Resource Planning · FY 26-27</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Email Address <span className="text-[#DC2626]">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@mspl.in" required disabled={locked}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent disabled:bg-[#F8FAFC] disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
              Password <span className="text-[#DC2626]">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password" required disabled={locked}
                className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent disabled:bg-[#F8FAFC] disabled:cursor-not-allowed"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569]">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg">
              <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <p className="text-xs text-[#DC2626]">{error}</p>
            </div>
          )}

          <div className="text-right">
            <button type="button" className="text-sm text-[#2563EB] hover:underline">Forgot Password?</button>
          </div>

          <button type="submit" disabled={loading || locked}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
            {loading && (
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            )}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="mt-5 p-3 bg-[#EFF6FF] rounded-lg">
          <p className="text-xs text-[#2563EB] font-semibold">Demo Credentials</p>
          <p className="text-xs text-[#475569] mt-0.5">Email: <strong>hari@mspl.in</strong> · Password: any 4+ chars</p>
          <p className="text-[10px] text-[#94A3B8] mt-1">Also try: priya@mspl.in (Mktg), arjun@mspl.in (Export)</p>
        </div>
      </div>

      <p className="text-center text-xs text-[#94A3B8] mt-6">
        Mallak Specialties Pvt. Ltd. © 2026 · GSTIN: 27AAECM096501ZM
      </p>
    </div>
  );
}
