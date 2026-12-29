"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { KomirkHero } from "./KomirkHero";
import { CommandHubBento } from "./CommandHubBento";
import { StrategyAndValues } from "./StrategyAndValues";
import { PartnerModal, type InquiryTopic } from "./PartnerModal";

export function KomirkPageClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<InquiryTopic>("Logistics & Freight");

  const handleOpenModal = (topic: InquiryTopic = "Logistics & Freight") => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0B2D4D]">
      <KomirkHero onOpenModal={handleOpenModal} />

      <main>
        <CommandHubBento onOpenModal={handleOpenModal} />
        <StrategyAndValues onOpenModal={handleOpenModal} />

        {/* Berthwise-Style Compact Maritime Closing CTA Banner */}
        <section className="bg-white pb-14 pt-4 sm:pb-16">
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#0B2D4D]/10 px-6 py-10 sm:px-10 sm:py-12">
              <Image
                src="/komirk-hero-ship.jpg"
                alt="Komirk maritime corridor vessel"
                fill
                sizes="(max-width: 1160px) 100vw, 1160px"
                className="object-cover object-[30%_55%] brightness-[0.95] saturate-[1.15]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(7,29,51,0.22) 0%, rgba(7,29,51,0.72) 52%, rgba(7,29,51,0.92) 100%)",
                }}
              />

              <div className="relative z-10 ml-auto max-w-md text-left">
                <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-[30px]">
                  Run tomorrow&apos;s supply chain today.
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                  Partner with Komirk Logistics &amp; Investment Company (KLIC)
                  for reliable cargo movement and disciplined capital growth
                  across Ghana, Africa, and global markets.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenModal("Logistics & Freight")}
                    className="klic-cta-sky inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold text-white"
                  >
                    <span>Partner with us</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenModal("Strategic Investment")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4.5 py-2 text-[12.5px] font-semibold text-white backdrop-blur-md transition hover:bg-white/18"
                  >
                    <span>Investor desk</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Berthwise-Style Multi-Column Footer */}
      <footer className="border-t border-[#0B2D4D]/8 bg-white py-10">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 shrink-0 overflow-hidden">
                  <Image
                    src="/komirk_logo.jpeg"
                    alt="Komirk Logistics & Investment Company"
                    fill
                    sizes="32px"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <span className="text-[15px] font-bold tracking-[-0.02em] text-[#0B2D4D]">
                  KOMIRK
                </span>
              </div>
              <p className="mt-2.5 max-w-xs text-[11.5px] leading-relaxed text-[#647B92]">
                Integrated supply chain solutions and strategic capital
                deployment across Ghana, Africa, and global trade corridors.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 text-[11.5px] lg:col-span-7">
              <div>
                <p className="font-semibold text-[#0B2D4D]">Logistics</p>
                <ul className="mt-2.5 space-y-1.5 text-[#647B92]">
                  <li>
                    <Link href="/#logistics" className="transition hover:text-[#0B2D4D]">
                      Freight &amp; Routing
                    </Link>
                  </li>
                  <li>
                    <Link href="/#logistics" className="transition hover:text-[#0B2D4D]">
                      Warehousing
                    </Link>
                  </li>
                  <li>
                    <Link href="/#logistics" className="transition hover:text-[#0B2D4D]">
                      Customs Clearance
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-[#0B2D4D]">Investments</p>
                <ul className="mt-2.5 space-y-1.5 text-[#647B92]">
                  <li>
                    <Link href="/#investments" className="transition hover:text-[#0B2D4D]">
                      Real Estate
                    </Link>
                  </li>
                  <li>
                    <Link href="/#investments" className="transition hover:text-[#0B2D4D]">
                      Fleet Leasing
                    </Link>
                  </li>
                  <li>
                    <Link href="/#investments" className="transition hover:text-[#0B2D4D]">
                      Agribusiness &amp; Trade
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-[#0B2D4D]">Company</p>
                <ul className="mt-2.5 space-y-1.5 text-[#647B92]">
                  <li>
                    <Link href="/#command-hub" className="transition hover:text-[#0B2D4D]">
                      Operations
                    </Link>
                  </li>
                  <li>
                    <Link href="/#mission" className="transition hover:text-[#0B2D4D]">
                      Mission &amp; Vision
                    </Link>
                  </li>
                  <li>
                    <Link href="/#values" className="transition hover:text-[#0B2D4D]">
                      Core Values
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#0B2D4D]/6 pt-5 text-[11px] text-[#7D90A3]">
            <span>© 2026 Komirk Logistics &amp; Investment Company (KLIC)</span>
            <span>Ghana · Africa · Global</span>
          </div>
        </div>
      </footer>

      {modalOpen && (
        <PartnerModal
          key={modalTopic}
          isOpen={modalOpen}
          defaultTopic={modalTopic}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
