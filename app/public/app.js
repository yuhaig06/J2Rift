// J2Rift Frontend Application Controller v2.0

let currentTab = 'radar';
let selectedChallengeDay = 1;
let currentChallengeList = [];
let currentLanguage = localStorage.getItem('j2rift_lang') || 
  (navigator.language?.startsWith('vi') ? 'vi' : 'en');
let selectedFiles = {
  radar: null,
  compile: null,
  verify: null
};

// ==================== I18N TRANSLATIONS ====================
const translations = {
  vi: {
    'tagline': 'AI Job Market Rift Engine',
    'nav.radar': 'Job Radar',
    'nav.compile': 'Skill Compiler',
    'nav.verify': 'Red-Grid Proof',
    'radar.badge': 'AGENT 1 • JOB & LEGAL TRAP RADAR',
    'radar.title': 'Phân Tích Rủi Ro Tuyển Dụng & Pháp Lý',
    'radar.desc': 'Dán tin tuyển dụng, hợp đồng thực tập hoặc JD bất kỳ. AI tự động bóc tách "bánh vẽ", điểm số an toàn lao động (Safety Score) và các điều khoản vi phạm luật.',
    'radar.safety': 'SAFETY',
    'radar.awaiting': 'AWAITING SCAN',
    'radar.inputTitle': '📋 Dán Nội Dung Tin Tuyển Dụng / Hợp Đồng',
    'radar.jobTitle': 'Vị trí ứng tuyển (Target Role)',
    'radar.jobTitlePh': 'Ví dụ: Junior Frontend Developer...',
    'radar.company': 'Tên công ty / Đơn vị tuyển dụng',
    'radar.companyPh': 'Ví dụ: Tech Startup XYZ...',
    'radar.jdText': 'Nội dung JD / Hợp đồng thực tập',
    'radar.jdPh': 'Dán toàn bộ nội dung tin tuyển dụng...',
    'radar.uploadText': 'Kéo thả file PDF, ảnh, CSV, SQL vào đây',
    'radar.uploadSub': 'hoặc click để chọn file (tối đa 15MB)',
    'radar.scanBtn': '🚀 Quét Pháp Lý & Điểm Rủi Ro',
    'radar.emptyTitle': 'Chưa có dữ liệu quét',
    'radar.emptyDesc': 'Nhập JD và nhấn nút Scan để kích hoạt Job & Legal Trap Radar.',
    'radar.flagsTitle': '⚠️ Cảnh Báo Bóc Lột & Pháp Lý',
    'radar.jargonTitle': '🔍 Giải Mã "Bánh Vẽ" & Ngôn Ngữ HR',
    'radar.questionsTitle': '❓ Câu Hỏi Phản Biện Cho Ứng Viên',
    'radar.copyQuestions': '📋 Copy All',
    'radar.sampleBtn': '✨ Điền mẫu thử',
    'compile.badge': 'AGENT 2 • REVERSE SKILL COMPILER',
    'compile.title': 'Biên Dịch Nghịch Lộ Trình Kỹ Năng Thực Chiến',
    'compile.desc': 'Từ vị trí mục tiêu trên thị trường lao động, AI trích xuất cốt lõi kỹ năng nghiệp vụ (Domain Skills) và công cụ hỗ trợ (Supporting Tools) kèm bài tập thử thách theo ngày.',
    'compile.coreSkills': 'Core Skills',
    'compile.tools': 'Pro Tools',
    'compile.weeks': 'Weeks to MVP',
    'compile.inputTitle': '🧬 Nhập Mục Tiêu Nghề Nghiệp',
    'compile.target': 'Vị trí mục tiêu (Target Job Title)',
    'compile.targetPh': 'Ví dụ: Junior BI Analyst...',
    'compile.skills': 'Kỹ năng hiện có của bạn (Existing Skills)',
    'compile.skillsPh': 'Phân cách bằng dấu phẩy...',
    'compile.uploadText': 'Kéo thả JD file vào đây (tùy chọn)',
    'compile.uploadSub': 'AI sẽ phân tích JD để cá nhân hóa lộ trình',
    'compile.compileBtn': '⚡ Dịch Ngược Lộ Trình Học',
    'compile.emptyTitle': 'Sẵn sàng biên dịch',
    'compile.emptyDesc': 'Nhập vị trí mục tiêu để xem bản đồ kỹ năng thực chiến được AI tối ưu hóa.',
    'compile.gapTitle': '📌 Phân Tích Lỗ Hổng Kỹ Năng',
    'compile.skillsTitle': '🔥 Core Domain Skills',
    'compile.toolsTitle': '🛠️ Supporting Tools',
    'compile.exportICS': '📅 Export .ics',
    'compile.sampleBtn': '✨ Điền mẫu thử',
    'verify.badge': 'AGENT 3 • RED-GRID PROOF ENGINE',
    'verify.title': 'Nghiệm Thu Nghiêm Khắc & Cổng Lưới Đỏ - Xanh',
    'verify.desc': 'Nộp sản phẩm thực tế (Code, Bảng số liệu, Báo cáo, Ảnh chụp) cho thử thách hôm nay. Nghiệm thu đạt S2 mở khóa ô lưới Đỏ thành Xanh và cấp Thẻ Proof-of-Work (PoW Card) kèm Digital Signature.',
    'verify.powCards': 'PoW Cards Earned',
    'verify.gridTitle': '🎯 Daily Challenge Grid',
    'verify.gridSub': 'Ô Đỏ Chói: Chờ nghiệm thu • Ô Xanh Lục: Đã thông qua chuẩn Enterprise',
    'verify.resetGrid': '↺ Reset Grid',
    'verify.submissionLabel': 'Gửi bài làm thực tế (Code, SQL, JSON, Report...) vào ô dưới đây',
    'verify.submissionPh': '// Dán code hoặc sản phẩm thực tế của bạn tại đây...',
    'verify.uploadText': 'Kéo thả file bài làm vào đây',
    'verify.uploadSub': 'Hỗ trợ code, SQL, CSV, PDF, ảnh chụp',
    'verify.submitBtn': '⚡ Nộp & Nghiệm Thu Red-Grid',
    'verify.emptyTitle': 'Chọn một thử thách từ Lưới Kỷ Luật',
    'verify.emptyDesc': 'Nhấp vào ô màu Đỏ trên bảng bên trái để bắt đầu xây dựng sản phẩm và nhận Thẻ Proof-of-Work.',
    'verify.copyCard': '📋 Copy',
    'verify.downloadCard': '🖼️ PNG',
    'verify.sampleBtn': '✨ Điền mẫu thử'
  },
  en: {
    'tagline': 'AI Job Market Rift Engine',
    'nav.radar': 'Job Radar',
    'nav.compile': 'Skill Compiler',
    'nav.verify': 'Red-Grid Proof',
    'radar.badge': 'AGENT 1 • JOB & LEGAL TRAP RADAR',
    'radar.title': 'Job Risk & Legal Analysis',
    'radar.desc': 'Paste any job posting, internship contract, or JD. AI automatically decodes "hype language", calculates Safety Score, and flags labor law violations.',
    'radar.safety': 'SAFETY',
    'radar.awaiting': 'AWAITING SCAN',
    'radar.inputTitle': '📋 Paste Job Posting / Contract Content',
    'radar.jobTitle': 'Target Role',
    'radar.jobTitlePh': 'e.g. Junior Frontend Developer...',
    'radar.company': 'Company Name',
    'radar.companyPh': 'e.g. Tech Startup XYZ...',
    'radar.jdText': 'JD / Internship Contract Content',
    'radar.jdPh': 'Paste the full job description or contract here...',
    'radar.uploadText': 'Drag & drop PDF, image, CSV, SQL files here',
    'radar.uploadSub': 'or click to browse (max 15MB)',
    'radar.scanBtn': '🚀 Scan Legal & Risk Score',
    'radar.emptyTitle': 'No scan data yet',
    'radar.emptyDesc': 'Enter JD and click Scan to activate Job & Legal Trap Radar.',
    'radar.flagsTitle': '⚠️ Exploitation & Legal Warnings',
    'radar.jargonTitle': '🔍 Decoded "Hype" & HR Language',
    'radar.questionsTitle': '❓ Questions to Challenge HR',
    'radar.copyQuestions': '📋 Copy All',
    'radar.sampleBtn': '✨ Load Sample',
    'compile.badge': 'AGENT 2 • REVERSE SKILL COMPILER',
    'compile.title': 'Reverse-Engineer Your Skill Roadmap',
    'compile.desc': 'From target job market position, AI extracts core domain skills and supporting tools with daily real-world challenges.',
    'compile.coreSkills': 'Core Skills',
    'compile.tools': 'Pro Tools',
    'compile.weeks': 'Weeks to MVP',
    'compile.inputTitle': '🧬 Enter Target Career',
    'compile.target': 'Target Job Title',
    'compile.targetPh': 'e.g. Junior BI Analyst...',
    'compile.skills': 'Your Existing Skills',
    'compile.skillsPh': 'Comma-separated...',
    'compile.uploadText': 'Drag & drop JD file here (optional)',
    'compile.uploadSub': 'AI will analyze JD to personalize roadmap',
    'compile.compileBtn': '⚡ Reverse-Engineer Roadmap',
    'compile.emptyTitle': 'Ready to compile',
    'compile.emptyDesc': 'Enter target position to see AI-optimized real-world skill map.',
    'compile.gapTitle': '📌 Skill Gap Analysis',
    'compile.skillsTitle': '🔥 Core Domain Skills',
    'compile.toolsTitle': '🛠️ Supporting Tools',
    'compile.exportICS': '📅 Export .ics',
    'compile.sampleBtn': '✨ Load Sample',
    'verify.badge': 'AGENT 3 • RED-GRID PROOF ENGINE',
    'verify.title': 'Rigorous Verification & Red-Green Grid Gate',
    'verify.desc': 'Submit real artifacts (Code, Data, Reports, Screenshots) for today\'s challenge. Pass S2 to unlock Red grid cells to Green and earn a Proof-of-Work Card with Digital Signature.',
    'verify.powCards': 'PoW Cards Earned',
    'verify.gridTitle': '🎯 Daily Challenge Grid',
    'verify.gridSub': 'Red Cells: Pending • Green Cells: Enterprise Verified',
    'verify.resetGrid': '↺ Reset Grid',
    'verify.submissionLabel': 'Submit real artifact (Code, SQL, JSON, Report...) below',
    'verify.submissionPh': '// Paste your code or real product here...',
    'verify.uploadText': 'Drag & drop submission file here',
    'verify.uploadSub': 'Supports code, SQL, CSV, PDF, screenshots',
    'verify.submitBtn': '⚡ Submit & Verify Red-Grid',
    'verify.emptyTitle': 'Select a challenge from the Grid',
    'verify.emptyDesc': 'Click a Red cell on the left to start building your product and earn a Proof-of-Work Card.',
    'verify.copyCard': '📋 Copy',
    'verify.downloadCard': '🖼️ PNG',
    'verify.sampleBtn': '✨ Load Sample'
  }
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initGrid();
  checkHealth();
  initFileUploads();
  applyLanguage(currentLanguage);
  initCursorSpotlight();
  initTiltEffect();
});

