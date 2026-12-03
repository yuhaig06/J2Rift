# J2Rift — Pitch Deck Outline (8 Slides)

**Live Demo:** https://j2rift-app.vercel.app/  
**Demo Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY  
**GitHub:** https://github.com/yuhaig06/J2Rift

---

## Slide 1: Title Slide

**Title:** J2RIFT  
**Subtitle:** Reverse Engineering the Job Market with AI  
**Tagline:** Xé toạc khoảng cách giữa Tân Binh và Lập Trình Viên Chuyên Nghiệp

**Visual:** Dark background with glowing Red-Grid pattern, cursor spotlight effect following mouse, J2Rift logo animation.

**Badge:** "Powered by Google Gemma 4 | Resilient Multi-Model Engine"

**Builder:** Nguyễn Thiện Gia Huy (@yuhaig06) — PTIT HCM

---

## Slide 2: The Problem — "Bói Tách Việc"

**Statistic:** 70% sinh viên CNTT thất nghiệp hoặc làm sai ngành trong 6 tháng đầu sau tốt nghiệp.

**Pain Points:**
- Bẫy "bánh vẽ" trong JD & hợp đồng thực tập (10-12h workdays, illegal deposits)
- Thiếu lộ trình học tập thực chiến, chỉ học lý thuyết
- Không có minh chứng năng lực thực tế để đưa vào CV
- JD đa ngôn ngữ, luật lao động khác nhau theo quốc gia

**Visual:** Split screen showing "School Theory" vs. "Industry Reality" with a gap/rift in the middle. Animated rift effect.

---

## Slide 3: The Solution — 3 AI Agents + Resilience

**Agent 1: Job & Legal Trap Radar**
- Phân tích JD/Hợp đồng (text, PDF, ảnh chụp qua Multimodal)
- Tính điểm Safety Score (0-100)
- Bóc tách ngôn ngữ "bánh vẽ" HR
- Đối chiếu BLLĐ 2019 (Điều 17, 25, 26, 62) hoặc International Standards

**Agent 2: Reverse Skill Compiler**
- Dịch ngược JD thành Core Domain Skills + Supporting Tools
- Thử thách thực hành theo ngày với AI-generated sample solutions
- Export lịch học .ics

**Agent 3: Red-Grid Proof Engine**
- Nghiệm thu sản phẩm thật (Code, SQL, CSV, PDF, ảnh)
- Cổng lưới 9 ngày Đỏ-Xanh
- Cấp Thẻ Proof-of-Work (PoW Card) có chữ ký số

**Resilience Architecture:**
- Multi-model fallback (4 models)
- In-memory cache (1h TTL, VI/EN separated)
- Concurrency limiter + graceful degradation

**Visual:** Three interconnected nodes forming a triangle, each representing an agent, with fallback chain below showing model priority.

---

## Slide 4: How It Works — User Journey

**Step 1:** Kéo-thả file (PDF/ảnh/CSV/SQL) hoặc dán JD text  
**Step 2:** AI phân tích rủi ro + sinh lộ trình học với sample solutions  
**Step 3:** Học theo thử thách hàng ngày (Red Cells 🔴)  
**Step 4:** Nộp sản phẩm → AI chấm điểm → Ô Đỏ chuyển Xanh ✅ → Nhận PoW Card

**Visual:** Flowchart showing the complete cycle from input to verified output, with premium UX effects highlighted (scanning laser, 3D tilt, glow sweep).

---

## Slide 5: Technology Stack

**Frontend:**
- Vanilla JS (no frameworks, ~150KB bundle)
- Precision Dark UI + Premium Effects
- Cursor Spotlight, Scanning Laser, 3D Tilt, Micro-interactions
- Smart i18n (VI/EN/JA/KO/ZH auto-detect)

**Backend:**
- Node.js + Express
- Serverless-ready Vercel deployment
- Resilient 3-layer architecture

**AI Engine:**
- Google Gemma 4 26B A4B IT (primary)
- Gemini 3.1 Flash Lite (speed fallback)
- Multi-model fallback chain (4 models)
- In-memory cache + concurrency limiter

**Multimodal:**
- Gemini SDK `inlineData` for image/PDF OCR
- Multi-format support (PDF, images, CSV, SQL, code)

