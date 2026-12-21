<div align="center">

```
██╗███╗   ██╗███████╗██████╗ ██╗██████╗  ██████╗ ███╗   ██╗
██║████╗  ██║██╔════╝██╔══██╗██║██╔══██╗██╔═══██╗████╗  ██║
██║██╔██╗ ██║███████╗██████╔╝██║██████╔╝██║   ██║██╔██╗ ██║
██║██║╚██╗██║╚════██║██╔═══╝ ██║██╔══██╗██║   ██║██║╚██╗██║
██║██║ ╚████║███████║██║     ██║██║  ██║╚██████╔╝██║ ╚████║
╚═╝╚═╝  ╚═══╝╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝

████████╗███████╗ ██████╗██╗  ██╗
╚══██╔══╝██╔════╝██╔════╝██║  ██║
   ██║   █████╗  ██║     ███████║
   ██║   ██╔══╝  ██║     ██╔══██║
   ██║   ███████╗╚██████╗██║  ██║
   ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝
```

**"I Don't Install Software. I Architect Logic."**  
**"Theory is Free. Logic is Expensive."**

[![Status](https://img.shields.io/badge/STATUS-LIVE-00D2FF?style=for-the-badge&labelColor=010409)](https://inspiron.tech)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-white?style=for-the-badge&logo=next.js&labelColor=010409)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&labelColor=010409)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&labelColor=010409)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&labelColor=010409)](https://tailwindcss.com)
[![Deploy](https://img.shields.io/badge/Vercel-DEPLOYED-FFD700?style=for-the-badge&logo=vercel&labelColor=010409)](https://inspiron.tech)

**Founder & Chief Architect:** MD ABU HASAN · ERP Architect | Listed Manager.io Advisor · Dhaka, BD

</div>

---

## 01 · Overview

**INSPIRON-TECH** is the production codebase for [inspiron.tech](https://inspiron.tech) — the institutional platform, Sovereign Brand Factory, and product gateway for **INSPIRON TECH** (including **`AquaOS V 6.0`**, commercial aquaculture operational intelligence).

Every component, route, and design token adheres to the **n-Law Protocol** ([`./THE_n_LAW.md`](./THE_n_LAW.md)).

---

## 02 · Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | `^15.5.11` |
| UI Runtime | React | `^19.0.0` |
| Language | TypeScript | `^5` |
| Styling | Tailwind CSS | `^3.4.1` |
| Animation | Framer Motion | `^11.0.24` |
| Icons | Lucide React / `react-icons` | `^0.363.0` / `^5.5.0` |
| Charts | Chart.js + `react-chartjs-2` | `^4.5.1` / `^5.3.1` |
| Export | `html2canvas` · `jspdf` · `dom-to-image-more` | — |
| Deployment | Vercel | — |

---

## 03 · Key Routes

| Route | Classification | Purpose |
|---|---|---|
| `/` | **Public** | Command Console — primary overview + `OUR PRODUCTS` |
| `/aquaos` | **Public** | **`AquaOS V 6.0`** flagship showcase + interactive bilingual FCR Diagnostic Console |
| `/services` | **Public** | Service protocol catalogue |
| `/case-studies` | **Public** | Evidence-based case library (`/nobin-agro`, `/argus-properties`) |
| `/pricing` | **Public** | Sovereign Industry Systems vs. SME monthly retainers |
| `/about` | **Public** | Founder & institutional bio |
| `/contact` | **Public** | Consultation intake (WhatsApp pre-filled brief) |
| `/n-law` | **Public** | Brand geometry lab (`brand.inspiron.tech` rewrite target) |
| `/precision-audit` | **Public** | Operational evidence vault |
| `/audit-vault` | **Gated** | Cookie-token protected (`AUDIT_TOKEN` → `/401`) |
| `/social-assets` | **Public** | Sovereign Brand Factory (incl. `AquaOS V6` `1080×1350` presets) |
| `/client-feedback` | **Public** | Rate-limited client feedback intake |
| `/privacy` · `/privacy/delete` · `/terms` | **Legal** | Privacy policy, data deletion, terms of service |

---

## 04 · The n-Law Protocol

Full constitution: [`./THE_n_LAW.md`](./THE_n_LAW.md)

| Law | Title | Principle |
|---|---|---|
| **01** | Zero Approximation | Systematic audit required. Discrepancy > **0.1%** triggers re-verification. |
| **02** | Pure Vectoring | Sentry logo mark is SVG-only (`components/Branding/RefinedLogo.tsx`). |
| **03** | No Silicon Solutions | Sovereign client ownership with zero vendor lock-in. |
| **04** | Persistent Audit | Persistent logging node on every workflow (`< 120s` root-cause ID). |

**Geometry Lock:** `viewBox="0 0 358.846 350.3"` · Golden Dot `cx="321.346" cy="37.5" r="37.5"` · Vertical spine `X = 321.346` · Tolerance `±0.001px`.

---

## 05 · Component & Asset Architecture

- **`components/Branding/RefinedLogo.tsx`:** Single source of truth for the Sentry SVG icon & lockup.
- **`components/Navigation/GlobalHeader.tsx` + `TerminalDatapad.tsx`:** Canonical desktop nav + mobile `85vw` slide-in drawer.
- **`components/AquaOS/FcrDiagnosticConsole.tsx`:** Interactive bilingual (`EN` / `বাংলা`) deterministic FCR & feed-leak diagnostic.
- **`public/fonts/`:** Self-hosted `NeoSansPro-*.woff` (8 weights/styles) and hyphenated `LiAdorNoirrit-*.ttf` (3 weights).

---

## 06 · Local Development

```bash
git clone https://github.com/INSPIRONTECH/INSPIRON-TECH.git
cd INSPIRON-TECH
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build
npm run start    # Production server
npm run lint     # Lint check
```

---

## 07 · Contact

| Channel | Detail |
|---|---|
| **WhatsApp** | [+880 1719-300849](https://wa.me/8801719300849) |
| **Email** | [hello@inspiron.tech](mailto:hello@inspiron.tech) |
| **Manager.io Advisor** | [Advisor Profile](https://www.manager.io/advisors/profile?username=7478b418-50b1-70e2-549b-3a506372d7c0) |

<div align="center">

```
© 2026 INSPIRON TECH · ALL LOGIC ARCHITECTED IN DHAKA, BD
ERP ARCHITECT | LISTED MANAGER.IO ADVISOR · UTC+06
```

</div>
