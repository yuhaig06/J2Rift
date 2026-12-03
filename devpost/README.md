# Devpost & Kaggle Submission Assets — J2Rift v2.0 Flagship

## 1. Thông tin chung dự án
- **Tên dự án:** J2Rift (AI Job Market Rift Engine)
- **Chủ đề:** Build with Google Gemma / Student Hackathon
- **URL GitHub:** `https://github.com/yuhaig06/J2Rift`
- **Demo Video:** [Link video demo 2-3 phút](https://youtu.be/placeholder)
- **Live Demo:** `https://j2rift.vercel.app` (hoặc localhost)
- **AI Model:** `gemma-3-27b-it` via Google AI Studio SDK

---

## 2. Dàn ý chi tiết mô tả trên Devpost (Copy-paste sẵn sàng)

### Inspiration
Sinh viên Công nghệ ra trường thường rơi vào "Bói Tách Việc" (Job Processing Gap) — khoảng cách khổng lồ giữa những gì được dạy trong trường (lý thuyết, bài tập mô phỏng) và những gì doanh nghiệp thực tế yêu cầu (xử lý deadline, code production, hiểu luật lao động và đàm phán lương). Chúng tôi xây dựng **J2Rift** để "xé toạc" khoảng cách này bằng AI Agent chạy trên **Google Gemma 3 27B** — open model mạnh mẽ, miễn phí, và sẵn sàng cho production.

### What it does
**J2Rift** là hệ thống AI Agent gồm 3 trụ cột khép kín, chạy trên kiến trúc "Gemma 3 Autonomous Engine":

1. **Job & Legal Trap Radar**: Phân tích tin tuyển dụng, hợp đồng thực tập, bóc tách "bánh vẽ" của HR, chấm điểm an toàn lao động (Safety Score 0-100) và cảnh báo các điều khoản vi phạm Luật Lao động. Hỗ trợ **kéo-thả file PDF/ảnh/CSV/SQL** trực tiếp.

2. **Reverse Skill Compiler**: Dịch ngược JD mục tiêu thành bản đồ lộ trình học chéo (Core Domain Skills vs. Supporting Tools) kèm bài tập thử thách thực tế theo ngày. Tự động **export file .ics** để đồng bộ Google Calendar.

3. **Red-Grid Proof Engine**: Cổng nghiệm thu nghiêm khắc theo chuẩn doanh nghiệp. Người dùng nộp sản phẩm thật (code, SQL, báo cáo, file); nếu đạt chuẩn S2, ô lưới Đỏ chuyển thành Xanh và hệ thống cấp **Thẻ Proof-of-Work (PoW Card)** có mã định danh duy nhất, tải được dạng PNG để gắn vào CV/LinkedIn.

### How we built it
- **Frontend:** Vanilla JS + Precision Dark UI (Obsidian #060609 + Glassmorphism đa lớp), Radial Gauge SVG, hiệu ứng Framer Motion-like transitions.
- **Backend:** Node.js + Express, Serverless-ready cho Vercel.
- **AI Core:** Google Gemma 3 27B (`gemma-3-27b-it`) qua `@google/genai` SDK, với **Self-Healing JSON Parser** tự động sửa lỗi format.
- **File Processing:** Multer + pdf-parse cho auto-ingestion đa định dạng.
- **State Management:** LocalStorage cho Red-Grid và PoW Cards.
- **i18n:** Song ngữ Anh-Việt tức thì cho giám khảo quốc tế.

### Challenges we ran into
- Thiết kế prompt sao cho Gemma 3 trả về JSON chuẩn xác 100% mà không bị lỗi format — giải quyết bằng Self-Healing JSON Parser.
- Xây dựng logic chấm điểm Red-Grid đủ nghiêm khắc để lọc bỏ các sản phẩm làm ẩu nhưng vẫn mang tính xây dựng cho người học.
- Tối ưu hóa file upload trên Vercel serverless (giới hạn 4.5MB) trong khi vẫn hỗ trợ file lớn local.
- Cân bằng giữa độ phức tạp UI flagship và hiệu năng render trên mobile.

### Accomplishments we're proud of
- **Gemma 3 Autonomous Engine**: 3 agent độc lập chạy trên open model Gemma 3 27B, không phụ thuộc API trả phí.
- **Zero-Friction Auto-Ingestion**: Kéo-thả file → AI tự động phân tích → kết quả trực quan, không cần copy-paste thủ công.
- **Red-Grid Proof Engine**: Hệ thống nghiệm thu khép kín từ thử thách → nộp bài → chấm điểm → mở khóa ô lưới → cấp PoW Card.
- **Global Flagship Design**: Giao diện chuẩn SaaS quốc tế với song ngữ EN/VI, radial gauges, và micro-interactions.
- **Instant Actionable Artifacts**: Export .ics và PoW Card PNG ngay trong 1 click.

### What we learned
- Cách thiết kế prompt chain cho các tác vụ phân tích pháp lý và kỹ thuật phức tạp trên open model.
- Tầm quan trọng của UX trong việc biến công cụ AI khô khan thành "hệ sinh thái học tập" truyền cảm hứng.
- Kỹ năng tích hợp file processing (PDF parsing, OCR-ready architecture) vào AI pipeline.
- Cách deploy Express app lên Vercel serverless với static file serving tối ưu.

### What's next for J2Rift
- Tích hợp OCR đầy đủ cho ảnh chụp màn hình JD/hợp đồng.
- Xây dựng hệ thống Portfolio công khai cho phép nhà tuyển dụng verify trực tiếp các PoW Card.
- Multi-agent orchestration nâng cao: Agent 1 phát hiện kỹ năng thiếu → tự động trigger Agent 2 compile roadmap.
- Tích hợp Webhook nhắc việc thông minh theo lịch trống người dùng.

---

## 3. Kaggle Build with Gemma — Specific Submission

### Problem Statement
Sinh viên CNTT cần một công cụ AI để:
1. Phân tích rủi ro trong tin tuyển dụng/hợp đồng thực tập
2. Dịch ngược JD thành lộ trình học thực chiến
3. Nghiệm thu sản phẩm thật và chứng minh năng lực

### Solution
J2Rift sử dụng **Gemma 3 27B** làm lõi AI cho cả 3 tác vụ trên, với kiến trúc multi-agent và self-healing JSON parser.

### Key Technical Highlights
- **Model**: `gemma-3-27b-it` (open model, miễn phí)
- **Prompt Engineering**: 3 system prompts chuyên biệt cho Legal Auditor, Curriculum Architect, Tech Lead Reviewer
- **JSON Reliability**: Self-healing parser xử lý mọi format AI trả về
- **File Ingestion**: Hỗ trợ PDF, CSV, SQL, code files qua drag-drop
- **Verification**: Red-Grid Proof Engine với Digital Signature PoW Card

### Demo Script (2-3 phút)
1. **0:00-0:20**: Hook — Vấn đề "Bói Tách Việc"
2. **0:20-0:45**: Giới thiệu 3 AI Agents trên Gemma 3
3. **0:45-1:15**: Demo Job Radar với file PDF JD
4. **1:15-1:45**: Demo Skill Compiler + Export .ics
5. **1:45-2:30**: Demo Red-Grid Proof Engine + PoW Card PNG
6. **2:30-3:00**: Closing — Impact & Vision
