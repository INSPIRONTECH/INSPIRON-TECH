'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, Copy, Check, Mail, MessageSquareCode, RotateCcw, AlertTriangle } from 'lucide-react';

type Lang = 'en' | 'bn';

function normBnDigits(str: string | number): string {
  const bn = '০১২৩৪৫৬৭৮৯';
  return String(str).replace(/[০-৯]/g, (d) => String(bn.indexOf(d)));
}

function fmtBDT(num: number): string {
  const rounded = Math.round(Number(num) || 0);
  const sign = rounded < 0 ? '-' : '';
  const s = String(Math.abs(rounded));
  if (s.length <= 3) return `${sign}৳ ${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${sign}৳ ${rest},${last3}`;
}

const COPY = {
  en: {
    inTitle: '1. Farm Operational Parameters',
    btnReset: 'Reset Defaults',
    pre1: 'Emerging (18 Ponds · ৳ 3.5 Cr Feed)',
    pre2: 'Mid-Scale (40 Ponds · ৳ 10 Cr Feed)',
    pre3: 'Enterprise (75 Cohorts · ৳ 20 Cr Feed)',
    lblPonds: 'Active Pond Cohorts / Batches',
    hintPonds: 'Includes nursery and grow-out pond cycles across all farm sites.',
    lblFeed: 'Annual Feed Expenditure (BDT)',
    hintFeed: 'Slide from ৳ 50 Lakh to ৳ 50 Crore annual commercial feed spend.',
    lblCurFcr: 'Current Estimated Farm FCR',
    hintCurFcr: 'Regional commercial baseline without batch FCR controls: 1.65 – 1.80.',
    lblTgtFcr: 'Target Closed-Cycle eFCR',
    hintTgtFcr: 'AquaOS V 6.0 live closed-cycle benchmark: 1.26 – 1.33 eFCR.',
    lblLedger: 'Current Accounting System',
    lblTransfer: 'Nursery-to-Growout Transfers?',
    lblFarmName: 'Farm / Enterprise Name (Optional)',
    optTally: 'TallyPrime / Legacy Box Accounting',
    optExcel: 'Excel Spreadsheets & Khata',
    optErp: 'Generic Template ERP',
    optMulti: 'Yes — Multi-Stage Transfers',
    optSingle: 'No — Single-Stage Grow-Out',
    outTitle: '2. Deterministic Margin & Blind-Spot Diagnosis',
    outLeakLbl: '🔴 Estimated Annual Feed Leakage',
    outMoLbl: 'Monthly Recoverable Margin',
    out3YrLbl: '3-Year Protected Margin (Zero Hardware CapEx)',
    out3YrNote: 'Deterministic batch accounting, 7-depot feed guards & partial-harvest interval eFCR — zero monthly AI token fees.',
    recBadge: 'Matched Sovereign Architecture (Custom Scoped)',
    ctaWa: 'Request 48-Hr Forensic Ledger X-Ray',
    ctaMail: 'Email MD ABU HASAN',
    ctaCopy: 'Copy Brief',
    copied: '✓ Copied',
    noLeakPrefix: 'Every 1% feed efficiency gain protects',
    perYr: '/ yr',
    gapFmt: (pct: string, cur: string, tgt: string) =>
      `${pct}% avoidable feed spend gap between ${cur} and ${tgt} eFCR`,
    alertTally:
      '🔴 CRITICAL BLIND SPOT (TallyPrime + Multi-Stage Transfers): Taka-only books ignore juvenile Kg & Piece transfers (Account 5099 IN == OUT) — making healthy nursery ponds look like losses while distorting grow-out margins.',
    alertExcel:
      '🔴 FRAGMENTED EXCEL/KHATA RISK: Disconnected 5:00 AM harvest chalans, Aratdar auction commissions (5058), and feed depot issues prevent audit-grade pond profitability and bankable Balance Sheets.',
    alertGeneric:
      '🔴 COHORT & SAVE-GUARD REQUIREMENT: Without closed-pond pre-save guards, fry piece-to-kg conversion guards, BIO-03 mortality tracking, and interval FCR, template ERP setups drift within weeks.',
    tierCore: 'AquaOS Core — Cohort & Biomass Foundation (10–25 Ponds)',
    tierCoreDesc:
      'Clean commercial COA, 5099 zero-sum biomass engine, A1–A5 Pond Hero print suite & Bangla SOP drawer — custom scoped from a 48-Hr Forensic X-Ray.',
    tierPro: 'AquaOS Pro — Full Biological & Treasury Suite (25–75 Ponds)',
    tierProDesc:
      'Complete V 6.0 Report Book (5-category KG/Dec load, 1-click Tilapia A4 print, Two-Harvest Interval eFCR/ADG), BIO-03 ৳0-GL mortality, 11-category medicine matrix, 1350/5515 lease engine, A1–A10 vouchers & unified 2110 STL lifecycle.',
    tierEnt: 'AquaOS Enterprise — Multi-Cluster Agro-Group (75+ Ponds)',
    tierEntDesc:
      'Multi-cluster depot & feed-trading integration, managed Cloud governance, quarterly 20-Gate forensic audit & horizontal readiness for HatcheryOS / PoultryOS.',
  },
  bn: {
    inTitle: '১. খামারের অপারেশনাল তথ্য',
    btnReset: 'ডিফল্ট রিসেট',
    pre1: 'মাঝারি (১৮ পুকুর · ৳ ৩.৫ কোটি ফিড)',
    pre2: 'বৃহৎ (৪০ পুকুর · ৳ ১০ কোটি ফিড)',
    pre3: 'এন্টারপ্রাইজ (৭৫ ব্যাচ · ৳ ২০ কোটি ফিড)',
    lblPonds: 'সক্রিয় পুকুর ব্যাচ / কোহর্ট সংখ্যা',
    hintPonds: 'নার্সারি এবং গ্রো-আউট পুকুরের সকল সক্রিয় ব্যাচ অন্তর্ভুক্ত।',
    lblFeed: 'বার্ষিক মাছের খাদ্য (ফিড) ব্যয় (টাকা)',
    hintFeed: 'বার্ষিক ৳ ৫০ লক্ষ থেকে ৳ ৫০ কোটি পর্যন্ত ফিড খরচ নির্বাচন করুন।',
    lblCurFcr: 'খামারের বর্তমান আনুমানিক FCR',
    hintCurFcr: 'ব্যাচ-ভিত্তিক নিয়ন্ত্রণ ছাড়া বাংলাদেশের গড় বাণিজ্যিক FCR: ১.৬৫ – ১.৮০।',
    lblTgtFcr: 'লক্ষ্যমাত্রা ক্লোজড-সাইকেল eFCR',
    hintTgtFcr: 'AquaOS V 6.0 লাইভ ক্লোজড-সাইকেল বেঞ্চমার্ক: ১.২৬ – ১.৩৩ eFCR।',
    lblLedger: 'বর্তমান হিসাবরক্ষণ পদ্ধতি',
    lblTransfer: 'নার্সারি থেকে গ্রো-আউট পোনা বদলি আছে?',
    lblFarmName: 'খামার / প্রতিষ্ঠানের নাম (ঐচ্ছিক)',
    optTally: 'ট্যালিপ্রাইম / পুরাতন অ্যাকাউন্টিং',
    optExcel: 'এক্সেল শিট ও হাতে লেখা খাতা',
    optErp: 'সাধারণ টেমপ্লেট ERP',
    optMulti: 'হ্যাঁ — নার্সারি থেকে পোনা বদলি আছে',
    optSingle: 'না — সরাসরি একক গ্রো-আউট',
    outTitle: '২. সাশ্রয়যোগ্য মুনাফা ও ব্লাইন্ড-স্পট বিশ্লেষণ',
    outLeakLbl: '🔴 বার্ষিক পরিহারযোগ্য ফিড অপচয়',
    outMoLbl: 'মাসিক পুনরুদ্ধারযোগ্য মুনাফা',
    out3YrLbl: '৩ বছরে মোট সুরক্ষিত মুনাফা (হার্ডওয়্যার ছাড়াই)',
    out3YrNote: 'সঠিক ব্যাচ হিসাব, ৭-ডিপো ফিড গার্ড ও ২-হারভেস্ট ইন্টারভ্যাল eFCR — কোনো মাসিক AI টোকেন ফি নেই।',
    recBadge: 'প্রস্তাবিত সার্বভৌম আর্কিটেকচার (কাস্টম স্কোপ)',
    ctaWa: '৪৮-ঘণ্টার ফরেনসিক লেজার এক্স-রে বুক করুন',
    ctaMail: 'ইমেইল: MD ABU HASAN',
    ctaCopy: 'রিপোর্ট কপি করুন',
    copied: '✓ কপি হয়েছে',
    noLeakPrefix: 'প্রতি ১% ফিড সাশ্রয়ে বার্ষিক সুরক্ষিত মুনাফা',
    perYr: '/ বছর',
    gapFmt: (pct: string, cur: string, tgt: string) =>
      `${cur} বনাম ${tgt} eFCR ব্যবধানে ${pct}% পরিহারযোগ্য ফিড ব্যয়`,
    alertTally:
      '🔴 গুরুতর ব্লাইন্ড-স্পট (TallyPrime + পোনা বদলি): টালি শুধু টাকা হিসাব করে — নার্সারি পুকুর থেকে গ্রো-আউট পুকুরে পোনা স্থানান্তরের কেজি ও পিস (Account 5099 IN == OUT) না থাকায় নার্সারি পুকুরে ভুয়া লোকসান দেখায়।',
    alertExcel:
      '🔴 এক্সেল ও খাতা ঝুঁকি: ভোর ৫:০০টার মাছ বিক্রি, আড়তদার কমিশন (5058), ডিপো স্টক ও পুকুর লিজের হিসাব আলাদা খাতায় থাকায় প্রকৃত পুকুরওয়ারী লাভ-ক্ষতি ও সাসপেন্স গরমিল ধরা পড়ে না।',
    alertGeneric:
      '🔴 কোহর্ট ও সেভ-গার্ড ঘাটতি: বন্ধ পুকুর গার্ড, ফ্রাই পিস-টু-কেজি গার্ড, BIO-03 মর্টালিটি ট্র্যাকিং ও ইন্টারভ্যাল FCR ছাড়া টেমপ্লেট ERP কয়েক সপ্তাহেই ভুল ডাটা দেখায়।',
    tierCore: 'AquaOS Core — কোহর্ট ও বায়োমাস ফাউন্ডেশন (১০–২৫ পুকুর)',
    tierCoreDesc:
      'পরিচ্ছন্ন চার্ট অব অ্যাকাউন্টস, 5099 পোনা বদলি ইঞ্জিন, A1–A5 পুকুর-ফার্স্ট ভাউচার ও বাংলা SOP ড্রয়ার — ৪৮-ঘণ্টার ফরেনসিক এক্স-রে থেকে কাস্টম স্কোপ।',
    tierPro: 'AquaOS Pro — পূর্ণাঙ্গ বায়োলজিক্যাল ও ট্রেজারি স্যুট (২৫–৭৫ পুকুর)',
    tierProDesc:
      'পূর্ণাঙ্গ V 6.0 রিপোর্ট বুক (৫-ক্যাটাগরি KG/Dec লোড, ১-ক্লিক তেলাপিয়া A4 প্রিন্ট, ২-হারভেস্ট eFCR/ADG), BIO-03 মর্টালিটি, ১১-ক্যাটাগরি ওষুধ ম্যাট্রিক্স, 1350/5515 লিজ ইঞ্জিন, A1–A10 প্রিন্ট ও একীভূত 2110 STL লোন ইঞ্জিন।',
    tierEnt: 'AquaOS Enterprise — মাল্টি-ক্লাস্টার অ্যাগ্রো গ্রুপ (৭৫+ পুকুর)',
    tierEntDesc:
      'মাল্টি-সাইট ডিপো ও ফিড-ট্রেডিং ইন্টিগ্রেশন, ম্যানেজড ক্লাউড গভর্ন্যান্স, ত্রৈমাসিক ২০-গেট ফরেনসিক অডিট এবং HatcheryOS / PoultryOS সম্প্রসারণ প্রস্তুতি।',
  },
} as const;