// ==================== CURSOR SPOTLIGHT ====================
function initCursorSpotlight() {
  const spotlight = document.createElement('div');
  spotlight.className = 'cursor-spotlight';
  document.body.appendChild(spotlight);

  let rafId = null;
  document.addEventListener('mousemove', (e) => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
      document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
      rafId = null;
    });
  });
}

// ==================== 3D TILT EFFECT ====================
function initTiltEffect() {
  const powCard = document.getElementById('pow-card');
  if (!powCard) return;

  powCard.addEventListener('mousemove', (e) => {
    const rect = powCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    powCard.style.setProperty('--tilt-x', rotateX + 'deg');
    powCard.style.setProperty('--tilt-y', rotateY + 'deg');
    powCard.classList.add('tilt-active');
  });

  powCard.addEventListener('mouseleave', () => {
    powCard.classList.remove('tilt-active');
    powCard.style.setProperty('--tilt-x', '0deg');
    powCard.style.setProperty('--tilt-y', '0deg');
  });
}

// ==================== SCANNING EFFECT ====================
function startScanning(elementId) {
  const el = document.getElementById(elementId);
  if (el) el.classList.add('scanning-active');
}

function stopScanning(elementId) {
  const el = document.getElementById(elementId);
  if (el) el.classList.remove('scanning-active');
}

