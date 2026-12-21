import type { Metadata } from 'next';
import Link from 'next/link';
import NobinAgroCarousel from '@/components/CaseStudies/NobinAgroCarousel';

export const metadata: Metadata = {
  title: 'Nobin Agro Farm — AquaOS V 6.0 Case Study | INSPIRON TECH',
  description:
    'Real-time operational telemetry from Nobin Agro Farm (Gazipur): 66 pond cohorts, 2,136.2 MT harvested, 308.68 MT Account 5099 zero-sum parity, and 1.33 closed eFCR. Published with MD permission.',
  keywords:
    'AquaOS V 6.0, Manager.io aquaculture, Bangladesh ERP, fish farm biomass accounting, Nobin Agro Farm, INSPIRON TECH',
  openGraph: {
    title: 'I Architect Logic — Nobin Agro Farm (AquaOS V 6.0)',
    description:
      '66 pond cohorts. 2,136.2 MT live harvest. 308,677.5 KG balanced IN == OUT. Theory is Free. Logic is Expensive.',
    type: 'article',
    siteName: 'INSPIRON TECH',
  },
};

export default function NobinAgroPage() {
  return (
    <main className="min-h-screen bg-deep-navy-black blueprint-grid">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-electric-cyan border border-electric-cyan/30 rounded-full px-4 py-1 bg-electric-cyan/5">
            Case Study · AquaOS V 6.0
          </span>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold text-institutional-white leading-tight">
            Nobin Agro Farm —{' '}
            <span className="text-action-gold">66 Pond Cohorts</span>
            {' '}Live Intelligence
          </h1>
          <p className="mt-3 text-white/70 text-sm max-w-xl mx-auto leading-relaxed">
            Real-time operational telemetry from{' '}
            <strong className="text-institutional-white">Nobin Agro Farm</strong> (Kaliakoir, Gazipur),
            published with permission of Managing Director{' '}
            <strong className="text-institutional-white">Mr. S M Ehsanul Hoque Nobin</strong>.
            Company P&amp;L, capital, and private banking data are withheld.
          </p>
        </div>

        <NobinAgroCarousel />

        <div className="mt-8 rounded-2xl border border-electric-cyan/25 bg-[#0D1117]/80 px-6 py-4 text-center text-xs text-gray-400">
          Architected and researched leveraging{' '}
          <strong className="text-electric-cyan">Google&apos;s (#Gemini)</strong> and{' '}
          <strong className="text-action-gold">Anthropic&apos;s (#Claude)</strong> Frontier Models —
          compiled into 100% deterministic double-entry logic.
        </div>

        <div className="mt-8 text-center border border-action-gold/25 rounded-2xl p-8 bg-action-gold/[0.03]">
          <p className="text-white/80 text-sm mb-2 font-bold">
            Theory is Free. Logic is Expensive.
          </p>
          <p className="text-white/60 text-xs mb-5">
            Run the bilingual FCR &amp; Feed-Leak Diagnostic or request a confidential 48-Hour Forensic Ledger X-Ray.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/aquaos#fcr-diagnostic"
              className="inline-block bg-action-gold text-deep-navy-black font-black text-xs uppercase tracking-[0.15em] px-7 py-3 rounded-full hover:scale-105 transition-transform"
            >
              Run FCR Diagnostic →
            </Link>
            <a
              href="https://wa.me/8801719300849?text=I'd%20like%20to%20request%20a%2048-Hr%20Forensic%20Pond%20%26%20Ledger%20X-Ray."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-electric-cyan/40 text-electric-cyan font-bold text-xs uppercase tracking-[0.15em] px-7 py-3 rounded-full hover:bg-electric-cyan/10 transition"
            >
              Book Forensic X-Ray
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
