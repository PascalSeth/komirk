"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PartnerModal } from "./PartnerModal";

const NAV_ITEMS = [
  { id: "command-hub", label: "Operations", href: "/#command-hub", hint: "Live Hub" },
  { id: "logistics", label: "Logistics", href: "/#logistics", hint: "Road · Sea · Air" },
  { id: "investments", label: "Investments", href: "/#investments", hint: "Capital" },
  { id: "mission", label: "About Us", href: "/#mission", hint: "KLIC" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Live Scroll-Spy for Active Section Pill
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled || mobileOpen ? "px-3 pt-2.5 sm:px-6 sm:pt-3" : "px-0 pt-0"
        }`}
      >
        {/* Main Shell — Seamless at top-0, Floating Command Dock on scroll */}
        <div
          className={`relative mx-auto flex items-center justify-between overflow-hidden transition-all duration-300 ${
            scrolled || mobileOpen
              ? "h-14 max-w-[1160px] rounded-full border border-[#0B2D4D]/12 bg-white/86 px-3.5 shadow-[0_14px_40px_-14px_rgba(7,29,51,0.22)] backdrop-blur-2xl sm:h-[58px] sm:px-4.5"
              : "h-16 max-w-[1240px] rounded-none border border-transparent bg-transparent px-5 shadow-none sm:px-8"
          }`}
        >
          {/* Left: Clean Brand Lockup (No Badge) */}
          <Link
            href="/"
            onClick={() => {
              setActiveId("");
              setMobileOpen(false);
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="relative h-8 w-8 shrink-0 overflow-hidden sm:h-9 sm:w-9">
              <Image
                src="/komirk_logo.jpeg"
                alt="Komirk Logistics & Investment Company"
                fill
                sizes="36px"
                className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <span className="text-[15.5px] font-bold tracking-[-0.025em] text-[#0B2D4D]">
              KOMIRK
            </span>
          </Link>

          {/* Center: Clean Open Nav Links — Active State Uses Text Color Only */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`py-1 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[#118CE0]"
                      : "font-medium text-[#5A6E82] hover:text-[#0B2D4D]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Sleek Action Pair + Animated 2-Line Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="/#command-hub"
              onClick={() => setActiveId("command-hub")}
              className="hidden rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-[#0B2D4D]/80 transition hover:bg-[#0B2D4D]/5 hover:text-[#0B2D4D] sm:inline-flex"
            >
              Track
            </Link>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="klic-cta-sky group hidden items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white sm:inline-flex"
            >
              <span>Partner with us</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

            {/* Animated 2-Line Minimalist Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 lg:hidden ${
                mobileOpen
                  ? "border-[#0B2D4D] bg-[#0B2D4D] text-white"
                  : "border-[#0B2D4D]/12 bg-white/90 text-[#0B2D4D] hover:bg-[#F3F6F9]"
              }`}
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-4 flex-col items-end gap-[4.5px]">
                <span
                  className={`h-[1.6px] rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? "w-4 translate-y-[3px] rotate-45" : "w-4"
                  }`}
                />
                <span
                  className={`h-[1.6px] rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? "w-4 -translate-y-[3px] -rotate-45" : "w-2.5"
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Razor-Thin Maritime Scroll Progress Hairline (Visible on Scroll) */}
          {scrolled && (
            <div
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-[#0B2D4D]/6"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1CA3F6] via-[#0B2D4D] to-[#C9A23F] transition-[width] duration-150"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          )}
        </div>

        {/* Creative Bento Command Sheet for Mobile */}
        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-[#071D33]/30 backdrop-blur-[3px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            <div className="relative z-50 mx-auto mt-2.5 max-w-[1160px] overflow-hidden rounded-3xl border border-[#0B2D4D]/12 bg-white/96 p-3.5 shadow-[0_24px_56px_-16px_rgba(7,29,51,0.34)] backdrop-blur-2xl lg:hidden">
              {/* Mini Live Corridor Status Strip */}
              <div className="mb-3 flex items-center justify-between rounded-2xl bg-[#0B2D4D] px-3.5 py-2.5 text-white">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  <span className="text-[11.5px] font-semibold">
                    Tema Port · Ghana Hub
                  </span>
                </div>
                <span className="font-mono text-[10.5px] font-semibold text-[#F2D98B]">
                  99.2% SLA
                </span>
              </div>

              {/* 2-Column Bento Quick-Jump Tiles (4 Balanced Items, Text-Color Active State) */}
              <nav aria-label="Mobile Primary" className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      className="group flex items-center justify-between rounded-2xl border border-[#0B2D4D]/8 bg-[#F8FAFC] p-3 transition-colors hover:border-[#0B2D4D]/20"
                    >
                      <div>
                        <p
                          className={`text-[13px] font-semibold transition-colors ${
                            isActive ? "text-[#118CE0]" : "text-[#0B2D4D]"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-[#647B92]">
                          {item.hint}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-semibold transition-colors ${
                          isActive ? "text-[#118CE0]" : "text-[#8CA0B3]"
                        }`}
                      >
                        ↗
                      </span>
                    </Link>
                  );
                })}
              </nav>

              {/* Dual Action Footer */}
              <div className="mt-3 grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/#command-hub"
                  onClick={() => {
                    setActiveId("command-hub");
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-center rounded-full border border-[#0B2D4D]/14 bg-white py-2.5 text-[12.5px] font-semibold text-[#0B2D4D] transition hover:bg-[#F3F6F9]"
                >
                  Track Cargo
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setModalOpen(true);
                  }}
                  className="klic-cta-sky flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[12.5px] font-semibold text-white"
                >
                  <span>Partner with us</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </>
        )}
      </header>

      {modalOpen && (
        <PartnerModal
          isOpen={modalOpen}
          defaultTopic="Logistics & Freight"
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
