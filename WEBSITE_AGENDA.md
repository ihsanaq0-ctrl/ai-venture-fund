# Ihsan Ullah — AI Venture Fund (`ai-venture-fund`)

A full-stack pre-seed startup funding, commercial pilot, live GitHub project showcase, and investor deal-room portal built for **Ihsan Ullah** (AI Engineer & Multi-Agent Systems / AI Security Architect) to scale his top shipped systems (**GhostForge_AI**, **Conclude-AI**, **Agentic-OS-Cooper**, and **Trade-AI**) via structured **Angel SAFE**, **Design Partner Pilots**, **Grants**, and direct zero-intermediary capital rails (**Bank / Raast**, **On-Chain Crypto**, **Binance**, **Bitget / OKX / Bybit**)—with a protected `/admin` Command Center.

---

## 1. Core Agenda & Purpose

1. **Multi-Track Venture & Commercial Capital Intake (`/`):**
   Position **GhostForge_AI**, **Conclude-AI**, **Agentic-OS-Cooper**, and **Trade-AI** for angel investors, micro-VCs, grant reviewers, B2B design partners, and direct supporters through four clear participation tracks:
   - **Angel & Pre-Seed SAFE (`$2,500 – $15,000+`)**
   - **Founding Design Partner Pilot (`$1,000 – $5,000`)**
   - **AI Grant & GPU Compute Sponsor (`$500 – $15,000`)**
   - **Direct Capital Rails (`$100+`)** via Bank/SWIFT/Raast, On-Chain Crypto (6 networks with QR codes), `Binance`, and `Bitget / OKX / Bybit` with zero PayPal/card intermediaries.
2. **Interactive GitHub Portfolio Interfaces, 180-Day Milestones & Deal Room:**
   Present Ihsan Ullah's flagship GitHub repositories ([`GhostForge_AI`](https://github.com/ihsanaq0-ctrl/GhostForge_AI), [`Conclude-AI`](https://github.com/ihsanaq0-ctrl/Conclude-AI), [`Agentic-OS-Cooper`](https://github.com/ihsanaq0-ctrl/Agentic-OS-Cooper), [`Trade-AI`](https://github.com/ihsanaq0-ctrl/Trade-AI)) plus additional builds (`Experium-LMS`, `Fake-Reviews-Detection-System`) with interactive simulated product UI modules (`#interfaces`), a live `$15,000` launch tranche progress tracker, 180-day milestone deployment plan, Investor FAQ, and a database-backed **Investor & Partner Deal Room** (`#deal-room`).
3. **Hidden, Password-Locked Admin Command Center (`/admin`):**
   Manage all payment accounts, review inbound Investor & Pilot Leads (`Investor Leads` tab), verify incoming transfers via Transaction ID / Hash (`TXID`), log manual income, customize the funding goal and urgency banner, and rotate admin credentials—all stored permanently in PostgreSQL (**Neon** in production, **PGLite** in local dev).

---

## 2. Public User Flow (`/`)

Implemented in [index.tsx](src/routes/index.tsx), [stage.tsx](src/components/lumen/stage.tsx), [letter.tsx](src/components/lumen/letter.tsx), [project-showcase.tsx](src/components/lumen/project-showcase.tsx), and [deal-room.tsx](src/components/lumen/deal-room.tsx):

- **Interactive 3D Orb Stage (`Invest`):**
  Clicking the central **Invest** orb (or `"Send Direct Capital"`) reveals 4 direct payment channels:
  1. **Bank** — Account Holder, Bank Name, Account Number, IBAN, Routing / SWIFT, and Raast / Mobile Wallet (each with one-click Copy).
  2. **Crypto** — Supports 6 networks with network mismatch warnings and **auto-generated scannable QR codes**:
     - `BTC` (Bitcoin Network)
     - `ETH` (Ethereum ERC-20)
     - `TRC20` (USDT — Tron TRC-20)
     - `BEP20` (USDT / BNB — BNB Smart Chain BEP-20)
     - `ERC20` (USDT — Ethereum ERC-20)
     - `SOL` (Solana Network)
  3. **Binance** — Binance Pay ID / UID with auto-generated QR code, Copy button, and Binance P2P note.
  4. **Bitget** — Bitget UID / Pay (plus `OKX` and `Bybit` tabs) with auto-generated QR code and Copy button.
- **Contribution Recording & TXID Verification:**
  After sending funds, the supporter selects or enters an amount (`$1`–`$250,000`), enters their name/organization, optional **Transaction ID / Hash / Bank Reference**, and an optional note. Submissions save to PostgreSQL with status `pending` for admin review.