// ==================== MICRO-INTERACTIONS ====================
function triggerShake(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 500);
  }
}

function triggerGlow(elementId) {
  const el = document.getElementById(elementId);
  if (el) {
    el.classList.add('glow-sweep');
    setTimeout(() => el.classList.remove('glow-sweep'), 1000);
  }
}

function animateCounter(elementId, targetValue) {
  const el = document.getElementById(elementId);
  if (!el) return;
  
  el.classList.add('counter-animate');
  let current = 0;
  const increment = targetValue / 30;
  const timer = setInterval(() => {
    current += increment;
    if (current >= targetValue) {
      el.textContent = targetValue;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 30);
}

async function checkHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    const statusEl = document.getElementById('ai-status-text');
    
    if (data.gemmaConnected) {
      // Extract model family and version for display
      const modelName = data.model || 'gemma-4';
      const modelDisplay = modelName.includes('gemma-4') ? 'Gemma 4' : 
                          modelName.includes('gemma-3') ? 'Gemma 3' : 
                          modelName.includes('gemini') ? 'Gemini' : 'AI Engine';
      statusEl.textContent = `${modelDisplay}: ONLINE`;
      statusEl.title = `Model: ${modelName} | v${data.version || '2.1.0'}`;
    } else {
      statusEl.textContent = 'AI Simulation: ACTIVE';
      statusEl.title = 'Offline mode - using heuristic fallback';
    }
  } catch (e) {
    console.error('Health check failed:', e);
    document.getElementById('ai-status-text').textContent = 'AI Engine: OFFLINE';
  }
}

// ==================== LANGUAGE TOGGLE ====================
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('j2rift_lang', lang);
  applyLanguage(lang);
  
  // Update toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.textContent.trim() === lang.toUpperCase()) {
      btn.classList.add('active');
    }
  });

  showToast(lang === 'vi' ? 'Đã chuyển sang Tiếng Việt' : 'Switched to English', 'info');
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.vi;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) {
      el.placeholder = t[key];
    }
  });
}

// ==================== TAB SWITCHING ====================
function switchTab(tabId) {
  if (currentTab === tabId) return;
  
  const currentContent = document.getElementById(`tab-${currentTab}`);
  const newContent = document.getElementById(`tab-${tabId}`);
  
  // Animate out current tab
  if (currentContent) {
    currentContent.classList.add('leaving');
    setTimeout(() => {
      currentContent.classList.remove('active', 'leaving');
    }, 150);
  }
  
  // Update nav pills
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  const navBtn = document.getElementById(`nav-${tabId}`);
  if (navBtn) navBtn.classList.add('active');
  
  currentTab = tabId;
  
  // Animate in new tab
  if (newContent) {
    newContent.classList.add('active');
  }
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(60px)';
    toast.style.transition = 'all 0.35s ease';
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}

// ==================== FILE UPLOAD HANDLING ====================
function initFileUploads() {
  // Radar upload
  setupUploadZone('radar-upload-zone', 'radar-file-input', 'radar-file-name', 'radar');
  // Compile upload
  setupUploadZone('compile-upload-zone', 'compile-file-input', 'compile-file-name', 'compile');
  // Verify upload
  setupUploadZone('verify-upload-zone', 'verify-file-input', 'verify-file-name', 'verify');
}

function setupUploadZone(zoneId, inputId, displayId, type) {
  const zone = document.getElementById(zoneId);
  const input = document.getElementById(inputId);
  const display = document.getElementById(displayId);

  if (!zone || !input || !display) return;

  zone.addEventListener('click', () => input.click());

  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('dragover');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('dragover');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0], type, display);
    }
  });

  input.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFileSelect(e.target.files[0], type, display);
    }
  });
}

function handleFileSelect(file, type, display) {
  const maxSize = 15 * 1024 * 1024; // 15MB
  if (file.size > maxSize) {
    showToast('File quá lớn (tối đa 15MB)', 'error');
    return;
  }

  selectedFiles[type] = file;
  display.innerHTML = `
    <span class="file-info">📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)</span>
    <button class="btn-remove-file" onclick="removeFile('${type}', event)">✕</button>
  `;
  display.classList.remove('hidden');
  showToast(`Đã chọn file: ${file.name}`, 'success');
}

function removeFile(type, event, silent = false) {
  if (event) event.stopPropagation();
  
  // Clear file from state
  selectedFiles[type] = null;
  
  // Reset file input value
  const inputMap = {
    radar: 'radar-file-input',
    compile: 'compile-file-input',
    verify: 'verify-file-input'
  };
  const displayMap = {
    radar: 'radar-file-name',
    compile: 'compile-file-name',
    verify: 'verify-file-name'
  };
  
  const input = document.getElementById(inputMap[type]);
  const display = document.getElementById(displayMap[type]);
  
  if (input) input.value = '';
  if (display) {
    display.classList.add('hidden');
    display.textContent = '';
  }
  
  if (!silent) {
    showToast(currentLanguage === 'vi' ? 'Đã gỡ tệp đính kèm' : 'File removed', 'info');
  }
}

