# J2Rift — Prototype & Deployment Guide

**Live Demo:** https://j2rift-app.vercel.app/  
**Demo Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY  
**GitHub:** https://github.com/yuhaig06/J2Rift

---

## 1. Kiến trúc hệ thống

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Frontend      │     │   Backend        │     │   AI Engine     │
│   (Vanilla JS)  │────▶│   (Express.js)   │────▶│   (Gemma 4 +    │
│   Precision UI  │     │   Serverless     │     │   Gemini Fallback)│
└─────────────────┘     └──────────────────┘     └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
   LocalStorage           In-Memory Cache          Multi-Model
   (PoW Cards,            (1h TTL,                  Fallback Chain
    Lang Pref,             SHA-256 hash)             (4 models)
    Grid State)                                      │
                                                    ▼
                                              Concurrency
                                              Limiter (3 slots)
```

---

## 2. Tech Stack

### Frontend
- **Vanilla JS** — Không framework, tối ưu bundle size (~150KB)
- **CSS Custom Properties** — Design system với dark theme
- **Premium Effects** — Cursor Spotlight, Scanning Laser, 3D Tilt, Micro-interactions
- **i18n** — VI/EN toggle + auto-detect + localStorage persistence

### Backend
- **Node.js + Express** — RESTful API
- **Multer** — File upload handling (memory storage, 15MB limit)
- **pdf-parse** — PDF text extraction
- **@google/genai** — Google AI Studio SDK

### AI Engine
- **Primary:** `gemma-4-26b-a4b-it` (Gemma 4 26B A4B Instruction Tuned)
- **Fallback Chain:** 
  1. `gemini-3.1-flash-lite` (speed priority ~1.2s)
  2. `gemini-3.5-flash-lite` (speed backup)
  3. `gemma-4-26b-a4b-it` (main model)
  4. `gemma-4-31b-it` (capacity backup)

### Resilience Architecture
- **Multi-Model Auto-Fallback** — Tự động chuyển model khi gặp 503/429
- **SHA-256 In-Memory Cache** — 1h TTL, tách biệt VI/EN, ~10ms cached response
- **Concurrency Limiter** — Max 3 concurrent requests, queue excess
- **Graceful Degradation** — Local heuristic engine khi tất cả models fail

### Deployment
- **Vercel** — Serverless functions + static CDN
- **Environment Variables** — `GEMINI_API_KEY`

---

## 3. Local Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Google AI Studio API Key (free tier available)

### Steps

```bash
# 1. Clone repository
git clone https://github.com/yuhaig06/J2Rift.git
cd J2Rift/app

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# 4. Run development server
npm start

# 5. Open browser
# http://localhost:3000
```

### Environment Variables

```env
# Required
GEMINI_API_KEY=your_google_ai_studio_api_key

# Optional (for custom port)
PORT=3000
```

---

## 4. Vercel Deployment

### Automatic Deployment (Recommended)

1. **Import Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import `yuhaig06/J2Rift`

2. **Configure Project**
   - **Root Directory:** `app`
   - **Framework Preset:** Node.js
   - **Build Command:** `npm install`
   - **Output Directory:** `public`

3. **Environment Variables**
   - Add `GEMINI_API_KEY` with your API key
   - Select: Production, Preview, Development

4. **Deploy**
   - Click "Deploy"
   - Wait ~30 seconds
   - Get URL: `https://j2rift-app.vercel.app`

### Manual Deployment (CLI)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Link project
cd app
vercel link

# Add environment variable
vercel env add GEMINI_API_KEY

# Deploy to production
vercel --prod
```

---

## 5. API Endpoints

### Health Check
```http
GET /api/health
```
Response:
```json
{
  "status": "ok",
  "system": "J2Rift AI Engine",
  "gemmaConnected": true,
  "model": "gemini-3.1-flash-lite",
  "fallbackModels": ["gemini-3.5-flash-lite", "gemma-4-26b-a4b-it", "gemma-4-31b-it"],
  "cacheSize": 0,
  "activeRequests": 0,
  "queuedRequests": 0,
  "version": "2.1.0-resilient"
}
```

### Job Radar Analysis
```http
POST /api/radar
Content-Type: multipart/form-data

