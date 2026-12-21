/**
 * INSPIRON TECH — AquaOS V 6.0 Precision Telemetry Ledger
 * Verified operational metrics (P&L, capital & banking strictly excluded).
 */

import React from 'react';
import { Scale, ShieldCheck, Activity, Database } from 'lucide-react';

const METRICS = [
    {
        label: 'Account 5099 Mass Balance',
        value: '308.68 MT',
        sub: '1,641,830 Pcs · IN == OUT (Δ 0.0 kg)',
        icon: Scale,
        color: 'text-action-gold',
    },
    {
        label: 'Verified Record Integrity',
        value: '৳ 0.00',
        sub: 'Suspense Across 31,842+ Records',
        icon: ShieldCheck,
        color: 'text-electric-cyan',
    },
    {
        label: 'Active / Closed Cohorts',
        value: '66 Ponds',
        sub: '36 Active · 30 Closed · 7 Depots',
        icon: Activity,
        color: 'text-institutional-white',
    },
    {
        label: 'Live Fish Harvested',
        value: '2,136.2 MT',
        sub: '18 Species · 1,725.15 MT Tilapia',
        icon: Database,
        color: 'text-gray-300',
    },
];

export const RevenueDashboard = () => {
    return (
        <section className="py-24 bg-[#001B2E]/40 border-y border-white/5 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-8 relative z-10">
                <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                            <span className="h-px w-8 bg-electric-cyan" />
                            <span className="text-electric-cyan font-black uppercase tracking-[0.4em] text-[10px]">
                                Live Operational Telemetry
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                            The <span className="text-action-gold">Precision</span> Ledger.
                        </h2>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md border border-white/10 px-6 py-4 rounded-xl">
                        <p className="text-gray-400 font-mono text-[10px] uppercase tracking-widest leading-loose">
                            Release: <span className="text-white">AquaOS V 6.0</span><br />
                            Permission: <span className="text-electric-cyan">Nobin Agro Farm (MD Approved)</span>
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {METRICS.map((m) => (
                        <div
                            key={m.label}
                            className="p-8 bg-black/40 border border-white/10 rounded-[28px] hover:border-electric-cyan/40 transition-all duration-500 group relative overflow-hidden"
                        >
                            <m.icon className={`${m.color} mb-8 group-hover:scale-110 transition-transform duration-500`} size={34} />
                            <h3 className="text-3xl font-black mb-2 tracking-tighter text-white tabular-nums whitespace-nowrap">{m.value}</h3>
                            <p className="font-black text-[10px] uppercase tracking-[0.18em] text-gray-300 mb-2 border-l-2 border-white/15 pl-3">{m.label}</p>
                            <p className="text-[11px] text-gray-500 font-medium mt-4 pt-4 border-t border-white/5">{m.sub}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-14 text-center">
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em]">
                        Real-time pond &amp; fish telemetry published with permission of MD Mr. S M Ehsanul Hoque Nobin. P&amp;L, capital &amp; banking data withheld.
                    </p>
                </div>
            </div>
        </section>
    );
};
