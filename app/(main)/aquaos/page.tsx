import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity,
  Scale,
  Printer,
  Layers,
  ShieldCheck,
  ArrowRight,
  Cpu,
  MessageSquareCode,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import FcrDiagnosticConsole from '@/components/AquaOS/FcrDiagnosticConsole';

export const metadata: Metadata = {
  title: 'AquaOS V 6.0 | Commercial Aquaculture Operational Intelligence — INSPIRON TECH',
  description:
    "I Don't Install Software. I Architect Logic. Live across 66 commercial pond cohorts, 2,136.2 MT harvested, 308.68 MT Account 5099 zero-sum mass balance, and zero-Suspense double-entry accounting.",
  openGraph: {
    title: 'AquaOS V 6.0 | Commercial Aquaculture Operational Intelligence',
    description:
      'Real-time operational telemetry from Nobin Agro Farm (Gazipur), published with MD Mr. S M Ehsanul Hoque Nobin permission. Theory is Free. Logic is Expensive.',
    type: 'website',
    siteName: 'INSPIRON TECH',
    url: 'https://inspiron.tech/aquaos',
  },
};

const TELEMETRY = [
  { value: '66', label: 'Pond Cohorts', sub: '36 Active · 30 Closed · 7 Farm Sites', color: 'text-electric-cyan' },
  { value: '2,136.2 MT', label: 'Live Fish Harvested', sub: '18 Species · 1,725.15 MT Tilapia (753g ABW)', color: 'text-action-gold' },
  { value: '308,677.5 KG', label: '5099 Zero-Sum Parity', sub: '1,641,830 Pcs · IN == OUT (Δ 0.0 kg)', color: 'text-institutional-white' },
  { value: '৳ 0.00', label: 'Suspense Variance', sub: '31,842+ Verified Records · 1.33 Closed eFCR', color: 'text-electric-cyan' },
];

const ENGINES = [
  {
    num: '01',
    icon: Activity,
    title: 'Two-Harvest Interval eFCR & ADG Analyzer',
    desc: 'Stop waiting 8 months until pond draining to discover feed leakage. Computes partial-harvest interval feed consumption, biological net weight gain, remaining pieces, Partial / Avg / Final eFCR, and ADG (g/fish/day) mid-cycle.',
    proof: '1.33 Final Closed eFCR across audit-gated cycles · 299.2 bags (7,480 KG) daily tracking',
  },
  {
    num: '02',
    icon: Scale,
    title: '5-Category Per-Decimal Load, Yield & BIO-03 Mortality',
    desc: 'Tracks live carrying density (KG/Dec), harvested yield (KG/Dec), BIO-03 mortality (৳0 GL impact), and survival rate across 5 polyculture categories — IMC, Exotic Carp, Tilapia, Catfish & SIS (18 canonical species).',
    proof: 'Conservation-of-Mass feed ceiling prevents impossible standing-biomass estimates',
  },
  {
    num: '03',
    icon: Printer,
    title: 'Zero-Search Visual Report Book & Gold 🐟 TILAPIA Print',
    desc: 'Built for the farm owner’s chair, not just accountants. Visual card home menu, 4-group sidebar, zero-horizontal-scroll Simple View (সহজ ভিউ) vs Full Columns (সব কলাম), and 1-click multi-page A4 Landscape Tilapia print engine.',
    proof: '7-day pellet-stage breakdown: 64,820 KG (2,592.8 bags) audited by feed stage',
  },
  {
    num: '04',
    icon: Layers,
    title: 'Pond-First Voucher Hero Box (AquaOS A1–A10 Suite)',
    desc: 'On a fish farm, the pond is the real customer. Replaces generic party blocks on dawn chalans, linked-invoice receipts, and payment vouchers with PRIMARY ID pond badges and auto-routed 7-depot feed issue slips.',
    proof: '10 bilingual A4/A5 print engines · Universal type-to-search across 66 cohorts',
  },
  {
    num: '05',
    icon: ShieldCheck,
    title: 'Pond-Day Leases, 11-Cat Medicine & 2110 STL Control',
    desc: 'Separates active stocked pond-day lease burn (5510) from >14-day fallow vacancy (5515), logs 1,618 treatments across an 11-category medicine withdrawal matrix, and governs 2110 agro bank STL open/close lifecycles.',
    proof: '20-Gate automated QC discipline · In-app native Bangla operator SOP drawer',
  },
];

