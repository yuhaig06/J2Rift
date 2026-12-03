# Devpost & Kaggle Submission Assets — J2Rift v2.1 Resilient

## 1. Thông tin chung dự án
- **Tên dự án:** J2Rift (AI Job Market Rift Engine)
- **Chủ đề:** Build with Google Gemma / Student Hackathon
- **URL GitHub:** `https://github.com/yuhaig06/J2Rift`
- **Demo Video:** [Link video demo 2-3 phút](https://youtu.be/placeholder)
- **Live Demo:** `https://j2rift-app.vercel.app`
- **AI Model:** `gemma-4-26b-a4b-it` + `gemini-3.1-flash-lite` fallback chain via Google AI Studio SDK

---

## 2. Dàn ý chi tiết mô tả trên Devpost (Copy-paste sẵn sàng)

### Inspiration
Sinh viên Công nghệ ra trường thường rơi vào "Bói Tách Việc" (Job Processing Gap) — khoảng cách khổng lồ giữa những gì được dạy trong trường (lý thuyết, bài tập mô phỏng) và những gì doanh nghiệp thực tế yêu cầu (xử lý deadline, code production, hiểu luật lao động và đàm phán lương). Chúng tôi xây dựng **J2Rift** để "xé toạc" khoảng cách này bằng AI Agent chạy trên **Google Gemma 4** — open model mạnh mẽ, miễn phí, và sẵn sàng cho production.

### What it does
**J2Rift** là hệ thống AI Agent gồm 3 trụ cột khép kín, chạy trên kiến trúc "Gemma 4 Resilient Engine":

1. **Job & Legal Trap Radar**: Phân tích tin tuyển dụng, hợp đồng thực tập, bóc tách "bánh vẽ" của HR, chấm điểm an toàn lao động (Safety Score 0-100) và cảnh báo các điều khoản vi phạm Luật Lao động Việt Nam 2019 (BLLĐ). Hỗ trợ **kéo-thả file PDF/ảnh/CSV/SQL** trực tiếp với **multimodal AI** đọc được chữ trong ảnh chụp.

2. **Reverse Skill Compiler**: Dịch ngược JD mục tiêu thành bản đồ lộ trình học chéo (Core Domain Skills vs. Supporting Tools) kèm bài tập thử thách thực tế theo ngày. Tự động **export file .ics** để đồng bộ Google Calendar. Mỗi thử thách có **sample_solution** do AI tạo sẵn đạt chuẩn PASS.

3. **Red-Grid Proof Engine**: Cổng nghiệm thu nghiêm khắc theo chuẩn doanh nghiệp. Người dùng nộp sản phẩm thật (code, SQL, báo cáo, file); nếu đạt chuẩn S2, ô lưới Đỏ chuyển thành Xanh và hệ thống cấp **Thẻ Proof-of-Work (PoW Card)** có mã định danh duy nhất, tải được dạng PNG để gắn vào CV/LinkedIn.

### How we built it
- **Frontend:** Vanilla JS + Precision Dark UI (Obsidian #060609 + Glassmorphism đa lớp), Radial Gauge SVG, hiệu ứng cao cấp: Cursor Spotlight, Scanning Laser, 3D Tilt Card, Micro-interactions.
- **Backend:** Node.js + Express, Serverless-ready cho Vercel.
- **AI Core:** Google Gemma 4 (`gemma-4-26b-a4b-it`) + fallback chain (`gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` → `gemma-4-31b-it`) qua `@google/genai` SDK.
- **Resilience:** Multi-model fallback, in-memory cache (1h TTL), concurrency limiter (3 concurrent), graceful degradation.
- **Multimodal:** Gemini SDK `inlineData` cho ảnh/PDF → AI đọc được OCR từ screenshots.
- **Smart i18n:** Tự động phát hiện ngôn ngữ input (VI/EN/JA/KO/ZH), áp dụng đúng luật lao động theo quốc gia, lưu preference vào localStorage.
- **File Processing:** Multer + pdf-parse cho auto-ingestion đa định dạng.
- **State Management:** LocalStorage cho Red-Grid, PoW Cards, và language preference.

### Challenges we ran into
- Thiết kế prompt sao cho Gemma 4 trả về JSON chuẩn xác 100% mà không bị lỗi format — giải quyết bằng Self-Healing JSON Parser + Response Normalizer.
- Xây dựng logic chấm điểm Red-Grid đủ nghiêm khắc để lọc bỏ các sản phẩm làm ẩu nhưng vẫn mang tính xây dựng cho người học.
- Tối ưu hóa file upload trên Vercel serverless (giới hạn 4.5MB) trong khi vẫn hỗ trợ file lớn local.
- Cân bằng giữa độ phức tạp UI flagship và hiệu năng render trên mobile.
- Xử lý multimodal image upload — chuyển file sang base64 `inlineData` cho Gemini SDK.
- Schema mismatch giữa AI output (camelCase) và frontend expectation (snake_case) — giải quyết bằng normalizer function.

### Accomplishments we're proud of
- **Gemma 4 Resilient Engine**: 3 agent độc lập chạy trên open model Gemma 4 + Gemini fallback, không phụ thuộc API trả phí.
- **Zero-Friction Auto-Ingestion**: Kéo-thả file → AI tự động phân tích (kể cả ảnh chụp) → kết quả trực quan.
- **Red-Grid Proof Engine**: Hệ thống nghiệm thu khép kín từ thử thách → nộp bài → chấm điểm → mở khóa ô lưới → cấp PoW Card.
- **Smart Legal Framework**: Tự động áp dụng BLLĐ 2019 cho JD tiếng Việt, International Labor Standards cho JD tiếng Anh/quốc tế.
- **Global Flagship Design**: Giao diện chuẩn SaaS quốc tế với song ngữ EN/VI, radial gauges, premium animations.
- **Instant Actionable Artifacts**: Export .ics, PoW Card PNG, và AI-generated sample solutions.

### What we learned
- Cách thiết kế prompt chain cho các tác vụ phân tích pháp lý và kỹ thuật phức tạp trên open model.
- Tầm quan trọng của UX trong việc biến công cụ AI khô khan thành "hệ sinh thái học tập" truyền cảm hứng.
- Kỹ năng tích hợp file processing (PDF parsing, multimodal OCR) vào AI pipeline.
- Cách deploy Express app lên Vercel serverless với static file serving tối ưu.
- Best practices cho resilient API design: fallback chains, caching, graceful degradation.

### What's next for J2Rift
- Tích hợp OCR đầy đủ cho ảnh chụp màn hình JD/hợp đồng (đã có multimodal foundation).
- Xây dựng hệ thống Portfolio công khai cho phép nhà tuyển dụng verify trực tiếp các PoW Card.
- Multi-agent orchestration nâng cao: Agent 1 phát hiện kỹ năng thiếu → tự động trigger Agent 2 compile roadmap.
- Tích hợp Webhook nhắc việc thông minh theo lịch trống người dùng.
- Mở rộng legal framework cho thêm quốc gia (Nhật, Hàn, EU labor laws).

---

## 3. Kaggle Build with Gemma — Specific Submission

### Problem Statement
Sinh viên CNTT cần một công cụ AI để:
1. Phân tích rủi ro trong tin tuyển dụng/hợp đồng thực tập
2. Dịch ngược JD thành lộ trình học thực chiến
3. Nghiệm thu sản phẩm thật và chứng minh năng lực

### Solution
J2Rift sử dụng **Gemma 4 26B A4B IT** làm lõi AI chính, với **Gemini 3.1 Flash Lite** làm fallback tốc độ cao, cho cả 3 tác vụ trên. Kiến trúc multi-agent + resilient fallback chain + smart i18n.

### Key Technical Highlights
- **Model**: `gemma-4-26b-a4b-it` (primary) + `gemini-3.1-flash-lite` (speed fallback)
- **Resilience**: Multi-model fallback, in-memory cache, concurrency limiter
- **Multimodal**: Gemini SDK `inlineData` cho ảnh/PDF OCR
- **Smart i18n**: Auto-detect language, multi-country legal framework
- **Prompt Engineering**: 3 system prompts chuyên biệt cho Legal Auditor, Curriculum Architect, Tech Lead Reviewer
- **JSON Reliability**: Self-healing parser + response normalizer
- **File Ingestion**: Hỗ trợ PDF, CSV, SQL, code files, images qua drag-drop
- **Verification**: Red-Grid Proof Engine với Digital Signature PoW Card

### Demo Script (2-3 phút)
1. **0:00-0:20**: Hook — Vấn đề "Bói Tách Việc"
2. **0:20-0:45**: Giới thiệu 3 AI Agents trên Gemma 4 + Resilient Engine
3. **0:45-1:15**: Demo Job Radar với file PDF/ảnh JD + Smart Legal Framework
4. **1:15-1:45**: Demo Skill Compiler + AI sample solutions + Export .ics
5. **1:45-2:30**: Demo Red-Grid Proof Engine + PoW Card PNG + premium effects
6. **2:30-3:00**: Closing — Impact & Vision + Resilience architecture