jobTitle=Junior Developer
companyName=Tech Corp
jobDescription=... (or upload file)
lang=vi|en
file=<optional: pdf/image/csv/sql>
```

**Features:**
- Multimodal support (images via `inlineData`)
- Smart legal framework (BLLĐ 2019 for VI, International Standards for EN)
- Auto language detection (VI/EN/JA/KO/ZH)
- File upload: PDF, images, CSV, SQL, code files (15MB limit)

### Skill Compiler
```http
POST /api/compile
Content-Type: multipart/form-data

targetPosition=Junior React Developer
currentSkills=["HTML","CSS","JavaScript"]
lang=vi|en
file=<optional: jd file>
```

**Features:**
- Returns `core_domain_skills`, `supporting_tools`, `skill_gap_analysis`
- Each skill has `daily_challenge` with `sample_solution` (AI-generated PASS-ready code)
- Export learning schedule to .ics

### Proof Verification
```http
POST /api/verify
Content-Type: multipart/form-data

submissionText=... (code/artifact)
requirementPrompt=... (challenge objective)
submissionTitle=...
targetSkill=...
lang=vi|en
file=<optional: submission file>
```

**Features:**
- Strict grading (PASS/FAIL with score 0-100)
- Generates Proof-of-Work Card with digital signature
- Detailed feedback for improvement
- Multimodal support (screenshots of code, reports)

### ICS Calendar Export
```http
POST /api/generate-ics
Content-Type: application/json

{
  "title": "Day 1: Build Shopping Cart",
  "description": "Implement cart logic with useReducer",
  "startDate": "2026-12-04T09:00:00Z",
  "durationDays": 1
}
```

### File Text Extraction
```http
POST /api/extract-text
Content-Type: multipart/form-data

file=<pdf/txt/csv/sql/json/code file>
```

---

## 6. Resilience Architecture

### Multi-Model Fallback Chain
```
Request → gemini-3.1-flash-lite (fastest ~1.2s)
         ↓ fail (503/429/timeout)
         gemini-3.5-flash-lite
         ↓ fail
         gemma-4-26b-a4b-it (primary)
         ↓ fail
         gemma-4-31b-it (largest)
         ↓ fail
         Smart Fallback (local heuristic engine)
```

### In-Memory Cache
- **TTL:** 1 hour
- **Key:** SHA-256 hash of `agentType + lang + prompt + fileData`
- **VI/EN Separation:** Different cache entries for different languages
- **Benefit:** ~10ms response for repeated requests

### Concurrency Limiter
- **Max Concurrent:** 3 requests to AI
- **Queue:** Excess requests wait 1-2s
- **Benefit:** Prevents API rate limit errors

### Graceful Degradation
- **All models fail** → Local heuristic engine
- **Response:** Still returns structured JSON with `source: 'fallback'`
- **User sees:** Friendly analysis, not error 503

---

## 7. Smart i18n System

### Language Detection
```javascript
// Automatic detection based on content
const detectedLang = detectLanguage(jdText);
// Returns: 'vi' | 'en' | 'ja' | 'ko' | 'zh'
```

**Detection indicators:**
- **Vietnamese:** việc, lao động, công ty, lương, thử việc, hợp đồng...
- **Japanese:** hiragana, katakana, kanji common in job postings
- **Korean:** 채용, 급여, 경력, 기술, 회사...
- **Chinese:** simplified Chinese common characters

### Legal Framework Switching
- **Vietnamese JD** → BLLĐ 2019 citations:
  - Điều 17: Cấm giữ bản chính giấy tờ, cấm đặt cọc
  - Điều 25: Thử việc tối đa 60 ngày
  - Điều 26: Lương thử việc ≥ 85%
  - Điều 62: Hợp đồng đào tạo nghề
  - Luật BHXH: Bắt buộc đóng BHXH
- 
- **English/Global JD** → International Labor Standards:
  - Fair Compensation
  - Working Hours (40-44h/week)
  - Probation (3-6 months)
  - Benefits, Non-compete, Termination

### UI Language
- **Toggle:** VI/EN buttons in header
- **Persistence:** localStorage `j2rift_lang`
- **Auto-detect:** `navigator.language` on first visit

---

## 8. Premium UX Effects

### Cursor Spotlight
- Radial gradient follows mouse cursor
- CSS variables + `requestAnimationFrame`
- 0 KB library, 60 FPS

### Scanning Laser
- Animated gradient sweep on textareas during AI processing
- Pure CSS `@keyframes`
- Applied to: JD input, submission code

### 3D Tilt Card
- PoW Card tilts based on mouse position
- CSS `perspective` + `rotateX/Y`
- GPU-accelerated transform

### Micro-interactions
- **FAIL:** Shake animation on verdict box
- **PASS:** Glow sweep on PoW Card
- **Score:** Counter animation 0 → target
- **Tabs:** Smooth translateX transitions

### Round-robin Samples
- **Radar:** 4 JD variants (High Risk → Medium → Safe → Non-compete)
- **Compiler:** 4 roles (React Dev → Backend Node → Data Analyst → UI/UX)
- **Verify:** AI-generated `sample_solution` matched to challenge

---

## 9. File Upload Support

### Supported Formats
- **Documents:** PDF, TXT, MD
- **Data:** CSV, SQL, JSON
- **Code:** JS, TS, PY, HTML, XML
- **Images:** PNG, JPG, JPEG, GIF, WEBP
- **Size Limit:** 15MB per file

### Processing Pipeline
```
File Upload → Multer (memory storage)
           ↓
    ┌──────┴──────┐
    │             │
