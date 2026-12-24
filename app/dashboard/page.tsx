"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface SessionUser {
  sub?: string;
  email?: string;
  name?: string;
}

const METRICS = [
  { label: "Monthly Recurring Revenue", value: "$48,920", delta: "+14.2%" },
  { label: "Active Subscriptions", value: "1,284", delta: "+6.8%" },
  { label: "Net Churn Rate", value: "1.1%", delta: "-0.3%" },
];

const EVENTS = [
  { org: "Acme Robotics", event: "Upgraded to Scale Plan", amount: "$499/mo", time: "2 min ago" },
  { org: "Northstar Labs", event: "Invoice #8492 settled", amount: "$1,250", time: "18 min ago" },
  { org: "Kestrel Systems", event: "New workspace provisioned", amount: "$199/mo", time: "41 min ago" },
  { org: "Helios Data", event: "API quota expanded (5M req)", amount: "$890/mo", time: "1 hr ago" },
];

export default function DashboardPage() {
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
        else if (data?.claims) setUser(data.claims);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#E0E0E0]">
      <header className="border-b border-white/10 px-8 h-16 flex items-center justify-between bg-[#0C0C0C]">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-[#E8E8E8] text-[#080808] font-bold flex items-center justify-center text-sm">
              P
            </div>
            <span className="font-semibold text-[15px] text-white">Pulseboard</span>
          </Link>
          <span className="text-white/20">/</span>
          <span className="text-sm text-[#8E8E8E]">Private Dashboard</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-[#34D399]/15 border border-[#34D399]/30 text-[#34D399] text-xs font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
            Verified · Edge JWKS
          </span>
          {user?.email && (
            <span className="text-sm text-[#E0E0E0] font-medium">
              {user.email}
            </span>
          )}
          <a
            href="/api/auth/logout"
            className="px-3.5 py-1.5 rounded-lg bg-[#141414] border border-white/15 text-xs font-medium text-[#E0E0E0] hover:border-white/30 transition"
          >
            Sign out
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-white tracking-tight">
              Billing &amp; Revenue Overview
            </h1>
            <p className="text-sm text-[#8E8E8E] mt-1">
              {user?.email
                ? `Authenticated as ${user.email} via HttpOnly RS256 session cookie.`
                : "Authenticated session verified at the Edge."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-8">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-[#141414] border border-white/10 p-6"
            >
              <div className="text-xs text-[#8E8E8E] mb-2">{m.label}</div>
              <div className="flex items-baseline justify-between">
                <div className="text-3xl font-semibold text-white">{m.value}</div>
                <div className="text-xs font-medium text-[#34D399]">{m.delta}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#141414] border border-white/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent Billing Activity</h2>
            <span className="text-xs text-[#34D399]">Session Protected</span>
          </div>
          <div className="divide-y divide-white/8">
            {EVENTS.map((row) => (
              <div
                key={row.org}
                className="px-6 py-4 flex items-center justify-between text-sm"
              >
                <div>
                  <div className="font-medium text-white">{row.org}</div>
                  <div className="text-xs text-[#8E8E8E]">{row.event}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-[#E0E0E0]">{row.amount}</div>
                  <div className="text-xs text-[#6E6E6E]">{row.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