// ==================== SAMPLE DATA FILLERS (ROUND-ROBIN) ====================
const RADAR_SAMPLES = [
  {
    role: 'Junior Frontend Developer',
    company: 'RiftTech Labs',
    jd: `Junior Frontend Developer - RiftTech Labs

We are looking for a Junior Frontend Developer to join our fast-paced startup team.

Requirements:
- 1-2 years experience with React, JavaScript, HTML/CSS
- Must be available to work 10-12 hours per day, 6 days a week
- Willingness to learn quickly in a high-pressure environment
- Must provide original degree/certificates and a refundable deposit of 2,000,000 VND for training

Benefits:
- Competitive salary (negotiable based on performance)
- Opportunity to work with cutting-edge technologies
- Flexible working hours (when project demands)
- Stock options after probation period

Note: Probation period is 3 months. During this time, you will receive 70% of the official salary.
You must bring all original documents to the office on your first day.`
  },
  {
    role: 'Marketing Intern',
    company: 'SkyMedia Agency',
    jd: `Marketing Intern - SkyMedia Agency

Join our dynamic marketing team! We're looking for a passionate Marketing Intern.

Requirements:
- Currently pursuing Marketing or related field
- Excellent communication skills in Vietnamese and English
- Available for unpaid internship (we offer exposure and portfolio)
- Willing to work overtime without compensation during campaigns
- Must achieve 150% of monthly KPI targets to be considered for hire
- Bring original student ID and transcripts

Perks:
- "Unlimited learning opportunities"
- "Flexible schedule" (must be available for client meetings anytime)
- Certificate of completion after 3 months

Note: This is an unpaid position. Top performers may be considered for paid roles.`
  },
  {
    role: 'Backend Node.js Developer',
    company: 'FinTech VN',
    jd: `Backend Node.js Developer - FinTech VN

We are hiring a Backend Node.js Developer for our core banking platform.

Requirements:
- 2+ years experience with Node.js, Express, PostgreSQL
- Experience with RESTful API design and microservices
- Familiarity with Docker and AWS deployment
- Strong problem-solving skills

Benefits:
- Competitive salary: 15-20M VND/month (negotiable)
- 13th month salary + annual bonus
- Health insurance and social insurance (full coverage)
- 12 days annual leave + public holidays
- Remote work 2 days/week
- Professional development budget 5M VND/year
- Modern office in District 1, HCMC

Probation: 2 months with full salary and benefits.`
  },
  {
    role: 'Data Analyst Intern',
    company: 'DataCorp Analytics',
    jd: `Data Analyst Intern - DataCorp Analytics

We're looking for a Data Analyst Intern to join our analytics team.

Requirements:
- Familiarity with SQL, Excel, Python basics
- Strong analytical thinking
- Available full-time during internship (3 months)

Compensation:
- Monthly stipend: 3,000,000 VND
- Performance bonus based on project delivery
- Free meals and transportation allowance

Note: Must sign non-compete agreement for 12 months after internship.
All work products belong to the company.`
  }
];

let radarSampleIdx = 0;

function fillRadarSample() {
  const sample = RADAR_SAMPLES[radarSampleIdx];
  radarSampleIdx = (radarSampleIdx + 1) % RADAR_SAMPLES.length;

  document.getElementById('radar-job-title').value = sample.role;
  document.getElementById('radar-company').value = sample.company;
  document.getElementById('radar-jd-text').value = sample.jd;
  showToast(currentLanguage === 'vi' ? `Đã điền mẫu Radar ${radarSampleIdx}/${RADAR_SAMPLES.length}!` : `Radar sample ${radarSampleIdx}/${RADAR_SAMPLES.length} loaded!`, 'info');
}

const COMPILE_SAMPLES = [
  { target: 'Junior React / Web Developer', skills: 'HTML, CSS, JavaScript' },
  { target: 'Junior Backend Node.js Developer', skills: 'JavaScript, Express basics' },
  { target: 'Junior Data Analyst', skills: 'SQL, Excel, Python basics' },
  { target: 'Junior UI/UX Designer', skills: 'Figma, HTML, CSS' }
];

let compileSampleIdx = 0;

function fillCompileSample() {
  const sample = COMPILE_SAMPLES[compileSampleIdx];
  compileSampleIdx = (compileSampleIdx + 1) % COMPILE_SAMPLES.length;

  document.getElementById('compile-target').value = sample.target;
  document.getElementById('compile-skills').value = sample.skills;
  showToast(currentLanguage === 'vi' ? `Đã điền mẫu Compiler ${compileSampleIdx}/${COMPILE_SAMPLES.length}!` : `Compiler sample ${compileSampleIdx}/${COMPILE_SAMPLES.length} loaded!`, 'info');
}

function fillVerifySample() {
  // Select first challenge if none selected
  const noSelection = document.getElementById('no-challenge-selected');
  if (noSelection && !noSelection.classList.contains('hidden')) {
    const firstCell = document.querySelector('.grid-cell');
    if (firstCell) firstCell.click();
  }

  // Get current challenge info
  const challenge = currentChallengeList[selectedChallengeDay - 1] || {};
  const challengeTitle = (challenge.daily_challenge?.title || challenge.title || '').toLowerCase();
  const challengeObj = (challenge.daily_challenge?.objective || '').toLowerCase();

  // Priority 1: Use sample_solution from AI-generated challenge if available
  const aiSample = challenge.daily_challenge?.sample_solution || challenge.daily_challenge?.sampleSolution;
  if (aiSample && aiSample.length > 50) {
    document.getElementById('submission-code').value = aiSample;
    showToast(currentLanguage === 'vi' ? 'Đã điền code mẫu AI tạo cho đề bài này!' : 'AI-generated sample code loaded for this challenge!', 'info');
    return;
  }

  let sampleCode = '';

  // Priority 2: Dynamic sample based on challenge keywords (fallback)
  if (challengeTitle.includes('reducer') || challengeTitle.includes('giỏ hàng') || challengeTitle.includes('cart') || challengeObj.includes('reducer')) {
    sampleCode = `import React, { useReducer } from 'react';

const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === action.payload.id ? { ...i, quantity: action.payload.qty } : i))
          .filter((i) => i.quantity > 0),
      };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
    default:
      return state;
  }
}

export default function ShoppingCart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <div>
      <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: { id: 1, name: 'Laptop', price: 1500 } })}>
        Add Item
      </button>
      <ul>
        {state.items.map((item) => (
          <li key={item.id}>
            {item.name} - Qty: {item.quantity}
            <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.quantity + 1 } })}>+</button>
            <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`;
  } else if (challengeTitle.includes('login') || challengeTitle.includes('form') || challengeTitle.includes('validation')) {
    sampleCode = `import React, { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!/\\S+@\\S+\\.\\S+/.test(email)) errs.email = 'Invalid email format';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Min 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Login:', { email, password });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      <button type="submit">Login</button>
    </form>
  );
}`;
  } else if (challengeTitle.includes('api') || challengeTitle.includes('fetch') || challengeTitle.includes('async') || challengeTitle.includes('dashboard')) {
    sampleCode = `import React, { useState, useEffect } from 'react';

export default function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Task Dashboard</h1>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <strong>{task.title}</strong> - {task.completed ? 'Done' : 'Pending'}
          </li>
        ))}
      </ul>
    </div>
  );
}`;
  } else if (challengeTitle.includes('state') || challengeTitle.includes('global') || challengeTitle.includes('context')) {
    sampleCode = `import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <CartContext.Provider value={{ items, addItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

// Usage in component:
// const { items, addItem } = useCart();`;
  } else {
    // Generic React component sample
    sampleCode = `import React, { useState } from 'react';

export default function ${challenge.title?.replace(/\s+/g, '') || 'Challenge'}Component() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Daily Challenge Implementation</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(c => c - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`;
  }

  document.getElementById('submission-code').value = sampleCode;
  showToast(currentLanguage === 'vi' ? 'Đã điền code mẫu phù hợp với đề bài!' : 'Sample code matched to challenge loaded!', 'info');
}

