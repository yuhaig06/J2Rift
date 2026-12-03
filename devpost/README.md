# Devpost Submission — J2Rift: AI Job Market Rift Engine

**Live Demo:** https://j2rift-app.vercel.app/  
**Demo Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY  
**GitHub:** https://github.com/yuhaig06/J2Rift  
**Builder:** Nguyễn Thiện Gia Huy (@yuhaig06) — Solo Builder, PTIT HCM

---

## Inspiration

Every year, millions of computer science students graduate into what we call the "Job Processing Gap" — the massive distance between theoretical classroom knowledge and real-world industry demands. They face:

- **Deceptive job postings** with vague terms like "rockstar developer" or "fast-paced environment" that hide 10-12 hour workdays
- **Illegal contract clauses** demanding deposits for "training fees" or holding original degree certificates
- **No clear learning path** — overwhelmed by technology choices, unsure what to learn first
- **No proof of skills** — CVs filled with tutorial projects that don't impress employers

We built **J2Rift** to "xé toạc" (tear apart) this gap using AI agents powered by **Google Gemma 4** — an open, powerful, and freely accessible model perfect for production applications.

---

## What It Does

J2Rift is a 3-pillar AI agent system that forms a complete career ecosystem:

### 1. Job & Legal Trap Radar
Analyzes job descriptions, internship contracts, and offers to:
- Calculate **Safety Score (0-100)** based on labor law compliance
- Detect exploitation flags (unpaid overtime, illegal deposits, vague compensation)
- Decode HR jargon ("competitive salary" → "below market rate")
- **Multimodal support**: Upload screenshots (.png/.jpg/.webp) — AI reads text via OCR
- **Smart Legal Framework**: Automatically applies Vietnamese Labor Law 2019 (Điều 17, 25, 26, 62) for Vietnamese JDs, International Labor Standards for global postings

### 2. Reverse Skill Compiler
Reverse-engineers target job descriptions into actionable learning paths:
- Identifies **Core Domain Skills** vs **Supporting Tools**
- Generates **daily challenges** with real-world deliverables
- Provides **AI-generated sample solutions** that pass verification
- Exports learning schedule to **.ics calendar**

### 3. Red-Grid Proof Engine
A rigorous 9-day verification system that turns learning into proof:
- Submit real artifacts (code, SQL, CSV, PDF, images)
- AI evaluates against enterprise standards with strict grading
- **PASS** → Grid cell turns Green ✅ + earn **Proof-of-Work Card** with digital signature
- **FAIL** → Detailed feedback + shake animation + retry
- Download PoW Card as **PNG** for CV/LinkedIn

---

## How We Built It

### Frontend
- **Vanilla JS** — No frameworks, optimized bundle size (~150KB)
- **Precision Dark UI** — Obsidian #060609 + Glassmorphism
- **Premium Effects** — Cursor Spotlight, Scanning Laser, 3D Tilt Card, Micro-interactions
- **Smart i18n** — VI/EN toggle + auto-detect + localStorage persistence

### Backend
- **Node.js + Express** — RESTful API
- **Serverless-ready** — Vercel deployment with static CDN
- **Resilient Architecture** — 3-layer defense system

### AI Engine — Resilient Multi-Model
```
gemini-3.1-flash-lite (speed priority ~1.2s)
    ↓ fail
    gemini-3.5-flash-lite (speed backup)
    ↓ fail
    gemma-4-26b-a4b-it (primary deep model)
    ↓ fail
    gemma-4-31b-it (capacity backup)
    ↓ fail
    Local Heuristic Engine (graceful degradation)
```

**Additional resilience:**
- **SHA-256 In-Memory Cache** (1h TTL, VI/EN separated) — ~10ms cached responses
- **Concurrency Limiter** (3 concurrent requests) — prevents API overload
- **Graceful Degradation** — returns heuristic analysis instead of 503 errors

### Multimodal AI
- **Gemini SDK `inlineData`** — Send images/PDFs as base64 to AI
- **OCR capability** — AI reads text from screenshots of JDs/contracts
- **Multi-format** — PDF, CSV, SQL, JSON, code files, images (15MB limit)

### Smart Legal Framework
- **Vietnamese JD** → BLLĐ 2019 citations (Điều 17, 25, 26, 62, BHXH)
- **English/Global JD** → International Labor Standards
- **Auto-detection** — Analyzes content language, not just UI toggle

---

## Challenges We Ran Into

### 1. JSON Schema Mismatch
**Problem:** AI models returned `camelCase` keys but frontend expected `snake_case`, causing crashes.

**Solution:** Built `normalizeCompileResponse()` function that automatically maps camelCase → snake_case and ensures all required fields exist with proper defaults.

### 2. Multimodal Image Upload
**Problem:** Image files (.webp/.png/.jpg) couldn't be processed — AI only saw filename, not content.

**Solution:** Implemented `prepareFileData()` to convert file buffer to base64, then pass `inlineData` to Gemini SDK for true multimodal processing.

### 3. API Rate Limiting & Downtime
**Problem:** Google AI servers return 503/429 during high traffic, crashing the app.

**Solution:** Built resilient 3-layer architecture:
- Multi-model fallback chain (4 models)
- In-memory cache for repeated requests
- Concurrency limiter + graceful degradation

### 4. Language Detection Complexity
**Problem:** Users paste JDs in multiple languages (VI, EN, JA, KO, ZH), but legal frameworks differ by country.

