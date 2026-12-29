"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { InquiryTopic } from "./PartnerModal";

interface KomirkHeroProps {
  onOpenModal: (topic?: InquiryTopic) => void;
}

type HeroStage = "ship-still" | "ship-gif" | "truck-still" | "truck-gif";

const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CORRIDOR_INFO = {
  sea: {
    eyebrow: "Ghana Sea Corridor",
    eta: "ETD 18:40",
    origin: "Tema, Ghana",
    destination: "Rotterdam",
    vessel: "MV Komirk Horizon · Insured Manifest",
    progress: "88%",
    beaconLeft: "72%",
    stats: [
      { label: "Customs", value: "96%" },
      { label: "Transit", value: "82%" },
      { label: "Hub Ready", value: "91%" },
    ],
  },
  road: {
    eyebrow: "Ghana Road Corridor",
    eta: "ETA 14:20",
    origin: "Tema Port",
    destination: "Kumasi Hub",
    vessel: "KLIC-TRK-118 · GPS Heavy Freight",
    progress: "84%",
    beaconLeft: "68%",
    stats: [
      { label: "Customs", value: "100%" },
      { label: "Fuel Eff.", value: "94%" },
      { label: "Dispatch", value: "98%" },
    ],
  },
} as const;

export function KomirkHero({ onOpenModal }: KomirkHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [stage, setStage] = useState<HeroStage>("ship-still");

  const isTruckMode = stage === "truck-still" || stage === "truck-gif";
  const corridor = isTruckMode ? CORRIDOR_INFO.road : CORRIDOR_INFO.sea;

  // Spring-smoothed scroll-linked depth parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const backdropY = useTransform(smoothProgress, [0, 1], [0, 48]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, -20]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.8], [1, 0.3]);

  // Smooth 4-stage multimodal cycle: Ship Still -> Ship GIF -> Truck GIF -> Truck Still
  // Static images stay on screen much longer than the brief animated GIF moments
  useEffect(() => {
    if (prefersReducedMotion) return;

    const durations: Record<HeroStage, number> = {
      "ship-still": 9500,
      "ship-gif": 2800,
      "truck-gif": 2800,
      "truck-still": 9500,
    };

    const nextStage: Record<HeroStage, HeroStage> = {
      "ship-still": "ship-gif",
      "ship-gif": "truck-gif",
      "truck-gif": "truck-still",
      "truck-still": "ship-still",
    };

    const timer = setTimeout(() => {
      setStage((prev) => nextStage[prev]);
    }, durations[stage]);

    return () => clearTimeout(timer);
  }, [stage, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative flex min-h-[470px] flex-col overflow-hidden bg-white lg:h-[520px]"
    >
      {/* Full-Bleed Multimodal Backdrop — All Layers Permanently Mounted for Zero-Break GPU Dissolves */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: backdropY }}
        className="pointer-events-none absolute inset-x-0 -bottom-12 top-[20%] overflow-hidden will-change-transform"
      >
        {/* Layer 1: Calm Aerial Container Ship Still */}
        <motion.div
          initial={false}
          animate={{ opacity: isTruckMode ? 0 : 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          className="absolute inset-0 will-change-[opacity]"
        >
          <Image
            src="/komirk-hero-ship.jpg"
            alt="Aerial view of a container cargo ship navigating open ocean waters"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_52%] brightness-[1.06] contrast-[1.05] saturate-[1.22]"
          />
        </motion.div>

        {/* Layer 2: Occasional Ship Motion GIF (Trimmed seamless loop) */}
        {!prefersReducedMotion && (
          <motion.div
            initial={false}
            animate={{ opacity: stage === "ship-gif" ? 0.94 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 will-change-[opacity]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Boat_moving_smooth.gif"
              alt=""
              aria-hidden="true"
              decoding="async"
              className="h-full w-full object-cover object-center brightness-[1.04] contrast-[1.04] saturate-[1.15]"
            />
          </motion.div>
        )}

        {/* Layer 3: Calm Aerial Freight Truck Still */}
        <motion.div
          initial={false}
          animate={{ opacity: isTruckMode ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0 will-change-[opacity]"
        >
          <Image
            src="/komirk-hero-truck.jpg"
            alt="Aerial view of a Komirk freight semi-truck on a coastal expressway"
            fill
            sizes="100vw"
            className="object-cover object-[50%_58%] brightness-[1.03] contrast-[1.04] saturate-[1.08]"
          />
        </motion.div>

        {/* Layer 4: Occasional Truck Motion GIF (Trimmed forward-driving seamless loop) */}
        {!prefersReducedMotion && (
          <motion.div
            initial={false}
            animate={{ opacity: stage === "truck-gif" ? 0.96 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 will-change-[opacity]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Truck_moving_smooth.gif"
              alt=""
              aria-hidden="true"
              decoding="async"
              className="h-full w-full object-cover object-[50%_58%] brightness-[1.03] contrast-[1.04]"
            />
          </motion.div>
        )}

        {/* Atmospheric Color Harmonizer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,115,186,0.1) 0%, rgba(11,72,126,0.22) 100%)",
          }}
        />
      </motion.div>

      {/* Seamless Pure-White Top Atmospheric Mist Dissolve */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 28%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0.58) 49%, rgba(255,255,255,0.12) 60%, rgba(255,255,255,0) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[28%] h-[190px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 80%)",
        }}
      />

      {/* GPU-Only Smooth Staggered Editorial Hero Copy & CTAs */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: copyY, opacity: copyOpacity }
        }
        className="relative z-20 mx-auto flex w-full max-w-xl flex-col items-center px-5 pt-20 text-center will-change-transform sm:pt-[84px]"
      >
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: CALM_EASE }}
          className="max-w-lg text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0E1E2E] sm:text-[38px]"
        >
          Every shipment, every asset, on one calm horizon.
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: CALM_EASE }}
          className="mt-2 max-w-md text-[13px] leading-relaxed text-[#5C6E80]"
        >
          Komirk unites road, sea, and air supply chains with strategic capital
          deployment for reliable delivery and sustainable growth.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: CALM_EASE }}
          className="mt-4 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
            onClick={() => onOpenModal("Logistics & Freight")}
            className="klic-cta-sky inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold text-white"
          >
            <span>Partner with us</span>
            <span className="text-[10px] opacity-90" aria-hidden="true">
              ↗
            </span>
          </motion.button>

          <motion.a
            href="#command-hub"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0E1E2E] transition hover:bg-white/80 hover:text-[#118CE0]"
          >
            See it live
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Mobile: Single Ultra-Transparent Frosted Bottom Strip */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.28, ease: CALM_EASE }}
        className="relative z-20 mx-auto mt-auto w-full max-w-md px-4 pb-4 pt-36 sm:pt-44 lg:hidden"
      >
        <div className="grid grid-cols-4 divide-x divide-white/20 rounded-2xl border border-white/25 bg-white/10 px-2 py-2.5 text-center text-white shadow-[0_12px_30px_-10px_rgba(3,18,34,0.28),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md">
          {[
            { value: "99.2%", label: "On-time" },
            { value: "148", label: "GPS Fleet" },
            { value: "₵42.6M", label: "Capital" },
            { value: "4,812", label: "TEU" },
          ].map((stat) => (
            <div key={stat.label} className="px-1">
              <p className="tabular-nums text-[13px] font-semibold leading-tight text-white drop-shadow-xs">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[9.5px] font-medium text-white/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Desktop: Symmetrically Balanced Ultra-Transparent Frosted-Glass Telemetry Wings */}
      <div className="relative z-20 mx-auto my-auto hidden w-full max-w-[1120px] items-center justify-between gap-3 px-8 pb-14 pt-2 lg:flex">
        {/* Left: Synced Multimodal Corridor Card (Transitions between Sea & Road with the Backdrop) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: CALM_EASE }}
          whileHover={{ y: -3 }}
          className="w-full max-w-[300px]"
        >
          <div className="rounded-2xl border border-white/25 bg-white/10 p-4 text-white shadow-[0_14px_34px_-12px_rgba(3,18,34,0.25),inset_0_1px_0_rgba(255,255,255,0.32)] backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={isTruckMode ? "road" : "sea"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.55, ease: CALM_EASE }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85">
                      {corridor.eyebrow}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] font-medium text-[#F2D98B]">
                    {corridor.eta}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="text-[13.5px] font-semibold tracking-tight text-white drop-shadow-xs">
                    {corridor.origin}
                  </span>
                  <div className="relative flex flex-1 items-center">
                    <div className="h-px w-full border-t border-dashed border-white/40" />
                    <motion.span
                      initial={{ left: "20%" }}
                      animate={{ left: corridor.beaconLeft }}
                      transition={{ duration: 1.2, ease: CALM_EASE }}
                      className="absolute h-2 w-2 -translate-x-1/2 rounded-full bg-[#F2D98B] ring-2 ring-white/40"
                    />
                  </div>
                  <span className="text-[13.5px] font-semibold tracking-tight text-white drop-shadow-xs">
                    {corridor.destination}
                  </span>
                </div>

                <p className="mt-0.5 text-[11px] text-white/75">
                  {corridor.vessel}
                </p>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, ease: CALM_EASE }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#67D2FA] via-[#9BE5D8] to-[#F2D98B]"
                    style={{ width: corridor.progress }}
                  />
                </div>

                <div className="mt-3 grid grid-cols-3 divide-x divide-white/20 text-center">
                  {corridor.stats.map((item, i) => (
                    <div
                      key={item.label}
                      className={
                        i === 0
                          ? "pr-2 text-left"
                          : i === 2
                            ? "pl-2 text-right"
                            : "px-2"
                      }
                    >
                      <p className="text-[10px] text-white/75">{item.label}</p>
                      <p className="tabular-nums text-[12.5px] font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: Staggered Ultra-Transparent Frosted-Glass 2×2 KPI Grid */}
        <div className="grid w-full max-w-[330px] grid-cols-2 gap-2.5">
          {[
            {
              label: "On-time SLA",
              value: "99.2%",
              meta: "+1.8%",
              metaClass: "text-emerald-300",
              icon: (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M5.5 8.2L7.2 9.9L10.8 6.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              label: "Fleet active",
              value: "94%",
              meta: "148 GPS",
              metaClass: "text-sky-200",
              icon: (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="2.25" y="3.5" width="7.5" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M9.75 6H12.2L13.75 8V10.5H9.75V6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  <circle cx="5" cy="12" r="1.25" fill="currentColor" />
                  <circle cx="11.5" cy="12" r="1.25" fill="currentColor" />
                </svg>
              ),
            },
            {
              label: "Capital deployed",
              value: "GH₵42.6M",
              meta: "+14.4%",
              metaClass: "text-[#E8CC7B]",
              icon: (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 11.5L6.2 7.8L8.8 10.2L13.5 4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.5 4.8H13.5V7.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              label: "Throughput",
              value: "4,812",
              meta: "TEU",
              metaClass: "text-emerald-300",
              icon: (
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2.2L13.2 5.1V10.9L8 13.8L2.8 10.9V5.1L8 2.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M8 8V13.8M8 8L13.2 5.1M8 8L2.8 5.1" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
              ),
            },
          ].map((card, idx) => (
            <motion.div
              key={card.label}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.26 + idx * 0.07,
                ease: CALM_EASE,
              }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="rounded-2xl border border-white/25 bg-white/10 px-3.5 py-3 text-white shadow-[0_14px_34px_-12px_rgba(3,18,34,0.25),inset_0_1px_0_rgba(255,255,255,0.32)] backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:bg-white/16"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[10.5px] font-medium text-white/85">
                  {card.label}
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#F2D98B]">
                  {card.icon}
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-1.5">
                <span className="tabular-nums text-[19px] font-semibold leading-none tracking-[-0.03em] text-white drop-shadow-xs">
                  {card.value}
                </span>
                <span className={`shrink-0 text-[10.5px] font-semibold ${card.metaClass}`}>
                  {card.meta}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
