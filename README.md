# Trang giới thiệu chính thức của J2Rift v2.0 Flagship

> **J2Rift** (tạm dịch: *L2 Công việc / Công việc Phân cấp 2*) là hệ thống AI Agent hỗ trợ sinh viên Công nghệ vượt qua "Bói Tách Việc" (Job Processing Gap) — thu hẹp khoảng cách từ Tân Binh trong Làng Công Nghệ đến vị trí Lập trình viên Chuyên nghiệp có sản phẩm thực tế và hợp đồng đã ký.

---

## 🎯 Triết lý hoạt động

Thay vì làm những bài tập mô phỏng tĩnh, **J2Rift** ép người dùng ra thực địa bằng 3 Trụ cột AI dựa trên **Google Gemma 4 26B A4B IT (`gemma-4-26b-a4b-it`)**:

1. **Job & Legal Trap Radar (`POST /api/radar`)**: Phân tích tin tuyển dụng, hợp đồng thực tập, lời mời join team, bóc tách ngôn ngữ "bánh vẽ" và luật pháp chống bóc lột TTS. Hỗ trợ **kéo-thả file PDF/ảnh/CSV/SQL** trực tiếp.

2. **Reverse Skill Compiler (`POST /api/compile`)**: Dịch ngược JD chuẩn mục tiêu thành lộ trình học chéo (Domain Skills vs. Supporting Tools) kèm bài tập thử thách thực tế theo ngày. Tự động **export file .ics** để đồng bộ lịch học.

3. **Red-Grid Proof Engine (`POST /api/verify`)**: Cổng nghiệm thu 2-pha khắc nghiệt (Red Pass -> Green Pass) đo giá trị sản phẩm thực tế đã làm. Nộp giải S2, mở khóa ô lưới màu Đỏ thành Xanh và nhận **Thẻ Proof-of-Work (PoW Card)** kèm Digital Signature, tải được dạng PNG.

---

## ✨ Tính năng Flagship v2.0

- **Zero-Friction Auto-Ingestion**: Kéo-thả file đa định dạng (PDF, ảnh, CSV, SQL, code) → AI tự động trích xuất và phân tích.
- **Self-Healing JSON Parser**: Tự động sửa lỗi format JSON từ Gemma 4, đảm bảo UI không bao giờ sập.
- **Global Flagship Design**: Precision Dark UI (Obsidian #060609), Glassmorphism đa lớp, Radial Gauge SVG, song ngữ EN/VI tức thì.
- **Instant Actionable Artifacts**: Export .ics calendar và PoW Card PNG chỉ với 1 click.
- **Vercel-Ready**: Serverless deployment với cold start tối ưu, static file CDN.

---

## 📂 Cấu trúc thư mục chuẩn

```
J2Rift/
├── README.md                     # Hồ sơ kỹ thuật & Kiến trúc hệ thống
├── .gitignore                    # Git ignore rules
├── devpost/                      # Tài liệu nộp Devpost & Kaggle
├── prototype/                    # Hướng dẫn triển khai Docker / Vercel & Biến môi trường
├── presentation/                 # Dàn ý 8 slide Pitch Deck
├── demo-video/                   # Kịch bản quay video demo 2-3 phút
└── app/                          # Mã nguồn ứng dụng Node.js + Express + Google GenAI SDK
    ├── package.json
    ├── .env.example
    ├── server.js                 # Backend Express + 3 API Routes + File Upload + ICS Generator
    ├── vercel.json               # Cấu hình Vercel Serverless
    ├── api/
    │   └── index.js              # Vercel Serverless Function entry point
    └── public/
        ├── index.html            # Giao diện Flagship 3 Tab + i18n + File Upload Zones
        ├── app.js                # Logic UI, i18n, File Upload, ICS Export, PoW Card PNG
        └── styles.css            # Design System Precision Dark + Radial Gauge + Glassmorphism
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

- **Vercel**: Import repo → Root Directory `app` → Add `GEMINI_API_KEY` env var → Deploy
- **Render**: Web Service → Root `app` → Build `npm install` → Start `npm start`
- **Docker**: `docker build -t j2rift . && docker run -p 3000:3000 -e GEMINI_API_KEY=xxx j2rift`