export default function FcrDiagnosticConsole() {
  const [lang, setLang] = useState<Lang>('en');
  const [ponds, setPonds] = useState(40);
  const [feedLakh, setFeedLakh] = useState(1000);
  const [curFcr, setCurFcr] = useState(1.68);
  const [tgtFcr, setTgtFcr] = useState(1.30);
  const [ledger, setLedger] = useState<'tally' | 'excel' | 'erp'>('tally');
  const [transfer, setTransfer] = useState<'multi' | 'single'>('multi');
  const [farmName, setFarmName] = useState('');
  const [copied, setCopied] = useState(false);

  const d = COPY[lang];
  const bnFont = lang === 'bn' ? { fontFamily: "'Li Ador Noirrit', 'Neo Sans Pro', sans-serif" } : undefined;

  const safeTgt = Math.min(tgtFcr, curFcr);

  const calc = useMemo(() => {
    const annualFeedBdt = feedLakh * 100000;
    const savingRatio = curFcr > 0 ? Math.max(0, (curFcr - safeTgt) / curFcr) : 0;
    const annualLeakBdt = annualFeedBdt * savingRatio;
    const monthlySaveBdt = annualLeakBdt / 12;
    const threeYrSaveBdt = annualLeakBdt * 3;
    const onePctBdt = annualFeedBdt * 0.01;
    const pctStr = (savingRatio * 100).toFixed(1);

    const alertText =
      transfer === 'multi' && ledger === 'tally'
        ? d.alertTally
        : ledger === 'excel'
          ? d.alertExcel
          : d.alertGeneric;

    const tierTitle = ponds <= 25 ? d.tierCore : ponds <= 75 ? d.tierPro : d.tierEnt;
    const tierDesc = ponds <= 25 ? d.tierCoreDesc : ponds <= 75 ? d.tierProDesc : d.tierEntDesc;

    const enterpriseLabel = farmName.trim() || 'Commercial Aquaculture Enterprise';
    const brief = [
      'Assalamu Alaikum MD ABU HASAN — AquaOS V 6.0 48-Hr Forensic Ledger X-Ray Request',
      `• Enterprise: ${enterpriseLabel}`,
      `• Active Pond Cohorts: ${ponds}`,
      `• Annual Feed Spend: ${fmtBDT(annualFeedBdt)}`,
      `• Current vs Target eFCR: ${curFcr.toFixed(2)} -> ${safeTgt.toFixed(2)}`,
      `• Est. Annual Feed Leakage: ${fmtBDT(annualLeakBdt)} (${pctStr}%)`,
      `• Current Books: ${ledger.toUpperCase()} (${transfer === 'multi' ? 'Multi-stage transfers' : 'Single-stage'})`,
      `• Matched Architecture: ${tierTitle}`,
      'Please share next steps for a confidential 48-Hour Forensic Pond & Ledger X-Ray and custom scope.',
    ].join('\n');

    return { annualFeedBdt, annualLeakBdt, monthlySaveBdt, threeYrSaveBdt, onePctBdt, pctStr, alertText, tierTitle, tierDesc, brief, enterpriseLabel };
  }, [ponds, feedLakh, curFcr, safeTgt, ledger, transfer, farmName, d]);

  const applyPreset = (p: number, fLakh: number, c: number, t: number) => {
    setPonds(p);
    setFeedLakh(fLakh);
    setCurFcr(c);
    setTgtFcr(t);
  };

  const resetDefaults = () => {
    setLedger('tally');
    setTransfer('multi');
    setFarmName('');
    applyPreset(40, 1000, 1.68, 1.30);
  };

  const copyBrief = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(calc.brief).then(done).catch(() => done());
    } else {
      done();
    }
  };

  const encBrief = encodeURIComponent(calc.brief);
  const waHref = `https://wa.me/8801719300849?text=${encBrief}`;
  const mailHref = `mailto:hello@inspiron.tech?subject=${encodeURIComponent('AquaOS V 6.0 Forensic X-Ray — ' + calc.enterpriseLabel)}&body=${encBrief}`;

  return (
    <div style={bnFont} className="rounded-[28px] border border-electric-cyan/25 bg-[#0D1117]/90 p-6 md:p-10 shadow-2xl">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan">
            <Calculator size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-action-gold">
              AquaOS V 6.0 · Deterministic Simulator
            </p>
            <h3 className="text-lg md:text-xl font-bold text-institutional-white">
              FCR &amp; Feed-Leak Diagnostic Console
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              lang === 'en'
                ? 'bg-electric-cyan text-deep-navy-black border-electric-cyan'
                : 'bg-white/5 text-gray-300 border-white/15 hover:border-electric-cyan/40'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('bn')}
            style={{ fontFamily: "'Li Ador Noirrit', sans-serif" }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              lang === 'bn'
                ? 'bg-electric-cyan text-deep-navy-black border-electric-cyan'
                : 'bg-white/5 text-gray-300 border-white/15 hover:border-electric-cyan/40'
            }`}
          >
            বাংলা
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* LEFT: INPUTS */}
        <div className="rounded-2xl border border-white/10 bg-deep-navy-black/80 p-6 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-electric-cyan">{d.inTitle}</h4>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gray-400 hover:text-action-gold transition"
            >
              <RotateCcw size={12} /> {d.btnReset}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: d.pre1, args: [18, 350, 1.72, 1.32] as const },
              { label: d.pre2, args: [40, 1000, 1.68, 1.30] as const },
              { label: d.pre3, args: [75, 2000, 1.68, 1.28] as const },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.args[0], p.args[1], p.args[2], p.args[3])}
                className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-electric-cyan/10 text-electric-cyan border border-electric-cyan/25 hover:bg-electric-cyan/20 transition whitespace-nowrap"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Sliders */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between items-baseline mb-1.5">
                <label className="text-xs font-bold text-gray-200">{d.lblPonds}</label>
                <span className="text-sm font-black text-action-gold tabular-nums whitespace-nowrap">
                  {lang === 'bn' ? `${ponds}টি পুকুর ব্যাচ` : `${ponds} Cohorts`}
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={150}
                step={1}
                value={ponds}
                onChange={(e) => setPonds(Number(normBnDigits(e.target.value)))}
                className="w-full accent-[#00D2FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 mt-1">{d.hintPonds}</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1.5">
                <label className="text-xs font-bold text-gray-200">{d.lblFeed}</label>
                <span className="text-sm font-black text-action-gold tabular-nums whitespace-nowrap">
                  {fmtBDT(calc.annualFeedBdt)}
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={5000}
                step={25}
                value={feedLakh}
                onChange={(e) => setFeedLakh(Number(normBnDigits(e.target.value)))}
                className="w-full accent-[#00D2FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 mt-1">{d.hintFeed}</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1.5">
                <label className="text-xs font-bold text-gray-200">{d.lblCurFcr}</label>
                <span className="text-sm font-black text-action-gold tabular-nums whitespace-nowrap">
                  {curFcr.toFixed(2)} FCR
                </span>
              </div>
              <input
                type="range"
                min={1.30}
                max={2.20}
                step={0.01}
                value={curFcr}
                onChange={(e) => {
                  const next = Number(normBnDigits(e.target.value));
                  setCurFcr(next);
                  if (tgtFcr > next) setTgtFcr(next);
                }}
                className="w-full accent-[#00D2FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 mt-1">{d.hintCurFcr}</p>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-1.5">
                <label className="text-xs font-bold text-gray-200">{d.lblTgtFcr}</label>
                <span className="text-sm font-black text-action-gold tabular-nums whitespace-nowrap">
                  {safeTgt.toFixed(2)} eFCR
                </span>
              </div>
              <input
                type="range"
                min={1.15}
                max={1.60}
                step={0.01}
                value={safeTgt}
                onChange={(e) => setTgtFcr(Number(normBnDigits(e.target.value)))}
                className="w-full accent-[#00D2FF] cursor-pointer"
              />
              <p className="text-[11px] text-gray-500 mt-1">{d.hintTgtFcr}</p>
            </div>
          </div>

          {/* Selects */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-[11px] font-bold text-gray-300 mb-1.5">{d.lblLedger}</label>
              <select
                value={ledger}
                onChange={(e) => setLedger(e.target.value as 'tally' | 'excel' | 'erp')}
                className="w-full rounded-lg bg-[#0D1117] border border-electric-cyan/25 px-3 py-2 text-xs text-institutional-white focus:border-electric-cyan outline-none"
              >
                <option value="tally">{d.optTally}</option>
                <option value="excel">{d.optExcel}</option>
                <option value="erp">{d.optErp}</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-gray-300 mb-1.5">{d.lblTransfer}</label>
              <select
                value={transfer}
                onChange={(e) => setTransfer(e.target.value as 'multi' | 'single')}
                className="w-full rounded-lg bg-[#0D1117] border border-electric-cyan/25 px-3 py-2 text-xs text-institutional-white focus:border-electric-cyan outline-none"
              >
                <option value="multi">{d.optMulti}</option>
                <option value="single">{d.optSingle}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-300 mb-1.5">{d.lblFarmName}</label>
            <input
              type="text"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              placeholder="e.g. Padma Fisheries / Trishal Agro"
              className="w-full rounded-lg bg-[#0D1117] border border-electric-cyan/25 px-3 py-2 text-xs text-institutional-white placeholder:text-gray-600 focus:border-electric-cyan outline-none"
            />
          </div>
        </div>

        {/* RIGHT: OUTPUTS */}
        <div className="rounded-2xl border border-white/10 bg-deep-navy-black/80 p-6 space-y-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-electric-cyan border-b border-white/10 pb-3">
            {d.outTitle}
          </h4>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-white/10 border-t-[3px] border-t-[#F87171] bg-[#0D1117] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{d.outLeakLbl}</p>
              <p className="text-xl md:text-2xl font-black text-[#F87171] tabular-nums whitespace-nowrap mt-1">
                {fmtBDT(calc.annualLeakBdt)}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">{d.gapFmt(calc.pctStr, curFcr.toFixed(2), safeTgt.toFixed(2))}</p>
            </div>

            <div className="rounded-xl border border-white/10 border-t-[3px] border-t-electric-cyan bg-[#0D1117] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{d.outMoLbl}</p>
              <p className="text-xl md:text-2xl font-black text-institutional-white tabular-nums whitespace-nowrap mt-1">
                {fmtBDT(calc.monthlySaveBdt)} / mo
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                {d.noLeakPrefix}: <span className="text-electric-cyan font-bold whitespace-nowrap">{fmtBDT(calc.onePctBdt)}</span> {d.perYr}
              </p>
            </div>

            <div className="sm:col-span-2 rounded-xl border border-action-gold/30 border-t-[3px] border-t-action-gold bg-[#0D1117] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{d.out3YrLbl}</p>
              <p className="text-2xl md:text-3xl font-black text-action-gold tabular-nums whitespace-nowrap mt-1">
                {fmtBDT(calc.threeYrSaveBdt)}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">{d.out3YrNote}</p>
            </div>
          </div>

          {/* Blind Spot Alert */}
          <div className="rounded-xl bg-[#2A1500] border-l-4 border-[#F87171] p-4 text-xs text-gray-200 leading-relaxed flex gap-3">
            <AlertTriangle size={16} className="text-[#F87171] shrink-0 mt-0.5" />
            <span>{calc.alertText}</span>
          </div>

          {/* Matched Architecture */}
          <div className="rounded-xl bg-[#001B2E] border border-electric-cyan/25 border-l-4 border-l-electric-cyan p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-action-gold mb-1">{d.recBadge}</p>
            <p className="text-sm font-black text-institutional-white mb-1.5">{calc.tierTitle}</p>
            <p className="text-xs text-gray-300 leading-relaxed">{calc.tierDesc}</p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 bg-action-gold text-deep-navy-black font-black text-xs uppercase tracking-wider px-4 py-3 rounded-xl hover:bg-action-gold-light transition whitespace-nowrap"
            >
              <MessageSquareCode size={15} /> {d.ctaWa}
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center justify-center gap-2 border border-electric-cyan/50 text-electric-cyan font-bold text-xs px-4 py-3 rounded-xl hover:bg-electric-cyan/10 transition whitespace-nowrap"
            >
              <Mail size={14} /> {d.ctaMail}
            </a>
            <button
              type="button"
              onClick={copyBrief}
              className="inline-flex items-center justify-center gap-1.5 border border-white/20 text-gray-200 font-bold text-xs px-4 py-3 rounded-xl hover:border-action-gold hover:text-action-gold transition whitespace-nowrap"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? d.copied : d.ctaCopy}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