// ==================== AGENT 1: JOB & LEGAL TRAP RADAR ====================
async function runJobRadar() {
  const jobTitle = document.getElementById('radar-job-title').value.trim() || 'Junior Developer';
  const companyName = document.getElementById('radar-company').value.trim() || 'Unknown Corp';
  const jobDescription = document.getElementById('radar-jd-text').value.trim();
  const file = selectedFiles.radar;

  if (!jobDescription && !file) {
    showToast(currentLanguage === 'vi' ? 'Vui lòng dán nội dung hoặc tải file trước khi quét.' : 'Please paste content or upload a file before scanning.', 'error');
    return;
  }

  const spinner = document.getElementById('radar-spinner');
  const btn = document.getElementById('btn-radar-scan');
  const jdTextarea = document.getElementById('radar-jd-text');
  spinner.classList.remove('hidden');
  btn.disabled = true;
  startScanning('radar-jd-text');

  try {
    const formData = new FormData();
    formData.append('jobTitle', jobTitle);
    formData.append('companyName', companyName);
    formData.append('jobDescription', jobDescription);
    formData.append('lang', currentLanguage);
    if (file) {
      formData.append('file', file);
    }

    const res = await fetch('/api/radar', {
      method: 'POST',
      body: formData
    });

    const result = await res.json();
    renderRadarResults(result.data);
    showToast(currentLanguage === 'vi' ? 'Phân tích Job & Legal Trap Radar hoàn tất!' : 'Job & Legal Trap Radar analysis complete!', 'success');
  } catch (error) {
    console.error('Radar error:', error);
    showToast('Error: ' + error.message, 'error');
  } finally {
    spinner.classList.add('hidden');
    btn.disabled = false;
    stopScanning('radar-jd-text');
  }
}

function renderRadarResults(data) {
  const score = data.safety_score || 50;
  const riskLevel = data.risk_level || 'Medium';

  // Update Radial Gauge with animation
  const gaugeFill = document.getElementById('gauge-fill');
  const scoreEl = document.getElementById('circle-score');
  const riskPill = document.getElementById('risk-pill');

  // Animate counter
  animateCounter('circle-score', score);
  riskPill.textContent = `RISK: ${riskLevel.toUpperCase()}`;

  // Calculate circumference (2 * PI * 50 = 314.16)
  const circumference = 314.16;
  const offset = circumference - (score / 100) * circumference;
  gaugeFill.style.strokeDashoffset = offset;

  // Dynamic color based on score
  if (score >= 80) {
    gaugeFill.style.stroke = '#10b981';
    gaugeFill.style.filter = 'drop-shadow(0 0 8px #10b981)';
    riskPill.style.background = 'rgba(16, 185, 129, 0.15)';
    riskPill.style.color = '#34d399';
    riskPill.style.borderColor = 'rgba(16, 185, 129, 0.35)';
  } else if (score >= 50) {
    gaugeFill.style.stroke = '#f59e0b';
    gaugeFill.style.filter = 'drop-shadow(0 0 8px #f59e0b)';
    riskPill.style.background = 'rgba(245, 158, 11, 0.15)';
    riskPill.style.color = '#fbbf24';
    riskPill.style.borderColor = 'rgba(245, 158, 11, 0.35)';
  } else {
    gaugeFill.style.stroke = '#ef4444';
    gaugeFill.style.filter = 'drop-shadow(0 0 8px #ef4444)';
    riskPill.style.background = 'rgba(220, 38, 38, 0.15)';
    riskPill.style.color = '#f87171';
    riskPill.style.borderColor = 'rgba(220, 38, 38, 0.35)';
  }

  // Show result container
  document.getElementById('radar-empty-state').classList.add('hidden');
  document.getElementById('radar-result-content').classList.remove('hidden');

  // Render Flags
  const flagsList = document.getElementById('radar-flags-list');
  flagsList.innerHTML = '';
  (data.legal_and_exploitation_flags || []).forEach(flag => {
    const div = document.createElement('div');
    div.className = 'flag-item';
    div.innerHTML = `
      <div class="flag-header">
        <span class="flag-title">${flag.flag || 'Legal Warning'}</span>
        <span class="flag-severity">${flag.severity || 'MED'}</span>
      </div>
      <div class="flag-desc">${flag.explanation || ''}</div>
      <div class="flag-desc" style="margin-top: 5px; color: #34d399;">🛡️ ${currentLanguage === 'vi' ? 'Quyền lợi' : 'Right'}: ${flag.legal_right || ''}</div>
    `;
    flagsList.appendChild(div);
  });

  // Render Jargon
  const jargonList = document.getElementById('radar-jargon-list');
  jargonList.innerHTML = '';
  (data.decoded_jargon || []).forEach(item => {
    const div = document.createElement('div');
    div.className = 'jargon-item';
    div.innerHTML = `
      <div class="jargon-term">"${item.term || ''}"</div>
      <div class="jargon-truth">💡 ${currentLanguage === 'vi' ? 'Sự thật' : 'Truth'}: ${item.truth || ''}</div>
    `;
    jargonList.appendChild(div);
  });

  // Render HR Questions
  const questionsList = document.getElementById('radar-questions-list');
  questionsList.innerHTML = '';
  (data.hr_questions || []).forEach(q => {
    const li = document.createElement('li');
    li.textContent = q;
    questionsList.appendChild(li);
  });
}

