# J2Rift — AI Job Market Rift Engine

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-j2rift--app.vercel.app-38bdf8?style=for-the-badge)](https://j2rift-app.vercel.app/)
[![Demo Video](https://img.shields.io/badge/🎬_Demo_Video-6m37s-ff0000?style=for-the-badge)](https://www.youtube.com/watch?v=1gTD6wTyRlY)
[![GitHub](https://img.shields.io/badge/💻_GitHub-yuhaig06/J2Rift-181717?style=for-the-badge&logo=github)](https://github.com/yuhaig06/J2Rift)
[![Built with Gemma 4](https://img.shields.io/badge/🧠_Powered_by-Gemma_4_26B-10b981?style=for-the-badge)](https://ai.google.dev/)

> **J2Rift** là hệ thống AI Agent 3 trụ cột giúp sinh viên Công nghệ vượt qua "Bói Tách Việc" (Job Processing Gap) — thu hẹp khoảng cách từ Tân Binh đến Lập trình viên Chuyên nghiệp có sản phẩm thực tế và hợp đồng đã ký.

**Built by:** Nguyễn Thiện Gia Huy ([@yuhaig06](https://github.com/yuhaig06)) — Solo Builder, Posts and Telecommunications Institute of Technology (PTIT HCM)

**Hackathon:** 305 CodeFest Edition — December 2026 + Build with Gemma (Kaggle)

---

## 🎯 Kiến trúc 3 Agent khép kín

### Agent 1 — Job & Legal Trap Radar
Phân tích JD/Hợp đồng (hỗ trợ text, PDF, ảnh chụp `.png/.jpg/.webp` qua **Multimodal**), tính điểm **Safety Score (0–100)**, bóc tách ngôn ngữ "bánh vẽ" HR và đối chiếu trực tiếp **Bộ luật Lao động Việt Nam 2019** (Điều 17, 25, 26, 62, Luật BHXH).

**Endpoint:** `POST /api/radar`

### Agent 2 — Reverse Skill Compiler
Dịch ngược vị trí mục tiêu hoặc file JD thành bản đồ kỹ năng lõi (`Core Domain Skills`), công cụ hỗ trợ (`Supporting Tools`), thử thách thực hành theo ngày và xuất lịch học `.ics`.

**Endpoint:** `POST /api/compile`

### Agent 3 — Red-Grid Proof Engine
Nghiệm thu sản phẩm thực tế (Code, SQL, CSV, PDF, ảnh) qua cổng lưới 9 ngày Đỏ-Xanh, mở khóa ô Xanh khi đạt chuẩn và cấp **Thẻ Proof-of-Work (PoW Card)** có chữ ký số và tải ảnh `.png`.

**Endpoint:** `POST /api/verify`

---

## 🧠 Kiến trúc chịu tải 3 lớp (`app/server.js`)

### Lớp 1: Multi-Model Auto-Fallback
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

### Lớp 2: SHA-256 In-Memory Cache
- **TTL:** 1 giờ
- **Key:** Hash của `agentType + lang + prompt + fileData`
- **Tách biệt song ngữ:** VI/EN cache không đè nhau
- **Performance:** ~10ms response cho repeated requests

### Lớp 3: Concurrency Limiter + Local Heuristic Fallback
- **Max Concurrent:** 3 requests đến AI cùng lúc
- **Queue:** Request dư xếp hàng chờ 1-2s
- **Graceful Degradation:** Khi tất cả models fail → trả về phân tích heuristic cục bộ thay vì lỗi 503

---

## ✨ Tính năng Flagship v2.1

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

## 📂 Cấu trúc thư mục

```
J2Rift/
├── README.md                     # Hồ sơ kỹ thuật & Kiến trúc hệ thống
├── .gitignore                    # Git ignore rules
├── devpost/                      # Tài liệu nộp Devpost & Kaggle
├── prototype/                    # Hướng dẫn triển khai Vercel & Biến môi trường
├── presentation/                 # Dàn ý 8 slide Pitch Deck
├── demo-video/                   # Kịch bản quay video demo + YouTube link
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

## 🏆 Final Submission Checklist

- [x] **Live Production App:** https://j2rift-app.vercel.app/
- [x] **Demo Video (6m37s):** https://www.youtube.com/watch?v=1gTD6wTyRlY
- [x] **GitHub Repository:** https://github.com/yuhaig06/J2Rift (forked from starter-hackathon-project)
- [x] **3 AI Agents:** Job Radar, Skill Compiler, Red-Grid Proof Engine
- [x] **Resilient Architecture:** Multi-model fallback + cache + concurrency limiter
- [x] **Multimodal Support:** Image/PDF OCR via Gemini inlineData
- [x] **Smart i18n:** VI/EN auto-detect + multi-country legal framework
- [x] **Premium UX:** Cursor spotlight, scanning laser, 3D tilt, micro-interactions
- [x] **AI Sample Solutions:** PASS-ready code for each challenge
- [x] **File Upload:** PDF, images, CSV, SQL, code files (15MB limit)
- [x] **Export Features:** .ics calendar, PoW Card PNG, copy card
- [x] **Devpost Content:** `devpost/README.md` ready for submission
- [x] **Pitch Deck:** `presentation/README.md` 8-slide outline
- [x] **Demo Script:** `demo-video/README.md` with YouTube link
- [x] **Deployment Guide:** `prototype/README.md` complete setup docs

---

## 📄 Documentation

- **[Devpost Submission](devpost/README.md)** — Full submission content for Devpost & Kaggle
- **[Prototype Guide](prototype/README.md)** — Local setup, deployment, API docs
- **[Pitch Deck](presentation/README.md)** — 8-slide presentation outline
- **[Demo Video](demo-video/README.md)** — Video script + YouTube link + production notes

---

**Built with ❤️ by Nguyễn Thiện Gia Huy | Powered by Google Gemma 4**