- **Interactive GitHub Product Interfaces (`#interfaces`) & Deal Structures:**
  Features a 4-tab interactive interface showcase (`project-showcase.tsx`) covering **GhostForge_AI** (SOC Dashboard, AI Security Chat, Human Approvals, IOC Intel), **Conclude-AI** (Verifiable Notes `[Title @ MM:SS]`, Hybrid BM25 RAG, Conflict Engine, video seek), **Agentic-OS-Cooper** (English/Urdu voice lock, 60 FPS gesture states, `429` multi-LLM failover), and **Trade-AI** (MT5 terminal across `SMC`, `FVG Scalper`, `Multi-Agent`, `Strength Hedge` strategies and timeframes). Also displays 4 clear participation tracks (`#invest-paths`), live funding progress, founder credentials, capital allocation (`$15,000` default tranche across GPU Compute & Inference, Security Audits & Metering, and Incorporation & 6-Month Runway), 180-day execution milestones, an interactive **Deal Room Inquiry Form** (`#deal-room`) saved to `investor_leads`, Investor Diligence FAQ (`#faq`), and recent supporter commitments.

---

## 3. Protected Admin Command Center (`/admin`)

Implemented in [admin.tsx](src/routes/admin.tsx) and [rails-form.tsx](src/components/lumen/rails-form.tsx):

- **Access & Authentication:**
  - No `Admin` link is shown on the public navbar and `/admin` emits `noindex, nofollow`; navigate directly to `/admin`.
  - Protected by server-side salted SHA-256 verification (`admin_username` + `admin_pin_hash` in `campaign_settings`).
  - Initial local credentials are stored privately in `admin-credentials.txt` (excluded from Git via `.gitignore`).
- **Dashboard Analytics:**
  Shows **Confirmed Income** (with `%` of goal), **Pending Verification**, and channel totals across **Bank**, **On-Chain Crypto**, **Binance**, and **Bitget+**.
- **Tab 1 — Income:**
  - Log confirmed income received directly outside the form.
  - Filter entries by `all`, `pending`, `confirmed`, or `rejected`, and search by donor name or TXID.
  - One-click **Confirm**, **Pending**, **Reject**, or **Delete** actions on any entry.
- **Tab 2 — Investor Leads:**
  - Review inbound SAFE, Design Pilot, Grant, and Compute requests submitted through `#deal-room`.
  - Filter by `all`, `new`, `contacted`, `diligence`, `committed`, or `archived`, update status, or delete entries.
- **Tab 3 — Payment Accounts:**
  Configure all Bank/Raast, Crypto wallet, and Exchange IDs via PostgreSQL upserts (`INSERT ... ON CONFLICT DO UPDATE`).
- **Tab 4 — Pitch & Security:**
  Update the **Target Seed Goal (USD)**, **Urgency Callout Banner**, and **Admin Login Credentials** (username & password).

---

## 4. Technical Architecture & Database Schema

- **Framework:** React 19, TanStack Start / Router, Tailwind CSS v4, Nitro (`vercel` preset)
- **QR Generation:** Client-side SVG QR rendering via `qrcode`
- **Technical SEO & Brand Identity ([__root.tsx](src/routes/__root.tsx), [site.json](src/lib/og/site.json), [robots.txt](public/robots.txt), [sitemap.xml](public/sitemap.xml), [og.jpg](public/og.jpg)):**
  - JSON-LD Schema.org (`Person`, `SoftwareApplication` with `codeRepository` links for `GhostForge_AI`, `Conclude-AI`, `Agentic-OS-Cooper`, and `Trade-AI`, plus `FAQPage`), targeted meta tags, `robots.txt` allowing public and AI search crawlers while disallowing `/admin`, and a custom 1200×630 `GhostForge AI` OG share card.
- **Database Layer ([db.ts](src/lib/db.ts), [fund-actions.ts](src/lib/fund-actions.ts)):**
  - Uses **Neon Postgres** (`pg`) when `DATABASE_URL` is set, and **PGLite** fallback locally.
  - **Migrations (`migrations/`):**
    - `0002_fund.sql`: `campaign_settings`, `payment_rails`, `donations`
    - `0003_admin_auth.sql`: `admin_username` and default SHA-256 admin lock seed
    - `0004_crypto_bep20_raast.sql`: `usdt_bep20` and `raast` columns
    - `0005_investor_leads.sql`: `investor_leads` table for inbound SAFE / Pilot / Grant / Compute inquiries
- **Deployment:**
  - Configured for **Vercel** (`vercel.json`) + **Neon** (`DATABASE_URL` env var).
  - `npm run build` runs `vite build` followed by `npm run db:migrate` ([migrate.mjs](scripts/migrate.mjs)) automatically on every deploy.
