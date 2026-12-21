# ⚠️ LIVE PRODUCTION CODEBASE — READ BEFORE TOUCHING ANYTHING

```
THIS IS NOT A SANDBOX. EVERY PUSH TO main AUTO-DEPLOYS TO https://inspiron.tech
VIA VERCEL. ONE BAD PUSH = LIVE SITE IS BROKEN.
```

**Core Engineering Rules:**
1. **Read before writing.** Match existing App Router patterns and Tailwind tokens.
2. **Plan before executing.** Present a clear plan for multi-file changes.
3. **Never push to `main` without Commander confirmation.**
4. **Never blind-delete.** Archive/quarantine removed assets with SHA-256 manifests.
5. **Public-Repo Safety First.** Never commit build logs, API keys, private investor decks, internal codenames, or restricted client financials.

---

# INSPIRON TECH — Repository Context & Public-Safe Doctrine (`v2026.2`)

**Project:** INSPIRON TECH — Official Website, Brand Factory & Institutional Architecture Hub  
**Founder & Chief Architect:** **MD ABU HASAN** *(always ALL CAPS, no period after MD)*  
**Location:** `64-68, Eastern Kamalapur Complex, North Kamalapur, Dhaka 1217, Bangladesh`  
**Contact:** `hello@inspiron.tech` · WhatsApp: `+880 1719-300849`  
**Live URL:** `https://inspiron.tech` (`Vercel`, auto-deploy on `main`)  

## Foundational Doctrine
- **“I Don’t Install Software. I Architect Logic.”**
- **“Theory is Free. Logic is Expensive.”**
- **Frontier-AI Engineering Attribution:** Product architectures such as `AquaOS V 6.0` are researched and modeled leveraging **Google’s (`#Gemini`) and Anthropic’s (`#Claude`) Frontier Models**, then compiled into `100%` deterministic, zero-hallucination double-entry runtime logic (`৳0/month` runtime AI token cost).

---

## Tech Stack

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Framework | **Next.js** (App Router) | `^15.5.11` | App Router only (no Pages Router) |
| UI Runtime | **React** | `^19.0.0` | `@types/react` `^19.0.0` |
| Language | **TypeScript** | `^5` | Strict mode |
| Styling | **Tailwind CSS** | `^3.4.1` | Brand tokens in `tailwind.config.ts` |
| Animation | **Framer Motion** | `^11.0.24` | |
| Icons | **Lucide React** + `react-icons` | `^0.363.0` / `^5.5.0` | |
| Charts | **Chart.js** + `react-chartjs-2` | `^4.5.1` / `^5.3.1` | |
| Export Tools | `html2canvas` · `jspdf` · `dom-to-image-more` | — | Brand Factory & deck exports |
| Deployment | **Vercel** | — | Auto-deploy on `main` push |

---

## The n-Law Protocol (Canonical Source: [`./THE_n_LAW.md`](./THE_n_LAW.md))

| Rule | Title | Mandate |
|---|---|---|
| **01** | **Zero Approximation** | Systematic audit required. Discrepancy > **0.1%** triggers re-verification. |
| **02** | **Pure Vectoring** | Sentry logo mark is SVG-only. Single source of truth: `components/Branding/RefinedLogo.tsx` (`viewBox="0 0 358.846 350.3"`, Gold dot `cx="321.346" cy="37.5" r="37.5"`). |
| **03** | **No Silicon Solutions** | Sovereign client ownership with zero vendor lock-in. |
| **04** | **Persistent Audit** | Every automated workflow includes a persistent logging node (`< 120s` root-cause ID). |

---

## Architecture & Live Route Map

