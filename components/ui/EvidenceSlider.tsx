/**
 * INSPIRON TECH — Interactive Operational Evidence Slider
 * AquaOS V 6.0 · n-Law 01 (0.1% Error Tolerance)
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BarChart3, ShieldCheck } from 'lucide-react';

const SLIDES = [
    {
        id: 1,
        title: '66 Commercial Cohorts',
        desc: '36 active grow-out cohorts and 30 closed cycles across 7 farm sites in Gazipur — every pond isolated as its own biological cost & biomass center.',
        metric: '66 Pond Cohorts',
    },
    {
        id: 2,
        title: '5099 Zero-Sum Transfers',
        desc: 'Inter-pond juvenile fish transfers conserve exact kilograms and piece counts inside the General Ledger: IN == OUT with zero variance.',
        metric: '308,677.5 KG · Δ 0.0',
    },
    {
        id: 3,
        title: '18-Species Harvest Telemetry',
        desc: 'Total live fish harvest tracked across IMC, Exotic Carp, Tilapia (1,725.15 MT at 753g ABW), Catfish & SIS — mortality isolated via BIO-03.',
        metric: '2,136.2 MT Live',
    },
    {
        id: 4,
        title: 'Feed & Bio-Safety Matrix',
        desc: 'Daily pellet-stage tracking (7,480 KG / 299.2 bags) and 64,820 KG 7-day dispatches paired with 1,618 applications across 11 medicine categories.',
        metric: '11 Med Categories',
    },
    {
        id: 5,
        title: 'Audit-Locked Integrity',
        desc: '31,842+ live records verified at ৳ 0.00 Suspense with Pond-First A1–A10 bilingual vouchers and 1.33 closed-cycle eFCR.',
        metric: 'Suspense ৳ 0.00',
    },
];

export const EvidenceSlider = () => {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % SLIDES.length);
    const prev = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

    return (
        <div className="w-full max-w-5xl mx-auto py-8 px-4">
            <div className="bg-[#0b0e14] rounded-[40px] border border-white/10 overflow-hidden shadow-2xl relative">
                <button
                    onClick={prev}
                    className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 p-3.5 bg-deep-navy-black/80 backdrop-blur-md rounded-full border border-white/15 hover:bg-electric-cyan hover:text-deep-navy-black transition-all"
                    aria-label="Previous slide"
                >
                    <ChevronLeft size={20} />
                </button>
                <button
                    onClick={next}
                    className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 p-3.5 bg-deep-navy-black/80 backdrop-blur-md rounded-full border border-white/15 hover:bg-electric-cyan hover:text-deep-navy-black transition-all"
                    aria-label="Next slide"
                >
                    <ChevronRight size={20} />
                </button>

                <div className="grid lg:grid-cols-2 min-h-[440px]">
                    <div className="bg-black/40 flex items-center justify-center p-10 md:p-12 border-b lg:border-b-0 lg:border-r border-white/5 relative overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.35 }}
                                className="w-full flex flex-col items-center justify-center text-center relative z-10"
                            >
                                <div className="text-[10rem] font-black text-white/[0.04] absolute pointer-events-none select-none">
                                    {SLIDES[index].id.toString().padStart(2, '0')}
                                </div>
                                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] w-full h-56 rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-4">
                                    <div className="p-5 bg-electric-cyan/10 rounded-full border border-electric-cyan/25">
                                        <ShieldCheck size={42} className="text-electric-cyan" />
                                    </div>
                                    <p className="text-[10px] uppercase font-black tracking-[0.28em] text-gray-400">
                                        AquaOS_V6_Evidence_{SLIDES[index].id.toString().padStart(2, '0')}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="p-10 md:p-14 flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 16 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -16 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-px w-8 bg-electric-cyan" />
                                    <span className="text-electric-cyan font-black uppercase tracking-[0.3em] text-[10px]">
                                        Real-Time Proof
                                    </span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight uppercase">
                                    {SLIDES[index].title}
                                </h2>

                                <p className="text-gray-400 text-base leading-relaxed font-light">
                                    {SLIDES[index].desc}
                                </p>

                                <div className="pt-6 border-t border-white/10 flex items-center gap-5">
                                    <div className="p-3.5 bg-action-gold/10 rounded-2xl border border-action-gold/25 text-action-gold">
                                        <BarChart3 size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-0.5">Verified Metric</p>
                                        <p className="text-2xl font-black text-white tracking-tight tabular-nums">{SLIDES[index].metric}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                <div className="h-1 bg-white/5 flex gap-1 px-1">
                    {SLIDES.map((_, i) => (
                        <div
                            key={i}
                            className={`h-full transition-all duration-500 rounded-full ${i === index ? 'bg-electric-cyan w-full' : 'bg-white/10 w-10'}`}
                        />
                    ))}
                </div>
            </div>

            <div className="mt-6 flex justify-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">
                <span>Evidence</span>
                <span className="text-white">{index + 1}</span>
                <span>/</span>
                <span>{SLIDES.length}</span>
            </div>
        </div>
    );
};
