"use client";

import Image from "next/image";
import type { InquiryTopic } from "./PartnerModal";

interface StrategyAndValuesProps {
  onOpenModal: (topic?: InquiryTopic) => void;
}

const LOGISTICS_OBJECTIVES = [
  {
    title: "Transportation & Routing",
    desc: "Fastest, most fuel-efficient road, sea, and air routes to cut transit times and lower freight costs.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.5 11.5L6 4.5L9.5 11.5L13.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Warehousing & Inventory",
    desc: "Accurate real-time stock control to prevent delays, reduce waste, and keep cargo dispatch-ready.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.5 6.5L8 3L13.5 6.5V13H2.5V6.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M6 13V9H10V13" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Customs & Compliance",
    desc: "Accurate import, export, and port clearance documentation to eliminate costly delays and penalties.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2L13 4.2V7.8C13 10.9 10.9 13.5 8 14.3C5.1 13.5 3 10.9 3 7.8V4.2L8 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M5.8 8.1L7.3 9.6L10.3 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Real-Time Visibility",
    desc: "Live shipment tracking and responsive communication from origin pickup through final handover.",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="8" r="2" fill="currentColor" />
      </svg>
    ),
  },
];

const INVESTMENT_OBJECTIVES = [
  {
    tag: "Growth",
    title: "Diversify Revenue Streams",
    desc: "Reinvest freight profits into commercial real estate, fleet leasing, agribusiness, and trade financing.",
  },
  {
    tag: "Protection",
    title: "Manage Operational & Financial Risk",
    desc: "Maintain healthy cash flow, insure high-value cargo and assets, and rigorously vet every partner.",
  },
  {
    tag: "Scale",
    title: "Adopt Modern Technology",
    desc: "Deploy GPS fleet tracking, warehouse management software, and digital payment rails to scale leanly.",
  },
];

const CORE_VALUES = [
  {
    num: "01",
    title: "Reliability & Precision",
    desc: "Every shipment and capital mandate meets its deadline with strict accuracy and zero surprises.",
    featured: false,
  },
  {
    num: "02",
    title: "Integrity & Transparency",
    desc: "Complete honesty giving clients and investors clear visibility into cargo, costs, and returns.",
    featured: true,
  },
  {
    num: "03",
    title: "Strategic Growth",
    desc: "Building resilient infrastructure and long-term value beyond short-term transactions.",
    featured: false,
  },
  {
    num: "04",
    title: "Agility & Innovation",
    desc: "Adapting quickly to shifting markets and disruptions with smart operational solutions.",
    featured: false,
  },
  {
    num: "05",
    title: "Partner Commitment",
    desc: "Treating every client's cargo and capital as our own through responsive, hands-on service.",
    featured: false,
  },
];

