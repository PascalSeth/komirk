"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export type InquiryTopic =
  | "Logistics & Freight"
  | "Warehousing & Customs"
  | "Strategic Investment"
  | "Fleet Leasing";

interface PartnerModalProps {
  isOpen: boolean;
  defaultTopic?: InquiryTopic;
  onClose: () => void;
}

const TOPICS: InquiryTopic[] = [
  "Logistics & Freight",
  "Warehousing & Customs",
  "Strategic Investment",
  "Fleet Leasing",
];

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PartnerModal({
  isOpen,
  defaultTopic = "Logistics & Freight",
  onClose,
}: PartnerModalProps) {
  const [topic, setTopic] = useState<InquiryTopic>(defaultTopic);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D33]/45 p-3.5 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="klic-modal-title"
      onClick={handleResetAndClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="relative grid w-full max-w-[760px] overflow-hidden rounded-3xl border border-white/60 bg-white shadow-[0_28px_70px_-18px_rgba(7,29,51,0.42)] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Atmospheric Maritime Panel (Matches Hero & Closing Banner Concept) */}
        <div className="relative hidden flex-col justify-between overflow-hidden p-6 text-white md:col-span-5 md:flex">
          <Image
            src="/komirk-hero-ship.jpg"
            alt="Komirk maritime corridor"
            fill
            sizes="320px"
            className="object-cover object-[50%_60%] brightness-[0.9] saturate-[1.15]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,29,51,0.84) 0%, rgba(11,45,77,0.62) 50%, rgba(7,29,51,0.92) 100%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center gap-2">
              <div className="relative h-7 w-7 overflow-hidden rounded-lg bg-white p-0.5">
                <Image
                  src="/komirk_logo.jpeg"
                  alt="Komirk"
                  fill
                  sizes="28px"
                  className="object-contain"
                />
              </div>
              <span className="text-[13.5px] font-bold tracking-tight text-white">
                KOMIRK
              </span>
            </div>

            <h3 className="mt-6 text-[22px] font-semibold leading-[1.16] tracking-[-0.025em] text-white">
              One desk for cargo &amp; capital.
            </h3>
            <p className="mt-2 text-[12px] leading-relaxed text-white/75">
              Connect directly with our Tema operations and investment advisory
              team for tailored routing or capital mandates.
            </p>
          </div>

          {/* Transparent Frosted-Glass Trust Cards (Matches Hero Glass Language) */}
          <div className="relative z-10 space-y-2">
            <div className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
              <p className="text-[10px] font-medium text-white/70">
                Active Gateway
              </p>
              <div className="mt-0.5 flex items-baseline justify-between">
                <span className="text-[12.5px] font-semibold text-white">
                  Tema · Accra · Global
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#F2D98B]">
                  &lt; 24h
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
              <p className="text-[10px] font-medium text-white/70">
                Performance Standard
              </p>
              <div className="mt-0.5 flex items-baseline justify-between">
                <span className="text-[12.5px] font-semibold text-white">
                  100% Insured Cargo
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-300">
                  99.2% SLA
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Clean White Form Panel */}
        <div className="relative p-5 sm:p-6 md:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3
                id="klic-modal-title"
                className="text-[19px] font-semibold tracking-[-0.025em] text-[#0E1E2E] sm:text-[21px]"
              >
                {submitted ? "Inquiry received" : "Partner with us"}
              </h3>
              <p className="mt-0.5 text-[12px] text-[#5C6E80]">
                {submitted
                  ? "Our Ghana & global desk will reply within one business day."
                  : "Share your freight route, warehousing need, or investment mandate."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close modal"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F6F9] text-[#52657A] transition hover:bg-[#E6EEF5] hover:text-[#0B2D4D]"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {submitted ? (
            <div className="mt-5 rounded-2xl border border-[#0B2D4D]/8 bg-[#F7FAFC] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5FE] text-[#118CE0]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0E1E2E]">
                    Reference #KLIC-{Math.floor(1000 + (name.length * 73) % 8999)}
                  </p>
                  <p className="text-[11.5px] text-[#5C6E80]">
                    {topic} · {company || "Direct Partner"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="klic-cta-sky mt-5 w-full rounded-full py-2.5 text-[12.5px] font-semibold text-white"
              >
                Back to Komirk
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {/* Compact Division Selector Pills */}
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#52657A]">
                  Select division
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-xl border px-3 py-2 text-left text-[11.5px] font-medium transition-all ${
                          active
                            ? "border-[#1CA3F6]/50 bg-[#EAF5FE] font-semibold text-[#0F76C2]"
                            : "border-[#0B2D4D]/10 bg-[#F8FAFC] text-[#4D6277] hover:border-[#0B2D4D]/22 hover:bg-white"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#52657A]">
                    Full name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kwame Mensah"
                    className="w-full rounded-xl border border-[#0B2D4D]/12 bg-[#F8FAFC] px-3 py-2 text-[12.5px] text-[#0E1E2E] outline-none transition placeholder:text-[#96A7B8] focus:border-[#1CA3F6] focus:bg-white focus:ring-2 focus:ring-[#1CA3F6]/15"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#52657A]">
                    Company
                  </label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Accra Trade Partners"
                    className="w-full rounded-xl border border-[#0B2D4D]/12 bg-[#F8FAFC] px-3 py-2 text-[12.5px] text-[#0E1E2E] outline-none transition placeholder:text-[#96A7B8] focus:border-[#1CA3F6] focus:bg-white focus:ring-2 focus:ring-[#1CA3F6]/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#52657A]">
                  Work email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kwame@company.com"
                  className="w-full rounded-xl border border-[#0B2D4D]/12 bg-[#F8FAFC] px-3 py-2 text-[12.5px] text-[#0E1E2E] outline-none transition placeholder:text-[#96A7B8] focus:border-[#1CA3F6] focus:bg-white focus:ring-2 focus:ring-[#1CA3F6]/15"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#52657A]">
                  Route, cargo, or investment details
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Origin, destination, volume, or investment scope..."
                  className="w-full resize-none rounded-xl border border-[#0B2D4D]/12 bg-[#F8FAFC] px-3 py-2 text-[12.5px] text-[#0E1E2E] outline-none transition placeholder:text-[#96A7B8] focus:border-[#1CA3F6] focus:bg-white focus:ring-2 focus:ring-[#1CA3F6]/15"
                />
              </div>

              <button
                type="submit"
                className="klic-cta-sky flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[12.5px] font-semibold text-white"
              >
                <span>Send inquiry</span>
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
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
