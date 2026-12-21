import React from 'react';
import { ShieldCheck, Activity, CheckCircle2, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { EvidenceSlider } from '@/components/ui/EvidenceSlider';
import { RevenueDashboard } from '@/components/ui/RevenueDashboard';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';

export default function PrecisionAuditPage() {
    return (
        <div className="min-h-screen bg-deep-navy-black text-institutional-white font-institutional selection:bg-electric-cyan selection:text-deep-navy-black">

            {/* EXECUTIVE HERO */}
            <section className="relative pt-32 pb-28 px-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,_rgba(0,210,255,0.06)_0%,_transparent_50%)]" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10">
                        <ShieldCheck size={14} className="text-electric-cyan" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                            Operational Evidence Vault · n-Law 01 (0.1% Tolerance)
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-10">
                        308.68 Metric Tons <br />
                        <span className="text-action-gold">Δ 0.0 kg Variance.</span>
                    </h1>

                    <div className="flex flex-col md:flex-row gap-10 items-start mb-10">
                        <p className="max-w-xl text-xl text-gray-300 leading-relaxed font-light border-l-4 border-electric-cyan pl-8">
                            &ldquo;I Don&apos;t Install Software. I Architect Logic. Live across 66 commercial pond cohorts,
                            2,136.2 MT harvested, and 31,842+ verified double-entry records.&rdquo;
                        </p>
                        <div className="bg-[#0D1117] p-8 rounded-[28px] border border-white/10 backdrop-blur-sm shrink-0">
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-5">Verified Operational Proof</p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 size={16} className="text-electric-cyan" />
                                    <span className="text-white font-bold text-sm">31,842+ Verified Records</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 size={16} className="text-electric-cyan" />
                                    <span className="text-white font-bold text-sm">Account 5099 IN == OUT</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 size={16} className="text-electric-cyan" />
                                    <span className="text-white font-bold text-sm">Suspense = ৳ 0.00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500">
                        Real-time operational data from <strong className="text-gray-300">Nobin Agro Farm (Kaliakoir, Gazipur)</strong>,
                        published with permission of MD <strong className="text-gray-300">Mr. S M Ehsanul Hoque Nobin</strong> (P&amp;L,
                        capital &amp; banking withheld). Architected with Google <span className="text-electric-cyan">#Gemini</span> &amp; Anthropic <span className="text-action-gold">#Claude</span> frontier models.
                    </p>
                </div>
            </section>

            {/* PRECISION TELEMETRY LEDGER */}
            <RevenueDashboard />

            {/* INTERACTIVE EVIDENCE ENGINE */}
            <section className="py-28 bg-white/[0.01] border-y border-white/5 px-8 relative">
                <div className="max-w-6xl mx-auto mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
                        Scrub the <span className="text-electric-cyan">Operational</span> Proof.
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
                        Verified biological and operational milestones from AquaOS V 6.0 live deployment.
                    </p>
                </div>

                <EvidenceSlider />
            </section>

            {/* BEYOND AQUACULTURE */}
            <section className="py-24 px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-14 text-center">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                            Beyond <span className="text-action-gold">Agro.</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto text-sm font-light">
                            Isomorphic cohort &amp; ledger logic across fisheries, hatcheries, poultry, and multi-entity manufacturing.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        <CaseStudyCard
                            subtitle="Biological Horizontal Expansion"
                            title="HatcheryOS & PoultryOS"
                            description="Isomorphic extension of AquaOS V 6.0 (<15% schema delta) engineered for commercial spawn/fry hatcheries and broiler/layer flock integrators (EPEF & vaccine withdrawal tracking)."
                            impactMetrics={[
                                "Cohort-Isolated Shed / Tank Cost Centers",
                                "Account 5099 Zero-Sum Bird / Fry Transfer",
                                "7-Day ABW / EPEF & Withdrawal Matrix",
                                "100% Deterministic Ledger Execution"
                            ]}
                            link="/aquaos"
                            ctaText="Explore AquaOS V 6.0"
                            status="Planned"
                        />
                        <div className="p-10 rounded-[32px] border border-white/10 bg-white/[0.02] flex flex-col justify-center items-center text-center">
                            <div className="mb-6 bg-electric-cyan/10 p-4 rounded-full">
                                <Activity className="text-electric-cyan" size={32} />
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-white">
                                Theory is Free. <br /> <span className="text-action-gold">Logic is Expensive.</span>
                            </h3>
                            <p className="text-gray-400 text-sm mb-8 max-w-xs font-light">
                                Book a confidential 48-Hour Forensic Pond &amp; Ledger X-Ray.
                            </p>
                            <a
                                href="https://wa.me/8801719300849"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/5 hover:bg-white/10 border border-electric-cyan/30 text-electric-cyan px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                            >
                                Schedule Briefing
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-8">
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#001B2E] to-[#010409] p-12 md:p-16 rounded-[40px] border border-electric-cyan/20">
                    <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4 leading-tight">
                                Ready for <br /> <span className="text-electric-cyan">Zero-Variance</span> Operations?
                            </h3>
                            <p className="text-gray-400 text-sm font-light max-w-sm">
                                Apply n-Law precision logic to your commercial fishery, hatchery, or multi-entity operation.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <a
                                href="https://wa.me/8801719300849"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-action-gold text-deep-navy-black px-8 py-4 rounded-full font-black uppercase text-[11px] tracking-[0.2em] hover:bg-action-gold-light transition-all flex items-center justify-center gap-3 whitespace-nowrap"
                            >
                                Start Forensic Audit <MessageSquare size={16} />
                            </a>
                            <Link
                                href="/n-law"
                                className="border border-white/15 px-8 py-4 rounded-full font-black uppercase text-[10px] tracking-[0.2em] hover:bg-white/5 transition-all text-center whitespace-nowrap"
                            >
                                Read n-Law Specs
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