export function StrategyAndValues({ onOpenModal }: StrategyAndValuesProps) {
  return (
    <>
      {/* Section 1: Berthwise Split Editorial Value Proposition + Mini Floating Telemetry */}
      <section className="border-t border-[#0B2D4D]/6 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Framed Photo with Compact Floating Clearance Metric Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#0B2D4D]/10 p-4 shadow-[0_18px_42px_-20px_rgba(11,45,77,0.28)] sm:p-5">
                <Image
                  src="/komirk-hub-banner.jpg"
                  alt="Komirk Ghana port and corridor operations"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-left brightness-[0.95] contrast-[1.05]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,45,77,0.25) 0%, rgba(7,29,51,0.55) 100%)",
                  }}
                />

                {/* Compact Floating White Card */}
                <div className="relative z-10 rounded-xl border border-white/90 bg-white/96 p-3.5 shadow-xl backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold text-[#5C7084]">
                      Avg Port Clearance
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-700">
                      -38% delay
                    </span>
                  </div>
                  <p className="mt-1 tabular-nums text-[22px] font-semibold tracking-tight text-[#0B2D4D]">
                    4.2 hrs
                  </p>

                  {/* Minimal Compact Bar Sparkline */}
                  <div className="mt-3 flex h-12 items-end gap-1.5">
                    {[38, 52, 44, 65, 58, 80, 72, 92, 86, 96].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-sm ${
                          i >= 7 ? "bg-[#1CA3F6]" : "bg-[#D9E6F2]"
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-[#6E8296]">
                Primary Goals: Reliable, cost-effective cargo delivery, sustainable capital growth, and trusted compliance.
              </p>
            </div>

            {/* Right: Crisp Editorial Headline + Miniature Split Widget */}
            <div className="lg:col-span-7">
              <h2 className="text-[22px] font-semibold leading-[1.22] tracking-[-0.025em] text-[#7D90A3] sm:text-[28px]">
                <span className="text-[#0E1E2E]">Trade teams lose time</span>{" "}
                juggling brokers, fragmented fleets, and opaque fees.{" "}
                <span className="text-[#0E1E2E]">
                  Komirk puts precision and returns first.
                </span>
              </h2>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-12">
                {/* Compact Donut / Yield Card */}
                <div className="flex items-center gap-4 rounded-xl border border-[#0B2D4D]/8 bg-[#F7FAFC] p-4 sm:col-span-7">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 48 48" className="h-14 w-14 -rotate-90" aria-hidden="true">
                      <circle cx="24" cy="24" r="19" fill="none" stroke="#E2EBF3" strokeWidth="4.5" />
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="#1CA3F6"
                        strokeWidth="4.5"
                        strokeDasharray="119.4"
                        strokeDashoffset="14"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute tabular-nums text-[11px] font-bold text-[#0B2D4D]">
                      99%
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#5C7084]">On-time SLA</span>
                      <span className="tabular-nums font-semibold text-[#0B2D4D]">99.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#5C7084]">Insured Cargo</span>
                      <span className="tabular-nums font-semibold text-[#0B2D4D]">100%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#5C7084]">Capital Yield</span>
                      <span className="tabular-nums font-semibold text-[#9A7820]">16.2%</span>
                    </div>
                  </div>
                </div>

                {/* Compact Companion Callout */}
                <div className="flex flex-col justify-between rounded-xl border border-[#0B2D4D]/8 bg-white p-4 sm:col-span-5">
                  <p className="text-[11.5px] leading-relaxed text-[#5C7084]">
                    Built for African &amp; international trade partners seeking
                    transparent supply chains and resilient asset returns.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal("Logistics & Freight")}
                    className="klic-cta-sky mt-3 inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-white"
                  >
                    <span>Explore KLIC</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Berthwise "One source of truth" Pattern — Logistics + Investment Objectives */}
      <section id="logistics" className="border-t border-[#0B2D4D]/6 bg-[#FAFCFE] py-14 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          {/* Top Split Header + Photo Strip */}
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[26px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0E1E2E] sm:text-[32px]">
                One source of truth from port to portfolio.
              </h2>
              <p className="mt-2.5 max-w-sm text-[13px] leading-relaxed text-[#5C6E80]">
                Core logistics execution paired with disciplined investment
                reinvestment—engineered to keep costs lean and capital protected.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-40 overflow-hidden rounded-2xl border border-[#0B2D4D]/10 sm:h-44">
                <Image
                  src="/komirk-hero-ship.jpg"
                  alt="Container vessel crossing maritime trade corridor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover object-[50%_58%] brightness-[1.02] saturate-[1.15]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071D33]/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-semibold text-[#0B2D4D] shadow-sm backdrop-blur-md">
                  Tema · Accra · Global Corridors
                </div>
              </div>
            </div>
          </div>

          {/* 4 Compact Logistics Objective Cards */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LOGISTICS_OBJECTIVES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#0B2D4D]/7 bg-white p-4 transition hover:border-[#1CA3F6]/40 hover:shadow-xs"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF5FE] text-[#118CE0]">
                  {item.icon}
                </span>
                <h3 className="mt-3 text-[13px] font-semibold text-[#0E1E2E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5C6E80]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Investment Objectives Row (Compact 3-Column Strip) */}
          <div id="investments" className="mt-10 border-t border-[#0B2D4D]/8 pt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7820]">
                  Core Financial Objectives
                </p>
                <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.025em] text-[#0E1E2E] sm:text-[22px]">
                  Smart capital deployment across resilient real assets.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal("Strategic Investment")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2D4D]/14 bg-white px-3.5 py-1.5 text-[11.5px] font-semibold text-[#0B2D4D] transition hover:border-[#C9A23F] hover:text-[#9A7820]"
              >
                <span>Investor Desk</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {INVESTMENT_OBJECTIVES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#0B2D4D]/7 bg-white p-4 transition hover:border-[#C9A23F]/45"
                >
                  <span className="inline-block rounded-full bg-[#FBF6E8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A7820]">
                    {item.tag}
                  </span>
                  <h4 className="mt-2.5 text-[13px] font-semibold text-[#0E1E2E]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5C6E80]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Mission, Vision & 5 Core Values (Berthwise Compact Highlighted Grid) */}
      <section id="mission" className="border-t border-[#0B2D4D]/6 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#118CE0]">
                Mission &amp; Vision
              </p>
              <h2 className="mt-1.5 text-[24px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0E1E2E] sm:text-[28px]">
                Measured on real corridors, not slides.
              </h2>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
              <div className="rounded-xl border border-[#0B2D4D]/8 bg-[#F8FAFC] p-4.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9A7820]">
                  Our Mission
                </span>
                <p className="mt-2 text-[13px] leading-relaxed text-[#2C4257]">
                  To provide seamless, reliable, and cost-effective supply chain
                  solutions while deploying strategic capital that drives
                  sustainable economic growth for our clients and partners.
                </p>
              </div>
              <div className="rounded-xl border border-[#0B2D4D]/8 bg-[#F8FAFC] p-4.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#118CE0]">
                  Our Vision
                </span>
                <p className="mt-2 text-[13px] leading-relaxed text-[#2C4257]">
                  To become a premier, trusted leader in integrated logistics
                  and smart investment across Africa and global markets,
                  recognized for operational excellence, integrity, and innovation.
                </p>
              </div>
            </div>
          </div>

          {/* 5 Core Values — Compact Row with Berthwise Highlighted Card Accent */}
          <div id="values" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className={`rounded-xl p-4 transition ${
                  val.featured
                    ? "klic-cta-sky text-white"
                    : "border border-[#0B2D4D]/8 bg-white text-[#0E1E2E] hover:border-[#0B2D4D]/20"
                }`}
              >
                <span
                  className={`font-mono text-[10.5px] font-bold ${
                    val.featured ? "text-white/85" : "text-[#9A7820]"
                  }`}
                >
                  {val.num}
                </span>
                <h3
                  className={`mt-2 text-[13px] font-semibold leading-snug ${
                    val.featured ? "text-white" : "text-[#0E1E2E]"
                  }`}
                >
                  {val.title}
                </h3>
                <p
                  className={`mt-1.5 text-[11px] leading-relaxed ${
                    val.featured ? "text-white/90" : "text-[#5C6E80]"
                  }`}
                >
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
