# J2Rift — AI Job Market Rift Engine v2.1 Resilient

> **J2Rift** là hệ thống AI Agent 3 trụ cột giúp sinh viên Công nghệ vượt qua "Bói Tách Việc" (Job Processing Gap) — thu hẹp khoảng cách từ Tân Binh đến Lập trình viên Chuyên nghiệp có sản phẩm thực tế và hợp đồng đã ký. Powered by **Google Gemma 4** với kiến trúc Resilient Multi-Model.

**Live Demo:** https://j2rift-app.vercel.app

---

## 🎯 Triết lý hoạt động

Thay vì làm những bài tập mô phỏng tĩnh, **J2Rift** ép người dùng ra thực địa bằng 3 Trụ cột AI:

1. **Job & Legal Trap Radar (`POST /api/radar`)**: Phân tích tin tuyển dụng, hợp đồng thực tập, bóc tách ngôn ngữ "bánh vẽ" và luật pháp chống bóc lột. **Smart Legal Framework**: tự động áp dụng BLLĐ 2019 cho JD tiếng Việt, International Labor Standards cho JD quốc tế. Hỗ trợ **multimodal** đọc chữ trong ảnh chụp.

2. **Reverse Skill Compiler (`POST /api/compile`)**: Dịch ngược JD chuẩn mục tiêu thành lộ trình học chéo (Domain Skills vs. Supporting Tools) kèm bài tập thử thách thực tế theo ngày. Mỗi thử thách có **AI-generated sample_solution** đạt chuẩn PASS. Tự động **export file .ics**.

3. **Red-Grid Proof Engine (`POST /api/verify`)**: Cổng nghiệm thu 2-pha khắc nghiệt. Nộp giải S2, mở khóa ô lưới Đỏ thành Xanh và nhận **Thẻ Proof-of-Work (PoW Card)** kèm Digital Signature, tải được dạng PNG.

---

## ✨ Tính năng Flagship v2.1

### 🧠 AI Engine — Resilient Multi-Model
- **Primary:** `gemma-4-26b-a4b-it` (Gemma 4 26B A4B Instruction Tuned)
- **Fallback Chain:** `gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` → `gemma-4-31b-it`
- **In-Memory Cache:** 1h TTL, hash-based, ~10ms response
- **Concurrency Limiter:** 3 concurrent requests, queue excess
- **Graceful Degradation:** Local heuristic engine khi tất cả models fail

### 🌍 Smart i18n & Legal Framework
- **Auto-detect language:** VI/EN/JA/KO/ZH từ nội dung input
- **Multi-country legal:** BLLĐ 2019 (VN) vs International Labor Standards (global)
- **localStorage persistence:** Giữ ngôn ngữ UI qua F5
- **Auto-detect browser:** `navigator.language` cho first visit

### 📸 Multimodal AI
- **Image OCR:** Upload .png/.jpg/.webp → Gemini SDK `inlineData` đọc chữ trong ảnh
- **PDF parsing:** pdf-parse cho text extraction
- **Multi-format:** PDF, CSV, SQL, JSON, code files, images
- **15MB limit:** Multer memory storage

### 🎨 Premium UX Effects
- **Cursor Spotlight:** Radial gradient theo con trỏ chuột
- **Scanning Laser:** Tia quét ngang textarea khi AI xử lý
- **3D Tilt Card:** PoW Card nghiêng theo mouse position
- **Micro-interactions:** Shake on FAIL, Glow on PASS, Counter animation
- **Tab Transitions:** Smooth translateX với cubic-bezier
- **Round-robin Samples:** 4 JD variants cho Radar, 4 roles cho Compiler

### 📊 Instant Actionable Artifacts
- **Export .ics:** Tải lịch học tự động từ Skill Compiler
- **PoW Card PNG:** Tải Thẻ Proof-of-Work dạng ảnh
- **AI Sample Solutions:** Code mẫu đạt chuẩn PASS cho mỗi challenge
- **Copy Card:** Sao chép nhanh thông tin PoW Card

---

## 📂 Cấu trúc thư mục chuẩn

```
J2Rift/
├── README.md                     # Hồ sơ kỹ thuật & Kiến trúc hệ thống
├── .gitignore                    # Git ignore rules
├── devpost/                      # Tài liệu nộp Devpost & Kaggle
├── prototype/                    # Hướng dẫn triển khai Vercel & Biến môi trường
├── presentation/                 # Dàn ý 8 slide Pitch Deck
├── demo-video/                   # Kịch bản quay video demo 2-3 phút
└── app/                          # Mã nguồn ứng dụng Node.js + Express + Google GenAI SDK
    ├── package.json
    ├── .env.example
    ├── server.js                 # Backend Express + 3 API Routes + Resilient Engine
    ├── vercel.json               # Cấu hình Vercel Serverless
    ├── api/
    │   └── index.js              # Vercel Serverless Function entry point
    └── public/
        ├── index.html            # Giao diện Flagship 3 Tab + i18n + File Upload
        ├── app.js                # Logic UI, i18n, Premium Effects, ICS Export, PoW Card
        └── styles.css            # Design System Precision Dark + Premium Animations
```

---

## 🚀 Quick Start

```bash
cd app
npm install
cp .env.example .env
# Điền GEMINI_API_KEY từ https://aistudio.google.com/apikey
npm start
```

Truy cập: `http://localhost:3000`

---

## 🔗 Deployment

- **Vercel (Production):** https://j2rift-app.vercel.app
- **Manual Deploy:** Import repo → Root Directory `app` → Add `GEMINI_API_KEY` env var → Deploy
- **Docker:** `docker build -t j2rift . && docker run -p 3000:3000 -e GEMINI_API_KEY=xxx j2rift`

---

## 📊 API Endpoints

| Endpoint | Method | Mô tả |
|---|---|---|
| `/api/health` | GET | Health check + model status + cache stats |
| `/api/radar` | POST | Job & Legal Trap Radar analysis |
| `/api/compile` | POST | Reverse Skill Compiler roadmap |
| `/api/verify` | POST | Red-Grid Proof Engine verification |
| `/api/generate-ics` | POST | ICS calendar export |
| `/api/extract-text` | POST | File text extraction utility |

---

## 🏆 Hackathon Submission

- **Event:** 305 CodeFest Edition December 2026 + Build with Gemma (Kaggle)
- **GitHub Fork:** https://github.com/yuhaig06/J2Rift (forked from HACKUNIVERSITYWORLDWIDE/starter-hackathon-project)
- **Devpost:** [Link submission]
- **Video Demo:** [Link video 2-3 phút]

---

**Built with ❤️ by J2Rift Team | Powered by Google Gemma 4**