function copyHRQuestions() {
  const questions = Array.from(document.querySelectorAll('#radar-questions-list li')).map(li => li.textContent);
  const text = questions.join('\n');
  navigator.clipboard.writeText(text).then(() => {
    showToast(currentLanguage === 'vi' ? 'Đã sao chép câu hỏi HR!' : 'HR questions copied!', 'success');
  });
}

// ==================== AGENT 2: REVERSE SKILL COMPILER ====================
async function runSkillCompiler() {
  const targetPosition = document.getElementById('compile-target').value.trim();
  const currentSkills = document.getElementById('compile-skills').value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const file = selectedFiles.compile;

  // Validation: require either target position or file
  if (!targetPosition && !file) {
    showToast(currentLanguage === 'vi' 
      ? 'Vui lòng nhập vị trí mục tiêu hoặc tải lên file JD.' 
      : 'Please enter target position or upload JD file.', 'error');
    return;
  }

  const spinner = document.getElementById('compile-spinner');
  const btn = document.getElementById('btn-compile-skill');
  spinner.classList.remove('hidden');
  btn.disabled = true;
  startScanning('compile-target');

  try {
    const formData = new FormData();
    formData.append('targetPosition', targetPosition || 'Junior Developer');
    formData.append('currentSkills', JSON.stringify(currentSkills));
    formData.append('lang', currentLanguage);
    if (file) {
      formData.append('file', file);
    }

    const res = await fetch('/api/compile', {
      method: 'POST',
      body: formData
    });

    const result = await res.json();
    renderCompilerResults(result.data);
    showToast(currentLanguage === 'vi' ? 'Đã biên dịch lộ trình kỹ năng thành công!' : 'Skill roadmap compiled successfully!', 'success');
  } catch (error) {
    console.error('Compiler error:', error);
    showToast('Error: ' + error.message, 'error');
  } finally {
    spinner.classList.add('hidden');
    stopScanning('compile-target');
    btn.disabled = false;
  }
}

