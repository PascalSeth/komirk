"use client";

import { useState } from "react";
import Image from "next/image";
import type { InquiryTopic } from "./PartnerModal";

type HubTab = "operations" | "fleet" | "investments";

interface CommandHubBentoProps {
  onOpenModal: (topic?: InquiryTopic) => void;
}

const TAB_COPY: Record<
  HubTab,
  {
    label: string;
    heading: string;
    body: string;
    cta: string;
    topic: InquiryTopic;
    windowTitle: string;
    highlightValue: string;
    highlightLabel: string;
    highlightDelta: string;
    rows: Array<{
      id: string;
      name: string;
      corridor: string;
      metric: string;
      status: string;
    }>;
    miniStats: Array<{ label: string; value: string }>;
  }
> = {
  operations: {
    label: "Operations",
    heading: "The whole corridor, at a glance.",
    body: "Monitor Tema port clearance, bonded warehousing, and cross-border freight schedules in one calm operational view.",
    cta: "Track live cargo",
    topic: "Logistics & Freight",
    windowTitle: "Tema Hub · Zone A",
    highlightValue: "99.2%",
    highlightLabel: "On-time SLA",
    highlightDelta: "+1.8%",
    rows: [
      {
        id: "SEA-04",
        name: "Tema Port Customs",
        corridor: "Terminal 3 → Hub A",
        metric: "4.2 hrs",
        status: "Cleared",
      },
      {
        id: "TRK-118",
        name: "Accra – Kumasi Freight",
        corridor: "Tema → Ashanti",
        metric: "96% ETA",
        status: "In Transit",
      },
      {
        id: "AIR-409",
        name: "Kotoka Express Cargo",
        corridor: "Accra → Rotterdam",
        metric: "14:45",
        status: "Scheduled",
      },
    ],
    miniStats: [
      { label: "Volume", value: "3,420 TEU" },
      { label: "Warehouse", value: "48.5k sq ft" },
      { label: "Compliance", value: "99.8%" },
    ],
  },
  fleet: {
    label: "Fleet",
    heading: "Every truck, every route, GPS-synced.",
    body: "Optimize fuel efficiency across road, sea, and air lanes with real-time fleet telemetry and cold-chain integrity.",
    cta: "Book fleet capacity",
    topic: "Fleet Leasing",
    windowTitle: "GPS Fleet · Ghana",
    highlightValue: "93.6%",
    highlightLabel: "Fleet utilization",
    highlightDelta: "-16.4% cost",
    rows: [
      {
        id: "TRK-204",
        name: "Heavy Haul Corridor",
        corridor: "Takoradi → Tamale",
        metric: "94% eff.",
        status: "Active",
      },
      {
        id: "CLD-019",
        name: "Agro Cold-Chain",
        corridor: "Kumasi → Tema Port",
        metric: "2.4°C",
        status: "Locked",
      },
      {
        id: "TRK-087",
        name: "ECOWAS Transit",
        corridor: "Aflao → Lomé",
        metric: "GPS Live",
        status: "Cleared",
      },
    ],
    miniStats: [
      { label: "Active Fleet", value: "148 Units" },
      { label: "Cold-Chain", value: "28 Units" },
      { label: "Safe Streak", value: "412 Days" },
    ],
  },
  investments: {
    label: "Investments",
    heading: "Disciplined capital, visible returns.",
    body: "Track reinvested capital across commercial real estate, fleet leasing, agribusiness, and insured trade finance.",
    cta: "Request investor brief",
    topic: "Strategic Investment",
    windowTitle: "KLIC Capital Desk",
    highlightValue: "GH₵42.6M",
    highlightLabel: "Capital deployed",
    highlightDelta: "16.2% yield",
    rows: [
      {
        id: "RE-01",
        name: "Tema Logistics Park",
        corridor: "Commercial Real Estate",
        metric: "34% share",
        status: "18.4% IRR",
      },
      {
        id: "FL-02",
        name: "Fleet Leasing Tranche B",
        corridor: "42 GPS Heavy Trucks",
        metric: "28% share",
        status: "15.2% Yield",
      },
      {
        id: "AG-03",
        name: "Agro & Trade Finance",
        corridor: "Insured Receivables",
        metric: "38% share",
        status: "14.8% Yield",
      },
    ],
    miniStats: [
      { label: "Insured", value: "100%" },
      { label: "Ventures", value: "14 Active" },
      { label: "Liquidity", value: "1.85x" },
    ],
  },
};

