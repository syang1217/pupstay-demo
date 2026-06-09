# TODO.md

> **Scope** > This TODO list is derived strictly from **Problem.md**, **Solution.md**, and **PRD.md** for the Pet Hotel Discovery project.  
> It reflects a **trust-based search and verification app** with two core capabilities:
> - **Capability A**: High-integrity map search with safety-first filtering.
> - **Capability B**: Standardized "Safety Scorecards" for objective facility comparison.
>
> **Platform**: Responsive web app optimized for **Desktop (Research Mode)** and **Mobile (Action Mode)**.

---

## Core Setup
- [ ] Scaffold Next.js 14 app (App Router)
- [ ] TypeScript strict mode enabled
- [ ] Setup Tailwind CSS
- [ ] Environment config (`.env.example`)
  - [ ] Naver Maps Client ID
  - [ ] Supabase/Database connection strings
  - [ ] AI Agent / Scraping API keys
- [ ] Define design tokens for "Anxious Protector" UI:
  - [ ] High-trust color palette (Blues/Greens)
  - [ ] Clear typography for technical safety specs

---

## Layout & Responsiveness
- [ ] Define responsive breakpoints (Mobile / Tablet / Desktop)
- [ ] **Desktop Mode**: Implement Side-by-Side layout (List + Map)
- [ ] **Mobile Mode**: Implement Overlay layout (Map + Bottom Sheet)
- [ ] Setup shared component library for large tap targets (Mobile) and hover states (Desktop)
- [ ] Accessibility baseline: Contrast ratios for "Safety Scores" and ARIA labels for map markers

---

## Navigation & App Structure
- [ ] Define top-level routes
  - [ ] `/` — Map Entry / Home
  - [ ] `/search` — Filtered Results
  - [ ] `/hotel/[id]` — Detailed Safety Scorecard
  - [ ] `/docs` — Problem / Solution / PRD / Terms
- [ ] Persistent global shell that adapts by device (Sidebar for Desktop, Bottom Nav for Mobile)
- [ ] Deep-link support: Ensure sharing a hotel link works across Desktop and Mobile

---

## Data Modeling & Backend
- [ ] **Naver API Integration**
  - [ ] Client-side SDK authentication
  - [ ] Dynamic resizing logic for the Map container (Responsive Resize)
- [ ] **Database Schema (PostgreSQL/Supabase)**
  - [ ] `Hotel` model: Internal ID, Naver Place ID (Foreign Key), Phone, Category
  - [ ] `SafetyMetrics` model: CCTV status, 24h Staffing, Pricing (Small/Med/Large), Breed Restrictions
  - [ ] `VerificationLogs` model: Last updated timestamp for data trust
- [ ] **Compliance Logic**
  - [ ] Implement "Real-time Fetch only" policy for Naver coordinates (Zero storage of coordinates in DB per Term 7.9)

---

## Capability B — AI-Led Data Pipeline (The "Trust" Engine)
- [ ] **Scraping Engine**
  - [ ] Implement crawler for Naver Place descriptions and blog reviews (Crawl4AI or similar)
- [ ] **LLM Parsing Agent (GPT-4o)**
  - [ ] Extract structured safety metrics from unstructured text
  - [ ] Validate extracted pricing against "Small/Medium/Large" weight categories
- [ ] **Admin Verification Flow**
  - [ ] Simple UI to confirm/audit AI-parsed safety data
  - [ ] "Verified" badge logic for audited listings

---

## Capability A — Filtered Map & Search
- [ ] **Smart Filter Bar**
  - [ ] Implement "Anxious Protector" filters: 24h Staffing, CCTV Access, Large Breed Allowed
- [ ] **Marker Interaction**
  - [ ] Implement marker clustering for high-density areas
  - [ ] Custom markers: Visual distinction for "Highly Rated/Verified" hotels
- [ ] **Geolocation**
  - [ ] "Find hotels near me" functionality for Mobile users

---

## Capability B — The Safety Scorecard (UI)
- [ ] **Desktop Scorecard**: Sidebar/Panel with comprehensive feature checklist and comparison view
- [ ] **Mobile Scorecard**: Slide-up "Bottom-sheet" with large safety icons (CCTV, Staff, Price)
- [ ] **Direct Action Integration**
  - [ ] One-tap Phone Call
  - [ ] KakaoTalk / Naver TalkTalk consultation link mapping
- [ ] **Verification Transparency**
  - [ ] "Last verified on [Date]" display on every scorecard to maintain trust

---

## Trust, Safety & Governance
- [ ] Content authority policy: Standards for "24h Staffing" verification
- [ ] Visible Safety Disclaimer (Non-liability for hotel operations)
- [ ] Naver Maps Logo placement audit (Ensure visibility on all device breakpoints)
- [ ] Guidance confidence language (e.g., "AI-extracted info; please confirm via talk")

---

## Docs & Internal Alignment
- [ ] `/docs` route implementation
- [ ] Render Markdown files:
  - [ ] `problem.md`
  - [ ] `solution.md`
  - [ ] `prd.md`
  - [ ] `todo.md`
- [ ] Add "Data Verification Methodology" document for user trust

---

## Testing & Validation
- [ ] Unit tests for the AI Data Parser (Accuracy benchmark)
- [ ] E2E tests for the Filter-to-Scorecard journey
- [ ] **Responsive QA Checklist**:
  - [ ] Test Side-by-Side view on 1920x1080
  - [ ] Test Bottom-Sheet on iOS Safari & Android Chrome
- [ ] API Quota Monitor: Ensure Naver Maps API usage stays within budget

---

## Deployment & Ops
- [ ] Vercel build configuration & environment variable sync
- [ ] SEO setup for pet-boarding keywords (KR language tags)
- [ ] Add `README.md` (Local dev setup)
- [ ] Add `STATUS.md` for team progress tracking

---

**Facilitator Note**: *The team is now locked into a dual-capability sprint. We have prioritized **Data Verification (Trust)** and **Cross-Device Usability (Access)**. Any feature request not directly linked to the "Anxious Protector" persona will be flagged as scope creep.*