**Visual:** Architecture diagram showing frontend, backend, AI fallback chain, and multimodal pipeline.

---

## Slide 6: Live Demo Highlights

**Demo 1: Job Radar with Multimodal**
- Upload screenshot of JD → AI OCR → Safety Score + Legal flags
- Vietnamese JD → BLLĐ 2019 citations (Điều 17, 25, 26, 62)
- English JD → International Labor Standards

**Demo 2: Skill Compiler with AI Samples**
- Generate roadmap for "Junior React Developer"
- Each challenge has AI-generated `sample_solution` (PASS-ready)
- Export learning schedule to .ics

**Demo 3: Red-Grid Proof Engine**
- Dynamic sample matching (Load Sample button)
- Submit code → AI grading with scanning laser effect
- PASS → Grid cell 🔴→✅ + PoW Card with 3D tilt + PNG download
- FAIL → Shake animation + detailed feedback

**Demo 4: Resilience Showcase**
- Health endpoint showing fallback models
- Cache hit ~10ms response
- Graceful degradation when all models busy

**Visual:** Screen recordings/GIFs of all 3 tabs in action with premium effects. Link to full video: https://www.youtube.com/watch?v=1gTD6wTyRlY

---

## Slide 7: Market Opportunity & Impact

**Target Users:**
- Sinh viên CNTT (Computer Science students)
- Fresher Developers (entry-level)
- Career Switchers (industry changers)
- International job seekers (multi-language support)

**Market Size:**
- Millions of job seekers in Vietnam + Southeast Asia
- Global tech talent market (English + Asian languages)
- Legal literacy gap across developing markets

**Revenue Model:**
- **Freemium:** Basic AI analysis free, Advanced Portfolio & Verification paid
- **B2B:** University partnerships, corporate training programs
- **Marketplace:** Verified skill proofs → job matching

**Social Impact:**
- Democratized career guidance (free access to AI analysis)
- Legal literacy education (know your rights globally)
- Skills-based hiring (shift from credentials to proven capability)

**Visual:** TAM/SAM/SOM chart showing market opportunity + impact metrics.

---

## Slide 8: The Ask & Next Steps

**What We Need:**
- Mentorship from senior engineers and legal experts
- Partnerships with universities (PTIT and others)
- Early beta testers for user feedback
- Legal expert review for multi-country frameworks

**Roadmap:**
- **Q1 2027 (DONE):** MVP with 3 core agents + resilient architecture ✅
- **Q2 2027:** Full OCR pipeline + Public Portfolio for PoW verification
- **Q3 2027:** Multi-agent orchestration + expanded legal frameworks (Japan, Korea, EU)
- **Q4 2027:** Mobile app + team collaboration features

**Closing:**  
"Stop learning in the dark. Start building with proof."  
"Built with Google Gemma 4 — open source, accessible, powerful."

**Visual:** Team photo (solo builder) + contact information + GitHub link + live demo URL + video link.

---

## Presentation Tips

### Timing
- **Total:** 8-10 minutes
- **Slide 1-3:** 2 minutes (problem + solution overview)
- **Slide 4-5:** 2 minutes (how it works + tech stack)
- **Slide 6:** 3 minutes (live demo — most important!)
- **Slide 7-8:** 2 minutes (market + ask)

### Demo Strategy
- **Start with Tab 1 (Job Radar):** Show multimodal upload + legal analysis
- **Move to Tab 2 (Skill Compiler):** Show roadmap + sample solutions
- **End with Tab 3 (Red-Grid):** Show verification + PoW Card (climax)
- **Mention resilience:** Briefly show health endpoint if time permits

### Key Messages to Emphasize
1. **Resilient architecture** — Never crashes, always returns useful analysis
2. **Smart legal framework** — Applies correct law by country automatically
3. **Multimodal AI** — Reads images, not just text
4. **Proof of work** — Verifiable skills, not just claims
5. **Premium UX** — Feels like a professional product, not a hackathon project

### Links to Share
- **Live Demo:** https://j2rift-app.vercel.app/
- **Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY
- **GitHub:** https://github.com/yuhaig06/J2Rift

---

**Built with ❤️ by Nguyễn Thiện Gia Huy | Powered by Google Gemma 4**