Text Files    Images/PDF
    │             │
extractText   prepareFileData
    │          (base64 encode)
    │             │
    └──────┬──────┘
           ↓
    Gemini SDK
  (text or multimodal)
```

### Multimodal Processing
- **Images/PDF:** Converted to base64 → `inlineData` → Gemini multimodal
- **Text files:** Extracted as UTF-8 → appended to prompt
- **PDF:** pdf-parse → text extraction → appended to prompt

---

## 10. Monitoring & Debugging

### Health Check
```bash
curl https://j2rift-app.vercel.app/api/health
```

### Logs
- Vercel Dashboard → Functions → Logs
- Look for: `[AI CALL]`, `[CACHE HIT]`, `[AI SUCCESS]`, `[AI FAIL]`, `[FALLBACK]`

### Common Issues

**Issue:** 503 Service Unavailable  
**Cause:** All AI models overloaded  
**Solution:** Automatic fallback to heuristic engine (no action needed)

**Issue:** File upload fails  
**Cause:** File > 15MB or unsupported format  
**Solution:** Compress file or use supported format

**Issue:** Language not detected correctly  
**Cause:** Very short or mixed-language content  
**Solution:** Manually toggle VI/EN in header

**Issue:** Schema mismatch error  
**Cause:** AI returned unexpected JSON structure  
**Solution:** Normalizer function handles automatically

---

## 11. Performance Metrics

- **First Contentful Paint:** < 1s
- **API Response (cached):** ~10ms
- **API Response (AI):** 1-3s (flash-lite) / 3-8s (gemma)
- **Lighthouse Score:** 90+ (Performance)
- **Bundle Size:** ~150KB (no frameworks)
- **Concurrent Users:** 3 AI requests at a time (configurable)

---

## 12. Security Considerations

- **API Key:** Stored in Vercel environment variables, never exposed to client
- **File Upload:** Multer memory storage, no disk writes
- **XSS Protection:** All user input sanitized before rendering
- **CORS:** Configured for same-origin only
- **Rate Limiting:** Concurrency limiter prevents abuse
- **No Secrets in Code:** `.env` file gitignored, API keys in Vercel env vars

---

## 13. Future Enhancements

### Planned Features
- [ ] **Full OCR pipeline** — Support handwritten documents, complex layouts
- [ ] **Public Portfolio** — Allow employers to verify PoW Cards directly
- [ ] **Team collaboration** — Share learning paths, group challenges
- [ ] **Multi-agent orchestration** — Agent 1 detects skill gaps → auto-triggers Agent 2
- [ ] **Expanded legal frameworks** — Japan Labor Standards, EU directives, US FLSA
- [ ] **Webhook notifications** — Smart reminders based on calendar availability
- [ ] **Mobile app** — React Native version for on-the-go learning

### Technical Debt
- [ ] Add proper error boundaries
- [ ] Implement service worker for offline mode
- [ ] Add E2E tests (Playwright)
- [ ] Database for persistent PoW Cards (PostgreSQL)
- [ ] Rate limiting per IP
- [ ] CDN for static assets optimization

---

## 14. Contributing

This is a hackathon project. For questions or collaboration:
- **GitHub Issues:** https://github.com/yuhaig06/J2Rift/issues
- **Live Demo:** https://j2rift-app.vercel.app
- **Video Demo:** https://www.youtube.com/watch?v=1gTD6wTyRlY

---

**Built with ❤️ and ☕ by Nguyễn Thiện Gia Huy | Powered by Google Gemma 4**
