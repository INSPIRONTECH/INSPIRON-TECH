"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { RefinedLogo } from "@/components/Branding/RefinedLogo";

export default function NobinAgroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const totalSlides = 12;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slides = [
    // 01 — COVER
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          AquaOS V 6.0 · Live In Production
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-white leading-tight uppercase tracking-tight">
          I Don&apos;t Install Software.<br />
          <span className="text-action-gold">I Architect Logic.</span>
        </h1>
        <p className="text-electric-cyan text-sm md:text-base font-medium tracking-wider uppercase">
          Nobin Agro Farm (Kaliakoir, Gazipur) · 66 Pond Cohorts
        </p>
        <div className="flex flex-col gap-2.5 mt-2 w-full max-w-md mx-auto text-left">
          {[
            "66 Pond Cohorts (36 Active / 30 Closed) · 7 Farm Sites",
            "2,136.2 MT Live Fish Harvested · 18 Canonical Species",
            "308,677.5 KG Account 5099 Mass Balance (Δ 0.0 kg)",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 border border-electric-cyan/30 bg-electric-cyan/10 px-4 py-2.5 rounded-xl text-white text-xs md:text-sm">
              <span className="text-action-gold font-bold">✓</span> <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-bold text-xs md:text-sm uppercase tracking-wider">
            Theory is Free. Logic is Expensive.
          </p>
        </div>
      </div>
    ),
    // 02 — WHY TEMPLATES FAIL
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          The Biological Blind Spot
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Why Template Software Breaks on Fish Farms
        </h2>
        <p className="text-white/70 text-xs md:text-sm max-w-md">
          Box-trading ERPs count Taka. They collapse when living inventory grows from 0.25g fry to 950g fish and swims across ponds.
        </p>
        <ul className="text-left space-y-2.5 w-full max-w-md mx-auto mt-2">
          {[
            "Nursery ponds feed for months & transfer fish out (0 retail invoice kg)",
            "Partial dawn harvests occur weeks apart across 7 depot sites",
            "Hatchery fry pieces booked in KG columns distort biomass by tons",
            "Generic 'Retail Sales' receipts hide which pond produced the fish",
            "Fallow pond lease burn quietly inflates active cohort cost/kg",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-white/90 text-xs md:text-sm">
              <span className="text-electric-cyan font-bold mt-0.5">→</span> <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <span className="inline-block border border-[#F87171]/50 bg-[#F87171]/10 text-[#F87171] px-5 py-2 rounded-xl font-bold text-xs tracking-wide">
            Real-time operational data · P&amp;L, capital &amp; banking withheld
          </span>
        </div>
      </div>
    ),
    // 03 — THREE-STAGE CONSERVATION
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Engine 01 · Mass Conservation
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Account 5099 Zero-Sum Transfer Engine
        </h2>
        <div className="w-full max-w-md p-6 border border-electric-cyan/30 bg-[#010409]/80 rounded-2xl font-mono text-xs md:text-sm text-gray-200 text-left space-y-3">
          <div><span className="text-electric-cyan">Stage 1:</span> Fry Stocking (Pcs-to-KG guard)</div>
          <div><span className="text-electric-cyan">Stage 2:</span> Donor Pond (Cr -) → Recipient Pond (Dr +)</div>
          <div><span className="text-electric-cyan">Stage 3:</span> Live Harvest + BIO-03 Mortality (৳0 GL)</div>
          <div className="pt-3 border-t border-white/10 text-action-gold font-bold">
            IN: 308,677.5 KG (1,641,830 Pcs) == OUT (Δ 0.0 kg)
          </div>
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Not a single kilogram enters a grow-out pond without leaving a donor pond.
          </p>
        </div>
      </div>
    ),
    // 04 — TWO-HARVEST INTERVAL EFCR
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Engine 02 · Interval Analytics
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Stop Waiting 8 Months to Catch Feed Waste
        </h2>
        <p className="text-white/75 text-xs md:text-sm max-w-md">
          The Two-Harvest Interval Analyzer computes exact interval feed, biological weight gain, remaining fish, Partial/Avg/Final eFCR &amp; ADG (g/fish/day) between any two partial nettings.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          <div className="bg-action-gold/10 border border-action-gold/30 rounded-xl p-5">
            <div className="text-action-gold font-black text-3xl tabular-nums">1.33</div>
            <div className="text-white text-[10px] uppercase tracking-wider mt-1">Closed-Cycle eFCR</div>
          </div>
          <div className="bg-electric-cyan/10 border border-electric-cyan/30 rounded-xl p-5">
            <div className="text-electric-cyan font-black text-3xl tabular-nums">1.26</div>
            <div className="text-white text-[10px] uppercase tracking-wider mt-1">Precision Benchmark</div>
          </div>
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Baseline regional farms without batch controls drift to 1.65 – 1.80 FCR.
          </p>
        </div>
      </div>
    ),
    // 05 — 5-CATEGORY LOAD / DEC
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Engine 03 · Polyculture Density
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          5-Category Carrying Load (KG / Dec)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg text-left">
          {[
            { cat: "IMC", desc: "Rui, Katla, Mrigel, Kalibaus" },
            { cat: "Exotic Carp", desc: "Carpio, Silver, Bighead, Grass" },
            { cat: "Tilapia", desc: "1,725.15 MT · 753g ABW" },
            { cat: "Catfish", desc: "Pangas, Gulsha, Pabda" },
            { cat: "SIS", desc: "Puti, Chela & 18 Total Species" },
            { cat: "BIO-03", desc: "৳0 GL Mortality Deduction" },
          ].map((c) => (
            <div key={c.cat} className="rounded-xl border border-white/15 bg-white/5 p-3.5">
              <div className="text-electric-cyan font-black text-xs uppercase">{c.cat}</div>
              <div className="text-gray-300 text-[11px] mt-1">{c.desc}</div>
            </div>
          ))}
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Conservation-of-Mass feed ceiling guards against phantom biomass inflation.
          </p>
        </div>
      </div>
    ),
    // 06 — ZERO-SEARCH REPORT BOOK & TILAPIA PRINT
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Engine 04 · Owner Chair UX
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Visual Report Book &amp; 1-Click 🐟 TILAPIA Print
        </h2>
        <div className="w-full max-w-md space-y-2.5 text-left">
          {[
            "Visual card menu + 4-group sidebar — zero menu hunting",
            "Simple View (সহজ ভিউ): zero horizontal scroll on every screen",
            "Full Columns (সব কলাম): deep IN/OUT, mortality & ABW audit",
            "Gold 🐟 TILAPIA button: multi-page A4 Landscape print in 1 click",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl text-xs md:text-sm text-white/90">
              <span className="text-action-gold font-black">★</span> <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Built for the farm owner&apos;s chair — not buried inside accountant menus.
          </p>
        </div>
      </div>
    ),
    // 07 — POND HERO VOUCHERS (A1–A10)
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Engine 05 · A1–A10 Print Suite
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          On a Fish Farm, The Pond Is The Real Customer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg text-left">
          <div className="rounded-xl border border-[#F87171]/30 bg-[#F87171]/10 p-4 text-xs">
            <div className="font-black text-[#F87171] uppercase mb-1">❌ Generic ERP</div>
            <div className="text-white/80">Receipt says &ldquo;Retail Sales&rdquo; — impossible to know which pond produced the fish.</div>
          </div>
          <div className="rounded-xl border border-electric-cyan/35 bg-electric-cyan/10 p-4 text-xs">
            <div className="font-black text-electric-cyan uppercase mb-1">✅ AquaOS A1–A3</div>
            <div className="text-white/90"><strong>🐟 P11_CHNDR_BGMPR</strong> Primary ID Hero Box — auto-resolves linked invoices &amp; site depot.</div>
          </div>
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            10 bilingual A4/A5 engines · Searchable 66-pond dropdowns on every form.
          </p>
        </div>
      </div>
    ),
    // 08 — 7 DEPOTS & DAILY FEED
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          7 Farm Depots · Auto-Routed
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Pellet-Stage Feed Issue Tracking
        </h2>
        <div className="grid grid-cols-3 gap-3 w-full max-w-lg">
          {[
            { v: "7", l: "Auto-Routed Depots" },
            { v: "7,480 KG", l: "Daily Snapshot (299.2 Bags)" },
            { v: "64,820 KG", l: "7-Day Window (2,592.8 Bags)" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-action-gold/30 bg-action-gold/10 p-4">
              <div className="text-action-gold font-black text-lg md:text-xl tabular-nums">{s.v}</div>
              <div className="text-white/80 text-[10px] uppercase mt-1">{s.l}</div>
            </div>
          ))}
        </div>
        <p className="text-xs md:text-sm text-gray-300 max-w-md">
          Selecting a pond code suffix (<span className="font-mono text-electric-cyan">_VRMTL, _KHASD, _BGMPR, _KACHG, _MUTHJ, _SHAHB</span>) auto-locks the matching store depot. Pre-save guards block closed-pond mistakes.
        </p>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Zero manual calculators. Zero cross-depot shrinkage blind spots.
          </p>
        </div>
      </div>
    ),
    // 09 — 11-CATEGORY MEDICINE MATRIX
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Bio-Safety &amp; Compliance
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          11-Category Medicine Last-Applied Matrix
        </h2>
        <div className="flex flex-wrap justify-center gap-2 max-w-lg">
          {[
            "Lime", "Salt", "Disinfectant", "Parasite Killer",
            "Soil Probiotic", "Water Probiotic", "Ammonia Control",
            "Oxygen & Oxidizer", "Vitamin & Gut", "Therapeutics", "Fertilizer & Binder",
          ].map((cat) => (
            <span key={cat} className="px-3 py-1.5 rounded-full border border-electric-cyan/30 bg-electric-cyan/10 text-[11px] font-bold text-white">
              {cat}
            </span>
          ))}
        </div>
        <div className="text-action-gold font-black text-2xl tabular-nums">1,618 Logged Treatments</div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Days-elapsed badges flag overdue pond hygiene before disease strikes.
          </p>
        </div>
      </div>
    ),
    // 10 — LEASE & AUDIT SENTINEL
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          n-Law 01 &amp; 04 · Audit Discipline
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          31,842+ Records · ৳ 0.00 Suspense
        </h2>
        <div className="w-full max-w-md space-y-2.5 text-left text-xs md:text-sm">
          {[
            "Active stocked pond-days (5510) isolated from >14d fallow vacancy (5515)",
            "Unified 2110 Agro Bank STL open/close lifecycle with dual-mode A9 vouchers",
            "In-app native Bangla operator SOP drawer + 20-Gate QC sentinel",
          ].map((line) => (
            <div key={line} className="flex items-start gap-2.5 text-white/90">
              <span className="text-electric-cyan font-bold mt-0.5">✓</span> <span>{line}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-action-gold font-medium text-xs md:text-sm">
            Root-cause traceability in &lt; 120 seconds (n-Law 04).
          </p>
        </div>
      </div>
    ),
    // 11 — FRONTIER AI ATTRIBUTION
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-action-gold/15 border border-action-gold/40 text-action-gold rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          How AquaOS V 6.0 Was Architected
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">
          Frontier AI in Research.<br />
          <span className="text-electric-cyan">Deterministic Math in the Ledger.</span>
        </h2>
        <p className="text-gray-300 text-xs md:text-sm max-w-md leading-relaxed">
          Leveraging <strong className="text-electric-cyan">Google&apos;s (#Gemini)</strong> and{" "}
          <strong className="text-action-gold">Anthropic&apos;s (#Claude)</strong> Frontier Models for architectural research and mass-conservation verification — compiled into 100% deterministic double-entry execution.
        </p>
        <div className="text-action-gold font-black text-lg tracking-wider uppercase">
          ৳0 / Month Runtime AI Token Cost
        </div>
        <div className="mt-auto w-full pt-4 border-t border-action-gold/30">
          <p className="text-white/60 text-[11px] font-mono">
            #Gemini #Claude #Aquaculture #AgTech #INSPIRONTECH
          </p>
        </div>
      </div>
    ),
    // 12 — CTA
    (
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 z-10 relative">
        <span className="inline-block bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
          Next Step
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">
          Theory is Free.<br />
          <span className="text-action-gold">Logic is Expensive.</span>
        </h2>
        <p className="text-white/75 max-w-sm text-xs md:text-sm">
          AquaOS V 6.0 · HatcheryOS · PoultryOS · Multi-Entity Enterprise ERP
        </p>
        <div className="w-full max-w-sm space-y-2.5 text-left text-xs md:text-sm">
          <div className="bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-white">✉️ hello@inspiron.tech</div>
          <div className="bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-white">📱 WA: +880 1719-300849</div>
          <div className="bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-white">🌐 inspiron.tech/aquaos</div>
        </div>
        <a
          href="https://wa.me/8801719300849?text=I'd%20like%20to%20book%20a%2048-Hr%20Forensic%20Pond%20%26%20Ledger%20X-Ray."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 px-7 py-3.5 bg-action-gold text-deep-navy-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-action-gold-light transition"
        >
          Request 48-Hr Forensic X-Ray →
        </a>
        <div className="mt-auto w-full pt-3 border-t border-white/10 text-[10px] text-white/40 uppercase tracking-widest">
          INSPIRON TECH · MD ABU HASAN · Listed Manager.io Advisor
        </div>
      </div>
    ),
  ];

  return (
    <div
      className="relative w-full max-w-xl md:max-w-2xl mx-auto aspect-square overflow-hidden bg-deep-navy-black blueprint-border rounded-2xl md:rounded-3xl shadow-2xl group select-none flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="pointer-events-none absolute inset-0 z-0 blueprint-grid opacity-80" />

      <div className="absolute top-0 left-0 right-0 p-5 md:p-7 flex justify-between items-center z-20 pointer-events-none nav-glass border-b border-white/5">
        <div className="scale-75 md:scale-[0.8] origin-left">
          <RefinedLogo />
        </div>
        <div className="text-[11px] font-bold bg-deep-navy-black/80 px-4 py-1.5 rounded-full border border-white/10 tracking-[0.1em]">
          <span className="text-action-gold">{(currentSlide + 1).toString().padStart(2, "0")}</span>
          <span className="text-white/40"> / {totalSlides}</span>
        </div>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); prevSlide(); }}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 bg-deep-navy-black/80 border border-white/15 hover:bg-action-gold hover:border-action-gold rounded-full text-white/70 hover:text-deep-navy-black transition-all opacity-80 md:opacity-0 md:group-hover:opacity-100"
        aria-label="Previous Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); nextSlide(); }}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 bg-deep-navy-black/80 border border-white/15 hover:bg-action-gold hover:border-action-gold rounded-full text-white/70 hover:text-deep-navy-black transition-all opacity-80 md:opacity-0 md:group-hover:opacity-100"
        aria-label="Next Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>

      <div className="relative w-full h-full flex-grow flex flex-col">
        {slides.map((SlideComponent, index) => (
          <div
            key={index}
            className={`absolute inset-0 pt-20 md:pt-24 pb-10 px-6 md:px-10 flex flex-col transition-all duration-500 ease-in-out ${
              index === currentSlide
                ? "opacity-100 translate-x-0 z-10"
                : index < currentSlide
                  ? "opacity-0 -translate-x-10 pointer-events-none"
                  : "opacity-0 translate-x-10 pointer-events-none"
            }`}
          >
            {SlideComponent}
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === currentSlide ? "w-6 bg-action-gold" : "w-1.5 bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