```text
INSPIRON-TECH/
├── app/
│   ├── (main)/                        ← Public shell (GlobalHeader + GlobalFooter)
│   │   ├── page.tsx                   ← / (Home + Our Products: AquaOS V6 & Healthcare LIS)
│   │   ├── aquaos/page.tsx            ← /aquaos (Flagship AquaOS V 6.0 + FCR Diagnostic Console)
│   │   ├── services/page.tsx          ← /services
│   │   ├── case-studies/              ← /case-studies, /nobin-agro, /argus-properties
│   │   ├── pricing/page.tsx           ← /pricing (Sovereign Systems vs SME Retainers)
│   │   ├── about/page.tsx             ← /about
│   │   ├── contact/page.tsx           ← /contact (WhatsApp intake with popup fallback)
│   │   ├── n-law/page.tsx             ← /n-law (Brand Geometry Lab; brand. subdomain target)
│   │   ├── precision-audit/page.tsx   ← /precision-audit (Evidence Vault)
│   │   ├── audit-vault/page.tsx       ← /audit-vault (Cookie-gated via AUDIT_TOKEN -> /401)
│   │   ├── client-feedback/page.tsx   ← /client-feedback
│   │   ├── privacy/ & privacy/delete/ ← Legal & data deletion
│   │   ├── terms/page.tsx             ← Terms of Service
│   │   └── 401/page.tsx               ← Unauthorized gate page
│   ├── api/
│   │   ├── claude/route.ts            ← Protected by x-inspiron-key (CLAUDE_ROUTE_SECRET) + rate limit
│   │   ├── webhook/route.ts           ← Meta HMAC x-hub-signature-256 verified (WHATSAPP_APP_SECRET)
│   │   └── client-feedback/route.ts   ← Rate-limited + honeypot guarded Notion intake
│   ├── pitch-deck/upwork-portfolio/   ← Public 6-page portfolio view (no private investor slides)
│   ├── social-assets/page.tsx         ← /social-assets (Sovereign Brand Factory incl. AquaOS V6)
│   ├── upwork-assets/page.tsx         ← /upwork-assets
│   ├── opengraph-image.tsx            ← Dynamic /opengraph-image generator
│   ├── globals.css                    ← Self-hosted Neo Sans Pro + Li Ador Noirrit
│   └── layout.tsx                     ← Root SEO metadata (metadataBase: https://inspiron.tech)
├── components/
│   ├── AquaOS/FcrDiagnosticConsole.tsx
│   ├── Branding/RefinedLogo.tsx       ← Single source of truth for Sentry icon & lockup
│   ├── CaseStudies/NobinAgroCarousel.tsx
│   ├── Footer/GlobalFooter.tsx
│   ├── Navigation/GlobalHeader.tsx    ← Desktop nav + AquaOS V6 + Healthcare LIS ↗
│   ├── Navigation/TerminalDatapad.tsx ← Mobile slide-in drawer (85vw from left)
│   ├── InstitutionalHero.tsx
│   └── ui/
├── lib/notifications.ts               ← Shared Notion & WhatsApp Cloud API helpers
├── middleware.ts                      ← /audit-vault token gate + brand. -> /n-law rewrite
├── vercel.json                        ← Canonical redirect map
├── public/fonts/                      ← NeoSansPro-*.woff (8) + LiAdorNoirrit-*.ttf (3)
├── THE_n_LAW.md                       ← Canonical constitution
└── docs/SS-BRAND-IDENTITY-N-LAW.md    ← Condensed geometry spec
```

---

## Brand Tokens & Typography

- **Colors (`tailwind.config.ts`):** `deep-navy-black` (`#010409`), `electric-cyan` (`#00D2FF`), `action-gold` (`#FFD700`), `institutional-white` (`#FFFFFF`).
- **Fonts (`public/fonts/`):** `'Neo Sans Pro'` (`font-institutional`) for English; `'Li Ador Noirrit'` (hyphenated `.ttf` files only) for Bengali script. Never substitute `Inter`, `Arial`, or `Noto Sans Bengali`.

---

## Public-Repo Security & Client Confidentiality Gate

1. **API Security:** Never expose unauthenticated paid LLM endpoints (`/api/claude` requires `CLAUDE_ROUTE_SECRET` + rate limiting) or unsigned Meta webhooks (`/api/webhook` requires `WHATSAPP_APP_SECRET` HMAC verification). Never log raw phone numbers or message bodies.
2. **No Internal Artifacts:** Never commit `*.log`, `build_log.txt`, private investor decks, internal pipeline targets, or raw internal prompts inside `public/`.
3. **Nobin Agro Farm (`AquaOS V 6.0`) Permission Boundary:**
   - **Permitted (with explicit MD Mr. S M Ehsanul Hoque Nobin disclosure):** Farm name (`Nobin Agro Farm`), Kaliakoir Gazipur address, `66` pond cohorts (`36` active / `30` closed), `7` sites/depots, `18` fish species, `2,136.2 MT` live harvest, `1,725.15 MT` Tilapia (`753g` ABW), `308,677.5 KG` / `1,641,830 pcs` `Account 5099` zero-sum parity (`Δ 0.0 kg`), `1.33` closed `eFCR`, daily/7-day feed bags, `11`-category medicine tracker, `Suspense ৳ 0.00`.
   - **Strictly Excluded:** Company P&L, net profit, turnover figures, owner capital/equity, customer advances, supplier rebate amounts, bank account/STL numbers, landlord personal names, staff logins, and client mobile numbers.
4. **Nomenclature & Navigation:** Always use `Command Console` or `Command View` (never deprecated legacy labels). `GlobalHeader` and `TerminalDatapad` are the canonical nav components.

---

## Local Development & Commit Protocol

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build verification
npm run lint
```

**Commit format:** `type(scope): summary` (`feat`, `fix`, `docs`, `refactor`, `chore`, `style`).

*INSPIRON TECH · MD ABU HASAN · `hello@inspiron.tech`*