export default function AquaOSPage() {
  return (
    <div className="min-h-screen bg-deep-navy-black text-institutional-white selection:bg-electric-cyan selection:text-deep-navy-black">
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-6 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-40 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-electric-cyan/35 bg-electric-cyan/10 text-electric-cyan text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse" />
            Live In Production · AquaOS V 6.0
          </div>

          <h1 className="font-institutional text-4xl md:text-6xl lg:text-7xl font-medium uppercase tracking-tight leading-[1.02] mb-6">
            I Don&apos;t Install Software.
            <br />
            <span className="text-action-gold">I Architect Logic.</span>
          </h1>

          <p className="text-base md:text-xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed mb-4">
            <strong className="text-institutional-white font-bold">Theory is Free. Logic is Expensive.</strong>{' '}
            Standard accounting templates count Taka and boxes. They break the day a 0.25g fry grows into a
            950g fish, transfers across nursery-to-growout ponds, and harvests in partial dawn nettings.
          </p>
          <p className="text-sm md:text-base text-gray-400 font-light max-w-3xl mx-auto leading-relaxed mb-10">
            <strong className="text-electric-cyan">AquaOS V 6.0</strong> compiles biological mass conservation
            directly inside double-entry accounting — running live across 66 commercial pond cohorts with
            0.0 kg transfer variance and ৳ 0.00 Suspense.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#fcr-diagnostic"
              className="gold-racer haptic-button inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest"
            >
              Run Free FCR Diagnostic <ArrowRight size={16} />
            </a>
            <Link
              href="/case-studies/nobin-agro"
              className="inline-flex items-center gap-2 border border-electric-cyan/40 bg-electric-cyan/10 text-electric-cyan px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-electric-cyan/20 transition"
            >
              View 12-Slide Proof Deck
            </Link>
          </div>
        </div>
      </section>

      {/* ── REAL-TIME TELEMETRY + PERMISSION DISCLOSURE ──────────────────────── */}
      <section className="py-16 px-6 border-b border-white/5 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {TELEMETRY.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#0D1117] p-6 hover:border-electric-cyan/40 transition"
              >
                <div className={`text-2xl md:text-3xl font-black tabular-nums whitespace-nowrap ${item.color}`}>
                  {item.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-institutional-white mt-2">
                  {item.label}
                </div>
                <div className="text-[11px] text-gray-500 mt-1">{item.sub}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-action-gold/25 bg-action-gold/[0.04] px-5 py-3.5 text-xs text-gray-300 text-center leading-relaxed">
            <strong className="text-action-gold uppercase tracking-wider mr-1.5">Real-Time Permission Disclosure:</strong>
            Live operational telemetry from{' '}
            <strong className="text-institutional-white">Nobin Agro Farm</strong> (Chabagan Bazar, Boalia,
            Kaliakoir, Gazipur 1750), published with the permission of Managing Director{' '}
            <strong className="text-institutional-white">Mr. S M Ehsanul Hoque Nobin</strong>. Company P&amp;L,
            owner capital, and private banking data are strictly withheld.
          </div>
        </div>
      </section>

      {/* ── 5 BREAKTHROUGH ENGINES ───────────────────────────────────────────── */}
      <section className="py-20 px-6 border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-electric-cyan text-[11px] font-black uppercase tracking-[0.22em] mb-3">
              Production Architecture
            </p>
            <h2 className="font-institutional text-3xl md:text-5xl font-medium uppercase tracking-tight">
              Five Engines Built for <span className="text-action-gold">Living Biology</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGINES.map((eng) => {
              const Icon = eng.icon;
              return (
                <div
                  key={eng.num}
                  className="rounded-3xl border border-white/10 bg-white/[0.025] p-8 flex flex-col hover:border-electric-cyan/40 transition"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-electric-cyan/10 border border-electric-cyan/25 text-electric-cyan">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-2xl font-black text-white/15">{eng.num}</span>
                  </div>
                  <h3 className="text-lg font-bold text-institutional-white mb-3 leading-snug">{eng.title}</h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed mb-5 flex-1">{eng.desc}</p>
                  <div className="pt-4 border-t border-white/10 flex items-start gap-2 text-[11px] text-action-gold font-medium">
                    <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                    <span>{eng.proof}</span>
                  </div>
                </div>
              );
            })}

            {/* 6th Grid Slot — Horizontal Expansion Card */}
            <div className="rounded-3xl border border-action-gold/30 bg-action-gold/[0.04] p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-action-gold mb-4">
                  <Sparkles size={13} /> Isomorphic Core (&lt;15% Delta)
                </div>
                <h3 className="text-lg font-bold text-institutional-white mb-3">
                  Beyond Fisheries: HatcheryOS &amp; PoultryOS
                </h3>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  Over 85% of the cohort mass-conservation math powering AquaOS V 6.0 maps directly to
                  fish/chick hatcheries (spawn → fry → fingerling) and commercial broiler/layer shed flocks
                  (including EPEF &amp; vaccine withdrawal tracking).
                </p>
              </div>
              <a
                href="https://wa.me/8801719300849?text=I'd%20like%20to%20discuss%20AquaOS%20%2F%20HatcheryOS%20%2F%20PoultryOS%20architecture."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-action-gold hover:text-institutional-white transition"
              >
                <MessageSquareCode size={14} /> Discuss Custom Deployment →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE FCR DIAGNOSTIC ───────────────────────────────────────── */}
      <section id="fcr-diagnostic" className="py-20 px-6 border-b border-white/5 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-action-gold text-[11px] font-black uppercase tracking-[0.22em] mb-3">
              Theory is Free · Interactive Tool
            </p>
            <h2 className="font-institutional text-3xl md:text-5xl font-medium uppercase tracking-tight mb-4">
              Diagnose Your Farm&apos;s <span className="text-electric-cyan">Feed Leakage</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 font-light max-w-2xl mx-auto">
              Feed drives 60%+ of commercial aquaculture expenditure. Model your farm&apos;s gap against our
              verified AquaOS V 6.0 closed-cycle benchmark — in English or বাংলা.
            </p>
          </div>
          <FcrDiagnosticConsole />
        </div>
      </section>

      {/* ── FRONTIER AI ATTRIBUTION ──────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto rounded-[32px] border border-electric-cyan/25 bg-gradient-to-br from-[#001B2E] to-[#010409] p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="p-4 rounded-2xl bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan shrink-0">
              <Cpu size={32} />
            </div>
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-action-gold">
                Frontier-AI Research · Deterministic Ledger Execution
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-institutional-white">
                Architected with Google&apos;s <span className="text-electric-cyan">#Gemini</span> &amp; Anthropic&apos;s{' '}
                <span className="text-action-gold">#Claude</span> Frontier Models
              </h3>
              <p className="text-sm text-gray-300 font-light leading-relaxed">
                Anybody can ask AI for free theory. <strong className="text-institutional-white">MD ABU HASAN (INSPIRON TECH)</strong>{' '}
                leveraged Google&apos;s and Anthropic&apos;s frontier models to research, model, and verify the
                3-stage biological mass-conservation architecture — then compiled every rule into{' '}
                <strong className="text-institutional-white">100% deterministic double-entry code</strong>. Zero
                hallucinations on your books. <strong className="text-action-gold">৳0/month</strong> runtime AI token fees.
              </p>
              <p className="text-[11px] font-mono text-gray-500 pt-1">
                #Gemini #Claude #Aquaculture #AgTech #ERP #ManagerIO #INSPIRONTECH
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
