# J2Rift — Prototype & Deployment Guide v2.1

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
    Lang Pref,             hash-based)              (4 models)
    Grid State)                                      │
                                                    ▼
                                              Concurrency
                                              Limiter (3 slots)
```

---

## 2. Tech Stack

### Frontend
- **Vanilla JS** — Không framework, tối ưu bundle size
- **CSS Custom Properties** — Design system với dark theme
- **Premium Effects** — Cursor Spotlight, Scanning Laser, 3D Tilt, Micro-interactions
- **i18n** — VI/EN toggle + auto-detect + localStorage persistence

### Backend
- **Node.js + Express** — RESTful API
- **Multer** — File upload handling (memory storage)
- **pdf-parse** — PDF text extraction
- **@google/genai** — Google AI Studio SDK

### AI Engine
- **Primary:** `gemma-4-26b-a4b-it` (Gemma 4 26B A4B Instruction Tuned)
- **Fallback Chain:** 
  1. `gemini-3.1-flash-lite` (speed priority)
  2. `gemini-3.5-flash-lite` (speed backup)
  3. `gemma-4-26b-a4b-it` (main model)
  4. `gemma-4-31b-it` (capacity backup)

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

### Skill Compiler
```http
POST /api/compile
Content-Type: multipart/form-data

targetPosition=Junior React Developer
currentSkills=["HTML","CSS","JavaScript"]
lang=vi|en
file=<optional: jd file>
```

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

---

## 6. Resilience Architecture

### Multi-Model Fallback Chain
```
Request → gemini-3.1-flash-lite (fastest)
         ↓ fail
         gemini-3.5-flash-lite
         ↓ fail
         gemma-4-26b-a4b-it (primary)
         ↓ fail
         gemma-4-31b-it (largest)
         ↓ fail
         Smart Fallback (local heuristic)
```

### In-Memory Cache
- **TTL:** 1 hour
- **Key:** Hash of `agentType + lang + prompt + fileData`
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

### Legal Framework Switching
- **Vietnamese JD** → BLLĐ 2019 (Điều 17, 25, 26, 62)
- **English/Other** → International Labor Standards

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
File Upload → Multer (memory)
           ↓
    ┌──────┴──────┐
    │             │
Text Files    Images/PDF
    │             │
extractText   prepareFileData
    │          (base64)
    │             │
    └──────┬──────┘
           ↓
    Gemini SDK
  (text or multimodal)
```

---

## 10. Monitoring & Debugging

### Health Check
```bash
curl https://j2rift-app.vercel.app/api/health
```

### Logs
- Vercel Dashboard → Functions → Logs
- Look for: `[AI CALL]`, `[CACHE HIT]`, `[AI SUCCESS]`, `[AI FAIL]`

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

---

## 11. Performance Metrics

- **First Contentful Paint:** < 1s
- **API Response (cached):** ~10ms
- **API Response (AI):** 1-3s (flash-lite) / 3-8s (gemma)
- **Lighthouse Score:** 90+ (Performance)
- **Bundle Size:** ~150KB (no frameworks)

---

## 12. Security Considerations

- **API Key:** Stored in Vercel environment variables, never exposed to client
- **File Upload:** Multer memory storage, no disk writes
- **XSS Protection:** All user input sanitized before rendering
- **CORS:** Configured for same-origin only
- **Rate Limiting:** Concurrency limiter prevents abuse

---

## 13. Future Enhancements

### Planned Features
- [ ] Full OCR pipeline for handwritten documents
- [ ] Public Portfolio for PoW Card verification
- [ ] Multi-agent orchestration (Agent 1 → triggers Agent 2)
- [ ] Expanded legal frameworks (Japan, Korea, EU)
- [ ] Webhook notifications for study schedule
- [ ] Team collaboration features
- [ ] Mobile app (React Native)

### Technical Debt
- [ ] Add proper error boundaries
- [ ] Implement service worker for offline mode
- [ ] Add E2E tests (Playwright)
- [ ] Database for persistent PoW Cards (PostgreSQL)
- [ ] Rate limiting per IP

---

## 14. Contributing

This is a hackathon project. For questions or collaboration:
- **GitHub Issues:** https://github.com/yuhaig06/J2Rift/issues
- **Live Demo:** https://j2rift-app.vercel.app

---

**Built with ❤️ by J2Rift Team | Powered by Google Gemma 4**
