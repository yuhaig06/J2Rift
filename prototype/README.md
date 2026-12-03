# Prototype & Deployment Guide — J2Rift v2.0 Flagship

## 1. Chạy dự án Local (Development Mode)

### Yêu cầu hệ thống
- Node.js v18+ 
- npm hoặc yarn
- Google AI Studio API Key (miễn phí)

### Các bước cài đặt
```bash
# 1. Di chuyển vào thư mục app
cd app

# 2. Cài đặt dependencies
npm install

# 3. Tạo file .env từ mẫu
cp .env.example .env

# 4. Điền API Key của bạn vào file .env
# Mở file .env và thay your_google_ai_studio_api_key_here bằng key thật

# 5. Khởi chạy server
npm start
```

Truy cập: `http://localhost:3000`

---

## 2. Biến môi trường (.env)

```env
# Bắt buộc: Lấy tại https://aistudio.google.com/apikey
# Key này dùng chung cho Gemini và Gemma 3 models
GEMINI_API_KEY=your_actual_key_here

# Tùy chọn: Port mặc định
PORT=3000
```

---

## 3. Tính năng mới trong v2.0 Flagship

### ✨ Zero-Friction Auto-Ingestion
- **Kéo-thả file** trực tiếp vào 3 tab (PDF, ảnh, CSV, SQL, JSON, code files)
- **Tự động trích xuất text** từ PDF và file text-based
- **Hỗ trợ file lớn** lên đến 15MB

### 📅 Instant Actionable Artifacts
- **Export .ics**: Tải lịch học tự động từ Skill Compiler roadmap
- **PoW Card PNG**: Tải Thẻ Proof-of-Work dạng ảnh để gắn LinkedIn/CV
- **Copy Card**: Sao chép nhanh thông tin PoW Card

### 🌐 Global Flagship Design
- **Song ngữ EN/VI**: Chuyển đổi ngôn ngữ tức thì trên thanh điều hướng
- **Radial Safety Gauge**: Đồng hồ đo chỉ số an toàn xoay động 0-100
- **Precision Dark UI**: Obsidian đen sâu + Glassmorphism đa lớp
- **Live Telemetry**: Hiệu ứng pulse, gradient động, chuyển trạng thái mượt mà

### 🤖 Gemma 3 Autonomous Engine
- **Model**: `gemma-3-27b-it` qua Google AI Studio SDK
- **Self-Healing JSON Parser**: Tự động sửa lỗi format JSON từ AI
- **Multi-Agent Chain**: 3 agent độc lập cho 3 trụ cột

---

## 4. Triển khai lên Vercel (Production)

### Bước 1: Chuẩn bị repo
```bash
# Đảm bảo đã push code lên GitHub fork
# Repo: https://github.com/yuhaig06/J2Rift
```

### Bước 2: Import vào Vercel
1. Vào [vercel.com](https://vercel.com) → New Project
2. Import repo `J2Rift` từ GitHub
3. **Root Directory**: `app`
4. **Framework Preset**: Other (Express)

### Bước 3: Cấu hình Environment Variables
Trong phần Settings > Environment Variables, thêm:
```
GEMINI_API_KEY=your_actual_key_here
```

### Bước 4: Deploy
- Build Command: (để trống, Vercel tự detect)
- Output Directory: (để trống)
- Install Command: `npm install`

### Bước 5: Kiểm tra
- Vercel sẽ tự động build và deploy
- URL dạng: `https://j2rift-xxx.vercel.app`
- Test cả 3 tab: Job Radar, Skill Compiler, Red-Grid Proof

---

## 5. Triển khai lên Render (Alternative)

1. Vào [render.com](https://render.com) → New Web Service
2. Kết nối GitHub repo `J2Rift`
3. **Root Directory**: `app`
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. **Environment Variables**: Thêm `GEMINI_API_KEY`

---

## 6. Docker (Self-hosted)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

Build và chạy:
```bash
docker build -t j2rift .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key j2rift
```

---

## 7. Kiểm thử API bằng cURL / Postman

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Job Radar (JSON)
```bash
curl -X POST http://localhost:3000/api/radar \
  -H "Content-Type: application/json" \
  -d '{
    "jobTitle": "Junior Developer",
    "companyName": "TechCorp",
    "jobDescription": "We offer 15 million VND salary, 10-12 hours daily, stock options, must join immediately."
  }'
```

### Job Radar (File Upload)
```bash
curl -X POST http://localhost:3000/api/radar \
  -F "jobTitle=Junior Developer" \
  -F "companyName=TechCorp" \
  -F "jobDescription=" \
  -F "file=@job-posting.pdf"
```

### Skill Compiler
```bash
curl -X POST http://localhost:3000/api/compile \
  -H "Content-Type: application/json" \
  -d '{
    "targetPosition": "Data Analyst",
    "currentSkills": ["Excel", "SQL"]
  }'
```

### Red-Grid Verify
```bash
curl -X POST http://localhost:3000/api/verify \
  -H "Content-Type: application/json" \
  -d '{
    "submissionText": "function add(a,b){return a+b}",
    "requirementPrompt": "Write a function that adds two numbers",
    "targetSkill": "Basic JavaScript"
  }'
```

### Extract Text from File
```bash
curl -X POST http://localhost:3000/api/extract-text \
  -F "file=@document.pdf"
```

---

## 8. Troubleshooting

### Lỗi "EADDRINUSE: address already in use"
- Port 3000 đang bị chiếm. Kill process hoặc đổi port trong `.env`.

### Lỗi "Cannot find module 'pdf-parse'"
- Chạy `npm install` lại trong thư mục `app/`.

### File upload không hoạt động trên Vercel
- Vercel Hobby plan giới hạn 4.5MB cho serverless functions.
- File lớn có thể bị reject. Test với file nhỏ trước.

### AI trả về JSON lỗi
- Đã có Self-Healing JSON Parser tự động sửa.
- Nếu vẫn lỗi, kiểm tra API Key và quota.

---

## 9. Performance Tips

- **Cold Start**: Vercel serverless có cold start ~1-2s. Chấp nhận được cho demo.
- **File Size**: Giới hạn 15MB để tránh timeout.
- **Caching**: Static files được Vercel CDN cache tự động.
- **API Rate**: Google AI Studio có rate limit. Demo với ít request cùng lúc.