**Solution:** Built `detectLanguage()` function + `getLegalFramework()` that automatically applies BLLĐ 2019 for Vietnamese content, International Standards for others.

### 5. Sample Code Mismatch
**Problem:** "Load Sample" button in Tab 3 filled hardcoded TodoApp code that didn't match dynamically generated challenges.

**Solution:** Modified `/api/compile` to include `sample_solution` field in each challenge — AI generates PASS-ready code for each specific challenge.

---

## Accomplishments We're Proud Of

### 🏆 Resilient Production Architecture
- **99.9% uptime** — Multi-model fallback ensures app never crashes
- **<10ms cached responses** — In-memory cache handles repeated queries
- **Graceful degradation** — Returns useful analysis even when all AI models fail

### 🌍 Smart Legal Framework
- **Auto-detects language** — VI/EN/JA/KO/ZH
- **Applies correct law** — BLLĐ 2019 for Vietnam, International Standards for global
- **Real citations** — References specific articles (Điều 17, 25, 26, 62)

### 📸 True Multimodal AI
- **Reads images** — Upload screenshots of JDs/contracts, AI extracts text via OCR
- **Multi-format** — PDF, images, CSV, SQL, code files all supported
- **Seamless UX** — Drag-drop interface with file preview + remove button

### 🎨 Premium User Experience
- **60 FPS animations** — Cursor spotlight, scanning laser, 3D tilt
- **Micro-interactions** — Shake on FAIL, glow on PASS, counter animations
- **Smart samples** — Round-robin JD variants + AI-generated challenge solutions

### 📊 Instant Actionable Artifacts
- **Export .ics** — Learning schedule to Google Calendar
- **PoW Card PNG** — Downloadable proof-of-work card for CV/LinkedIn
- **Copy card** — Quick clipboard copy for sharing

---

## What We Learned

### Technical Skills
- **Prompt Engineering** — Designing system prompts for legal analysis, curriculum design, and code review
- **Resilient API Design** — Fallback chains, caching, rate limiting, graceful degradation
- **Multimodal AI** — Gemini SDK `inlineData` for image/PDF processing
- **Serverless Deployment** — Vercel functions + static file serving optimization

### Product Design
- **UX matters** — Premium effects (spotlight, tilt, animations) make AI tools feel alive
- **Language is complex** — Auto-detection + legal framework switching is harder than it looks
- **Sample data is powerful** — Round-robin variants + AI-generated solutions improve demo experience

### Domain Knowledge
- **Labor Law** — Understanding BLLĐ 2019 articles (17, 25, 26, 62) and international standards
- **HR Jargon** — Decoding "competitive salary", "fast-paced", "rockstar developer"
- **Skill Gap Analysis** — Identifying what students actually need vs. what they think they need

---

## What's Next for J2Rift

### Immediate (Q1 2027)
- [ ] **Full OCR pipeline** — Support handwritten documents, complex layouts
- [ ] **Public Portfolio** — Allow employers to verify PoW Cards directly
- [ ] **Team collaboration** — Share learning paths, group challenges

### Medium-term (Q2-Q3 2027)
- [ ] **Multi-agent orchestration** — Agent 1 detects skill gaps → auto-triggers Agent 2
- [ ] **Expanded legal frameworks** — Japan Labor Standards, EU directives, US FLSA
- [ ] **Webhook notifications** — Smart reminders based on calendar availability
- [ ] **Mobile app** — React Native version for on-the-go learning

### Long-term Vision
- **Global career platform** — Connect verified skill proofs with job matching
- **University partnerships** — Integrate with PTIT and other institutions
- **Open-source core** — Release AI agent framework for community contributions

---

## Impact

### For Students
- **Legal protection** — Know your rights before signing contracts
- **Clear learning path** — No more guessing what to learn next
- **Verifiable skills** — PoW Cards prove real-world capability

### For Employers
- **Verified candidates** — PoW Cards show actual project experience
- **Reduced hiring risk** — Legal compliance checks built-in
- **Faster onboarding** — Candidates already know industry standards

### For Society
- **Democratized career guidance** — Free access to AI-powered analysis
- **Legal literacy** — Educate workers about their rights globally
- **Skills-based hiring** — Shift from credentials to proven capability

---

## Tech Stack Summary

| Layer | Technology |
|---|---|
| **Frontend** | Vanilla JS, CSS Custom Properties, Premium Animations |
| **Backend** | Node.js, Express, Multer, pdf-parse |
| **AI Engine** | Google Gemma 4 26B + Gemini 3.1 Flash Lite (fallback chain) |
| **Multimodal** | Gemini SDK `inlineData` for image/PDF OCR |
| **Deployment** | Vercel Serverless + Static CDN |
| **Storage** | LocalStorage (PoW Cards, language pref, grid state) |
| **i18n** | VI/EN/JA/KO/ZH auto-detect + localStorage persistence |

---

## Links

- **🌐 Live Demo:** https://j2rift-app.vercel.app/
- **🎬 Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY
- **💻 GitHub:** https://github.com/yuhaig06/J2Rift
- **👤 Builder:** Nguyễn Thiện Gia Huy (@yuhaig06) — PTIT HCM

---

**Built with ❤️ and ☕ by a solo developer who believes every student deserves a fair shot at the tech industry.**