export function CommandHubBento({ onOpenModal }: CommandHubBentoProps) {
  const [activeTab, setActiveTab] = useState<HubTab>("operations");
  const current = TAB_COPY[activeTab];

  return (
    <section id="command-hub" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Compact Tabs + Editorial Narrative + CTA (Berthwise Split Concept) */}
          <div className="lg:col-span-5">
            {/* Compact Tab Pills */}
            <div
              role="tablist"
              aria-label="Komirk Hub Views"
              className="inline-flex items-center gap-1 rounded-full bg-[#F3F6F9] p-1"
            >
              {(["operations", "fleet", "investments"] as const).map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition-all duration-150 ${
                      isActive
                        ? "klic-cta-sky text-white"
                        : "text-[#5C7084] hover:text-[#0B2D4D]"
                    }`}
                  >
                    {TAB_COPY[tab].label}
                  </button>
                );
              })}
            </div>

            <h2 className="mt-5 max-w-sm text-[26px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0E1E2E] sm:text-[32px]">
              {current.heading}
            </h2>

            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#5C6E80] sm:text-[13.5px]">
              {current.body}
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => onOpenModal(current.topic)}
                className="klic-cta-sky inline-flex items-center gap-1.5 rounded-full px-4.5 py-2 text-[12px] font-semibold text-white"
              >
                <span>{current.cta}</span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8.5L8.5 3.5M8.5 3.5H4.25M8.5 3.5V7.75"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Compact 3-Stat Footnote Row */}
            <div className="mt-7 grid max-w-sm grid-cols-3 gap-3 border-t border-[#0B2D4D]/8 pt-4">
              {current.miniStats.map((stat) => (
                <div key={stat.label}>
                  <p className="tabular-nums text-[14px] font-semibold tracking-tight text-[#0B2D4D]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[#6E8296]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Floating White Dashboard Window Framed Over Logistics Photography */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#0B2D4D]/10 p-2.5 shadow-[0_20px_50px_-22px_rgba(11,45,77,0.3)] sm:p-5">
              {/* Atmospheric Logistics Hub Backdrop */}
              <Image
                src="/komirk-hub-banner.jpg"
                alt="Komirk Tema Intermodal Hub backdrop"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover object-center brightness-[0.95] contrast-[1.06]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(11,45,77,0.52) 0%, rgba(16,115,186,0.28) 55%, rgba(7,29,51,0.58) 100%)",
                }}
              />

              {/* Compact Floating White SaaS Product Window (Berthwise signature frame) */}
              <div className="relative z-10 overflow-hidden rounded-xl border border-white/90 bg-white/96 shadow-[0_18px_40px_-14px_rgba(7,29,51,0.45)] backdrop-blur-md">
                {/* Miniature Window Top Bar */}
                <div className="flex items-center justify-between border-b border-[#0B2D4D]/8 px-3 py-1.5 sm:px-3.5 sm:py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-semibold text-[#0B2D4D]">
                      {current.windowTitle}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#EEF5FC] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#118CE0]">
                    LIVE · GHANA
                  </span>
                </div>

                {/* Inner Compact Grid */}
                <div className="grid gap-2 p-2.5 sm:grid-cols-12 sm:gap-3 sm:p-3.5">
                  {/* Mini Metric + Sparkline Card (Inline compact row on mobile, full card on sm+) */}
                  <div className="flex items-center justify-between rounded-lg border border-[#0B2D4D]/7 bg-[#F8FAFC] px-3 py-2 sm:col-span-5 sm:block sm:p-3">
                    <p className="text-[10px] font-medium text-[#647B92]">
                      {current.highlightLabel}
                    </p>
                    <div className="flex items-baseline gap-1.5 sm:mt-1">
                      <span className="tabular-nums text-[17px] font-semibold tracking-tight text-[#0B2D4D] sm:text-[20px]">
                        {current.highlightValue}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-600">
                        {current.highlightDelta}
                      </span>
                    </div>

                    {/* Compact Mini Hatched Trend Sparkline (sm+ only to keep mobile height tight) */}
                    <svg
                      viewBox="0 0 160 54"
                      className="mt-2.5 hidden h-12 w-full overflow-visible sm:block"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="miniTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1CA3F6" stopOpacity="0.26" />
                          <stop offset="100%" stopColor="#1CA3F6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 38 L28 32 L56 35 L84 18 L112 22 L140 12 L160 15 L160 54 L0 54 Z"
                        fill="url(#miniTrendGrad)"
                      />
                      <polyline
                        fill="none"
                        stroke="#0B2D4D"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points="0,38 28,32 56,35 84,18 112,22 140,12 160,15"
                      />
                      <circle cx="140" cy="12" r="3" fill="#C9A23F" stroke="#FFFFFF" strokeWidth="1.5" />
                    </svg>
                  </div>

                  {/* Mini Corridor / Portfolio Table */}
                  <div className="flex flex-col justify-between rounded-lg border border-[#0B2D4D]/7 bg-white p-2.5 sm:col-span-7 sm:p-3">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[#647B92]">
                      <span>Active Feed</span>
                      <span>Status</span>
                    </div>

                    <div className="mt-2 divide-y divide-[#0B2D4D]/6">
                      {current.rows.map((row) => (
                        <div
                          key={row.id}
                          className="flex items-center justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[11px] font-semibold text-[#0B2D4D]">
                              {row.name}
                            </p>
                            <p className="truncate text-[9.5px] text-[#72869A]">
                              {row.corridor} · {row.metric}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#F1F6FA] px-2 py-0.5 text-[9.5px] font-semibold text-[#0B2D4D]">
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Compact Bottom Governance Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B2D4D]/7 bg-[#F8FAFC] px-3.5 py-2 text-[10px] text-[#5C7084]">
                  <span>100% Insured Cargo &amp; Assets</span>
                  <span className="font-semibold text-[#9A7820]">
                    Road · Sea · Air · Capital
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