function renderCompilerResults(data) {
  // Defensive parsing: handle both snake_case and camelCase
  const coreSkills = data?.core_domain_skills || data?.coreDomainSkills || [];
  const tools = data?.supporting_tools || data?.supportingTools || [];

  // Update metrics
  document.getElementById('skill-count').textContent = coreSkills.length;
  document.getElementById('tool-count').textContent = tools.length;

  const weeksStr = data?.estimated_weeks_to_mvp || data?.estimatedWeeksToMvp || '4-6 Weeks';
  const weeksNum = parseInt(weeksStr) || 4;
  document.getElementById('weeks-count').textContent = weeksNum;

  // Show result container
  document.getElementById('compile-empty-state').classList.add('hidden');
  document.getElementById('compile-result-content').classList.remove('hidden');

  // Skill Gap
  document.getElementById('skill-gap-text').textContent = data?.skill_gap_analysis || data?.skillGapAnalysis || 'No gap analysis available.';

  // Populate Challenge Grid for Tab 3
  currentChallengeList = coreSkills;
  initGrid();

  // Render Core Skills Roadmap
  const roadmapList = document.getElementById('skills-roadmap-list');
  roadmapList.innerHTML = '';

  coreSkills.forEach((skill, index) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <div class="skill-card-header">
        <span class="skill-title">${index + 1}. ${skill?.title || skill?.name || 'Skill'}</span>
        <span class="skill-priority">${skill?.priority || 'P0'}</span>
      </div>
      <div class="skill-desc">${skill?.why_critical || skill?.description || ''}</div>
      <div class="skill-challenge">
        <span class="challenge-tag">DAY ${index + 1} ${currentLanguage === 'vi' ? 'CHALLENGE' : 'CHALLENGE'}</span>
        <strong>${skill?.daily_challenge?.title || skill?.dailyChallenge?.title || 'Challenge'}</strong><br>
        <span style="font-size: 0.82rem; color: var(--text-muted);">${skill?.daily_challenge?.objective || skill?.dailyChallenge?.objective || ''}</span>
      </div>
    `;
    roadmapList.appendChild(card);
  });

  // Render Supporting Tools
  const toolsGrid = document.getElementById('tools-grid-list');
  toolsGrid.innerHTML = '';

  tools.forEach(tool => {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.innerHTML = `
      <div class="tool-name">${tool?.tool_name || tool?.name || 'Tool'}</div>
      <div class="tool-purpose">${tool?.purpose || tool?.description || ''}</div>
      <div class="tool-tip">💡 ${tool?.pro_tips || tool?.tips || ''}</div>
    `;
    toolsGrid.appendChild(card);
  });
}

// ==================== ICS EXPORT ====================
async function exportICS() {
  if (currentChallengeList.length === 0) {
    showToast(currentLanguage === 'vi' ? 'Chưa có lộ trình để export. Hãy chạy Skill Compiler trước.' : 'No roadmap to export. Run Skill Compiler first.', 'error');
    return;
  }

  try {
    const skills = currentChallengeList.slice(0, 7); // Up to 7 days
    const today = new Date();

    // Generate ICS content for multiple events
    let icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//J2Rift//AI Learning Calendar//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    skills.forEach((skill, index) => {
      const start = new Date(today);
      start.setDate(start.getDate() + index);
      const end = new Date(start);
      end.setHours(end.getHours() + 2);

      const formatDate = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const title = `J2Rift Day ${index + 1}: ${skill.title || 'Challenge'}`;
      const desc = skill.daily_challenge?.objective || 'Complete the daily challenge.';

      icsContent.push(
        'BEGIN:VEVENT',
        `UID:${Date.now()}-${index}@j2rift.ai`,
        `DTSTAMP:${formatDate(new Date())}`,
        `DTSTART:${formatDate(start)}`,
        `DTEND:${formatDate(end)}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${desc}`,
        'END:VEVENT'
      );
    });

    icsContent.push('END:VCALENDAR');

    const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'j2rift-learning-schedule.ics';
    a.click();
    URL.revokeObjectURL(url);

    showToast(currentLanguage === 'vi' ? 'Đã tải file lịch học .ics!' : 'Learning schedule .ics downloaded!', 'success');
  } catch (error) {
    console.error('ICS export error:', error);
    showToast('Error exporting ICS: ' + error.message, 'error');
  }
}

// ==================== TAB 3: RED-GRID PROOF ENGINE ====================
function initGrid() {
  const grid = document.getElementById('discipline-grid');
  grid.innerHTML = '';

  // If no compiled skills yet, use default 3x3 daily challenges
  const challenges = currentChallengeList.length > 0 ? currentChallengeList : [
    { title: 'Frontend Architecture', daily_challenge: { title: 'Day 1: Build Login Form', objective: 'Build a responsive login form with validation.' } },
    { title: 'API Integration', daily_challenge: { title: 'Day 2: Async Data Fetch', objective: 'Fetch user data from a public API.' } },
    { title: 'State Management', daily_challenge: { title: 'Day 3: Global Cart State', objective: 'Implement a global cart state.' } },
    { title: 'Database Design', daily_challenge: { title: 'Day 4: Schema Design', objective: 'Design a schema for a blog platform.' } },
    { title: 'Testing', daily_challenge: { title: 'Day 5: Unit Tests', objective: 'Write 3 unit tests for your functions.' } },
    { title: 'Deployment', daily_challenge: { title: 'Day 6: Deploy to Vercel', objective: 'Deploy your project to Vercel/Netlify.' } },
    { title: 'Performance', daily_challenge: { title: 'Day 7: Lighthouse Audit', objective: 'Achieve 90+ Lighthouse score.' } },
    { title: 'Security', daily_challenge: { title: 'Day 8: Auth Flow', objective: 'Implement JWT authentication flow.' } },
    { title: 'Documentation', daily_challenge: { title: 'Day 9: README & Docs', objective: 'Write comprehensive README.' } }
  ];

  // Take up to 9 challenges for the grid
  const gridChallenges = challenges.slice(0, 9);

  gridChallenges.forEach((challenge, index) => {
    const day = index + 1;
    const cell = document.createElement('div');
    cell.className = 'grid-cell red';
    cell.id = `cell-${day}`;
    cell.onclick = () => selectChallenge(day, challenge);
    cell.innerHTML = `
      <span class="cell-icon">🔴</span>
      <span class="cell-day">DAY ${day}</span>
    `;
    grid.appendChild(cell);
  });

  // Update PoW counter
  updatePowCounter();
}

function selectChallenge(day, challenge) {
  const cell = document.getElementById(`cell-${day}`);
  if (cell.classList.contains('green')) {
    showToast(currentLanguage === 'vi' ? `Ngày ${day} đã được nghiệm thu! Ô lưới đã chuyển sang màu Xanh.` : `Day ${day} already verified! Grid cell is Green.`, 'info');
    return;
  }

  selectedChallengeDay = day;
  currentChallengeList[day - 1] = challenge;

  // Highlight selected cell
  document.querySelectorAll('.grid-cell').forEach(c => {
    c.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    c.style.boxShadow = 'none';
  });
  cell.style.borderColor = 'var(--cyan-accent)';
  cell.style.boxShadow = '0 0 18px rgba(56, 189, 248, 0.35)';

  // Show challenge details
  document.getElementById('no-challenge-selected').classList.add('hidden');
  document.getElementById('selected-challenge-view').classList.remove('hidden');
  document.getElementById('verdict-card-container').classList.add('hidden');

  document.getElementById('sel-challenge-day').textContent = `DAY ${day}`;
  document.getElementById('sel-challenge-title').textContent = challenge.daily_challenge?.title || challenge.title || `Challenge ${day}`;
  document.getElementById('sel-challenge-obj').textContent = challenge.daily_challenge?.objective || 'Complete the daily challenge with real artifacts.';

  // Clear submission
  document.getElementById('submission-code').value = '';
  removeFile('verify', null, true);
}

async function submitProofOfWork() {
  const submissionText = document.getElementById('submission-code').value.trim();
  const file = selectedFiles.verify;

  if (!submissionText && !file) {
    showToast(currentLanguage === 'vi' ? 'Vui lòng nhập nội dung hoặc tải file bài làm trước khi nghiệm thu.' : 'Please enter content or upload submission file before verification.', 'error');
    return;
  }

  const challenge = currentChallengeList[selectedChallengeDay - 1] || {};
  const targetSkill = challenge.title || `Day ${selectedChallengeDay} Challenge`;
  const requirementPrompt = challenge.daily_challenge?.objective || 'Meet enterprise production standards.';
  const submissionTitle = `Day ${selectedChallengeDay}: ${challenge.daily_challenge?.title || 'Submission'}`;

  const spinner = document.getElementById('submit-spinner');
  const btn = document.getElementById('btn-submit-proof');
  const submissionTextarea = document.getElementById('submission-code');
  spinner.classList.remove('hidden');
  btn.disabled = true;
  startScanning('submission-code');

  try {
    const formData = new FormData();
    formData.append('submissionText', submissionText);
    formData.append('requirementPrompt', requirementPrompt);
    formData.append('submissionTitle', submissionTitle);
    formData.append('targetSkill', targetSkill);
    formData.append('lang', currentLanguage);
    if (file) {
      formData.append('file', file);
    }

    const res = await fetch('/api/verify', {
      method: 'POST',
      body: formData
    });

    const result = await res.json();
    renderVerdictAndPow(result.data, targetSkill);
  } catch (error) {
    console.error('Verify error:', error);
    showToast('Error: ' + error.message, 'error');
  } finally {
    spinner.classList.add('hidden');
    btn.disabled = false;
    stopScanning('submission-code');
  }
}

function renderVerdictAndPow(data, skillName) {
  const passed = data.passed;
  const score = data.score || 0;
  const grade = data.grade || (passed ? 'PASS' : 'FAIL');

  // Show verdict box
  document.getElementById('verdict-card-container').classList.remove('hidden');
  const verdictBox = document.getElementById('verdict-box');
  verdictBox.className = 'verdict-box';

  const statusEl = document.getElementById('verdict-status');
  statusEl.textContent = grade;
  statusEl.className = `verdict-status ${passed ? 'pass' : 'fail'}`;

  const scoreEl = document.getElementById('verdict-score');
  scoreEl.textContent = `${score}/100`;
  scoreEl.style.color = passed ? '#34d399' : '#f87171';

  document.getElementById('verdict-summary').textContent = data.verdict_summary || '';
  document.getElementById('verdict-feedback').textContent = `💡 ${currentLanguage === 'vi' ? 'Phản hồi' : 'Feedback'}: ${data.feedback || 'No feedback provided.'}`;

  if (passed) {
    // Unlock Grid Cell: Red -> Green with glow effect
    unlockGridCell(selectedChallengeDay, score);
    triggerGlow('pow-card');

    // Show PoW Card
    document.getElementById('pow-card').classList.remove('hidden');
    document.getElementById('pow-id-text').textContent = data.proof_id || `J2RIFT-PoW-${Date.now().toString().slice(-6)}`;
    document.getElementById('pow-skill-text').textContent = skillName;
    document.getElementById('pow-date-text').textContent = new Date().toLocaleDateString(currentLanguage === 'vi' ? 'vi-VN' : 'en-US');

    // Save to LocalStorage
    savePowCard(data, skillName, selectedChallengeDay);

    showToast(currentLanguage === 'vi' ? `🎉 Nghiệm thu ĐẠT! Ô lưới Ngày ${selectedChallengeDay} đã chuyển sang màu Xanh!` : `🎉 Verification PASSED! Day ${selectedChallengeDay} grid cell is now Green!`, 'success');
  } else {
    // Keep Red Cell with shake effect
    document.getElementById('pow-card').classList.add('hidden');
    triggerShake('verdict-box');
    showToast(currentLanguage === 'vi' ? `❌ Chưa đạt chuẩn (${score}/100). Hãy xem feedback và thử lại!` : `❌ Not passed (${score}/100). Check feedback and try again!`, 'error');
  }
}

function unlockGridCell(day, score) {
  const cell = document.getElementById(`cell-${day}`);
  if (cell) {
    cell.className = 'grid-cell green';
    cell.onclick = null;
    cell.innerHTML = `
      <span class="cell-icon">✅</span>
      <span class="cell-day">DAY ${day}</span>
      <span class="cell-score">${score} PTS</span>
    `;
  }
  updatePowCounter();
}

function updatePowCounter() {
  const greenCells = document.querySelectorAll('.grid-cell.green').length;
  document.getElementById('total-pow-count').textContent = greenCells;
}

function savePowCard(data, skillName, day) {
  const cards = JSON.parse(localStorage.getItem('j2rift_pow_cards') || '[]');
  cards.push({
    proof_id: data.proof_id,
    skill: skillName,
    day: day,
    score: data.score,
    date: new Date().toISOString(),
    badge: data.earned_badge
  });
  localStorage.setItem('j2rift_pow_cards', JSON.stringify(cards));
}

function copyPowCard() {
  const proofId = document.getElementById('pow-id-text').textContent;
  const skill = document.getElementById('pow-skill-text').textContent;
  const date = document.getElementById('pow-date-text').textContent;
  const text = `🏆 J2RIFT PROOF-OF-WORK CARD\nID: ${proofId}\nSkill: ${skill}\nDate: ${date}\nStatus: VERIFIED BY AI ENGINE`;

  navigator.clipboard.writeText(text).then(() => {
    showToast(currentLanguage === 'vi' ? 'Đã sao chép Thẻ Proof-of-Work!' : 'Proof-of-Work card copied!', 'success');
  });
}

function downloadPowCard() {
  const proofId = document.getElementById('pow-id-text').textContent;
  const skill = document.getElementById('pow-skill-text').textContent;
  const date = document.getElementById('pow-date-text').textContent;

  // Create canvas for PoW card image
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, 600, 300);
  gradient.addColorStop(0, '#0a0f1a');
  gradient.addColorStop(1, '#1a2332');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 600, 300);

  // Top border
  ctx.fillStyle = '#10b981';
  ctx.fillRect(0, 0, 600, 6);

  // Header
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('J2RIFT PROOF-OF-WORK', 30, 50);

  // Status badge
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('VERIFIED', 480, 50);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, 70);
  ctx.lineTo(570, 70);
  ctx.stroke();

  // Content
  ctx.fillStyle = '#f3f4f6';
  ctx.font = '14px monospace';
  ctx.fillText(`ID: ${proofId}`, 30, 110);
  ctx.fillText(`Skill: ${skill}`, 30, 140);
  ctx.fillText(`Date: ${date}`, 30, 170);

  // Footer
  ctx.fillStyle = '#6b7280';
  ctx.font = '12px monospace';
  ctx.fillText('[ DIGITAL SIGNATURE LOCKED ]', 30, 260);

  // Download
  const link = document.createElement('a');
  link.download = `j2rift-pow-${proofId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();

  showToast(currentLanguage === 'vi' ? 'Đã tải Thẻ Proof-of-Work dạng PNG!' : 'Proof-of-Work card downloaded as PNG!', 'success');
}

function resetGrid() {
  if (confirm(currentLanguage === 'vi' ? 'Bạn có chắc muốn reset toàn bộ Lưới Kỷ Luật về màu Đỏ?' : 'Are you sure you want to reset the entire Discipline Grid to Red?')) {
    // Clear all state
    localStorage.removeItem('j2rift_pow_cards');
    selectedChallengeDay = 1;
    selectedFiles.verify = null;
    
    // Reset file input
    const verifyInput = document.getElementById('verify-file-input');
    const verifyDisplay = document.getElementById('verify-file-name');
    if (verifyInput) verifyInput.value = '';
    if (verifyDisplay) {
      verifyDisplay.classList.add('hidden');
      verifyDisplay.textContent = '';
    }
    
    // Clear submission textarea
    document.getElementById('submission-code').value = '';
    
    // Reinitialize grid with default challenges
    initGrid();
    
    // Hide challenge view, show empty state
    document.getElementById('selected-challenge-view').classList.add('hidden');
    document.getElementById('no-challenge-selected').classList.remove('hidden');
    document.getElementById('verdict-card-container').classList.add('hidden');
    
    showToast(currentLanguage === 'vi' ? 'Đã reset Lưới Kỷ Luật về trạng thái ban đầu.' : 'Discipline Grid reset to initial state.', 'info');
  }
}
