export type Lang = 'vi' | 'en';
export type ProjectCategory = 'ai-data' | 'web-app';
export type ProjectFilter = 'all' | ProjectCategory;

export interface BilingualText {
  vi: string;
  en: string;
}

export interface QuickFact {
  label: BilingualText;
  value: BilingualText;
  detail: BilingualText;
}

export interface ProjectItem {
  id: string;
  title: BilingualText;
  year: string;
  role?: BilingualText;
  category: ProjectCategory;
  summary: BilingualText;
  problem?: BilingualText;
  solution?: BilingualText;
  outcome?: BilingualText;
  highlight?: BilingualText;
  previewImage?: string;
  architectureSpecs?: {
    label: BilingualText;
    value: string;
  }[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ActivityItem {
  period: string;
  title: BilingualText;
  role: BilingualText;
  detail: BilingualText;
}

export interface CertificateGroup {
  year: string;
  items: string[];
}

export interface SkillGroup {
  label: BilingualText;
  core: string[];
  supporting: string[];
}

export const PROFILE = {
  name: 'Nguyễn Thiện Đức',
  role: {
    vi: 'Ứng viên Thực tập AI & Kỹ thuật Dữ liệu',
    en: 'AI & Data Engineering Intern Candidate',
  },
  summary: {
    vi: 'Sinh viên Công nghệ Thông tin, chuyên ngành Trí tuệ Nhân tạo tại Trường Đại học Văn Lang (2023–2027, GPA 3.2/4.0). Tập trung xây dựng mô hình thị giác máy tính, pipeline xử lý dữ liệu và ứng dụng web triển khai thực tế, sẵn sàng cho vị trí thực tập AI / Data Engineer.',
    en: 'Information Technology student specializing in Artificial Intelligence at Van Lang University (2023–2027, GPA 3.2/4.0). I build computer vision models, data pipelines, and deployed web applications, seeking an AI or Data Engineering internship.',
  },
  email: 'nthienduc5@gmail.com',
  githubUrl: 'https://github.com/Duc-bug',
  linkedinUrl: 'https://www.linkedin.com/in/thienduc07/',
  facebookUrl: 'https://www.facebook.com/RgB341/',
  cvUrl: 'https://drive.google.com/drive/folders/1USDsGAV1EJP0krmkUm2NBHNnD9_WBYcU?usp=sharing',
};

export const QUICK_FACTS: QuickFact[] = [
  {
    label: {
      vi: 'Trạng thái',
      en: 'Availability',
    },
    value: {
      vi: 'Sẵn sàng thực tập',
      en: 'Open to Internships',
    },
    detail: {
      vi: 'AI & Data Engineering',
      en: 'AI & Data Engineering',
    },
  },
  {
    label: {
      vi: 'Học vấn',
      en: 'Education',
    },
    value: {
      vi: 'Đại học Văn Lang',
      en: 'Van Lang University',
    },
    detail: {
      vi: '2023–2027, GPA 3.2/4.0',
      en: '2023–2027, GPA 3.2/4.0',
    },
  },
  {
    label: {
      vi: 'Hiệu năng mô hình',
      en: 'ML Benchmark',
    },
    value: {
      vi: '88,17% Top-1',
      en: '88.17% Top-1',
    },
    detail: {
      vi: 'BioLens (3.570 loài)',
      en: 'BioLens (3,570 species)',
    },
  },
  {
    label: {
      vi: 'Triển khai thực tế',
      en: 'Production',
    },
    value: {
      vi: '2 ứng dụng đang chạy',
      en: '2 live deployments',
    },
    detail: {
      vi: 'VLU Lab, GoldSA',
      en: 'VLU Lab, GoldSA',
    },
  },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'biolens',
    title: {
      vi: 'BioLens Vietnam',
      en: 'BioLens Vietnam',
    },
    year: '2026',
    role: {
      vi: 'Đồ án Học máy & Ứng dụng',
      en: 'Machine Learning Capstone',
    },
    category: 'ai-data',
    summary: {
      vi: 'Hệ thống nhận diện hình ảnh và tra cứu 3.570 loài thực vật, nấm dược liệu Việt Nam trên bộ dữ liệu VietMediSpecies2026.',
      en: 'Image-based recognition and lookup system for 3,570 Vietnamese medicinal plant and fungi species on VietMediSpecies2026.',
    },
    problem: {
      vi: 'Bộ dữ liệu 310.647 ảnh thực địa có 24,92% ảnh trùng góc chụp dễ gây rò rỉ dữ liệu, cùng ảnh ngoài miền (OOD) và phân bố loài mất cân bằng mạnh.',
      en: 'The 310,647 field images contained 24.92% near-duplicate angles risking train/test leakage, alongside out-of-distribution inputs and heavy long-tail class imbalance.',
    },
    solution: {
      vi: 'Gom cụm Union-Find (cosine ≥\u00A00,95) tách 253.260 cụm độc lập, trích đặc trưng BioCLIP 2 (ViT-L/14, 768 chiều) với 2-view TTA, huấn luyện đầu phân loại dư BioCLIP2TaxonomicClassifier (Logit Adjustment, Mixup, EMA; 25,4\u00A0MB) và bộ lọc OOD 3 tầng.',
      en: 'Clustered 253,260 independent groups via Union-Find (cosine ≥\u00A00.95), extracted 768-dim BioCLIP 2 (ViT-L/14) features with 2-view TTA, trained residual BioCLIP2TaxonomicClassifier (Logit Adjustment, Mixup, EMA; 25.4\u00A0MB), and added a 3-tier OOD filter.',
    },
    outcome: {
      vi: 'Đạt 88,17% Top-1 (96,23% Top-5, 81,74% Macro-F1) trên tập Test tách cụm độc lập gồm 37.788 ảnh / 3.570 loài — tăng +7,93 điểm % so với zero-shot (80,24%), 0 cặp trùng rò rỉ.',
      en: 'Reached 88.17% Top-1 (96.23% Top-5, 81.74% Macro-F1) on the cluster-isolated test split of 37,788 images across 3,570 species — +7.93 pts over zero-shot (80.24%) with zero leakage.',
    },
    previewImage:
      '/previews/biolens.webp',
    stack: ['Python', 'PyTorch', 'BioCLIP 2', 'Computer Vision'],
    repoUrl: 'https://github.com/Duc-bug/BioLens',
  },
  {
    id: 'trustlens',
    title: {
      vi: 'TrustLens VN',
      en: 'TrustLens VN',
    },
    year: '2026',
    role: {
      vi: 'Xây dựng Pipeline & Web App',
      en: 'ML Pipeline & Web App',
    },
    category: 'ai-data',
    summary: {
      vi: 'Ứng dụng web lọc bình luận seeding và tính lại điểm đánh giá thực tế cho sản phẩm trên Shopee Việt Nam.',
      en: 'Web tool for detecting fake (seeding) reviews and recalculating authentic product star ratings on Shopee Vietnam.',
    },
    problem: {
      vi: 'Điểm sao hiển thị thường bị sai lệch bởi bình luận seeding khó nhận biết bằng mắt thường, đồng thời API giới hạn số lượng đánh giá có thể tải về.',
      en: 'Displayed product ratings are skewed by fake (seeding) reviews, while API pagination caps limit how many reviews can be fetched.',
    },
    solution: {
      vi: 'Bù tỷ lệ phân bố sao khi chạm ngưỡng API, trích xuất 20 đặc trưng văn bản tiếng Việt, thời gian đăng và hành vi mua để phân loại bằng TabPFN v2.',
      en: 'Compensated API star-distribution caps and extracted 20 Vietnamese text, timestamp, and purchase-behavior features classified with TabPFN v2.',
    },
    outcome: {
      vi: 'Đạt 92,19% F1 và 98,51% ROC-AUC trên tập kiểm thử 1.353 mẫu (từ 5.409 đánh giá Shopee, vượt Random Forest 89,88% F1; đặc trưng thời gian & hành vi tăng +20,49% F1), hoàn thiện giao diện Next.js cùng API Swagger.',
      en: 'Achieved 92.19% F1 and 98.51% ROC-AUC on a 1,353-review holdout split (5,409 Shopee reviews; beating Random Forest at 89.88% F1, with temporal & behavioral features adding +20.49% F1), shipped with a Next.js UI and FastAPI Swagger.',
    },
    previewImage:
      '/previews/trustlens.webp',
    stack: ['Python', 'TabPFN v2', 'FastAPI', 'NLP'],
    repoUrl: 'https://github.com/Duc-bug/Trustlens-VN-e-com',
  },
  {
    id: 'vlu-lab-attendance',
    title: {
      vi: 'VLU Lab Attendance System',
      en: 'VLU Lab Attendance System',
    },
    year: '2026',
    role: {
      vi: 'Phát triển Full-stack & Triển khai',
      en: 'Full-stack Development & Deployment',
    },
    category: 'web-app',
    summary: {
      vi: 'Hệ thống quản lý lịch trực và điểm danh ra/vào phòng Lab Khoa CNTT, Trường Đại học Văn Lang.',
      en: 'Lab duty scheduling and check-in/check-out system for the IT Faculty at Van Lang University.',
    },
    problem: {
      vi: 'Điểm danh phòng thực hành thủ công tốn thời gian, khó đối soát đúng vị trí trực và thiếu báo cáo tổng hợp nhanh.',
      en: 'Manual lab attendance tracking was slow, lacked location verification, and required tedious spreadsheet reporting.',
    },
    solution: {
      vi: 'Tích hợp quét mã vạch Code 128 và QR Code (jsbarcode / html5-qrcode) kèm chữ ký xác thực HMAC-SHA256, định vị GPS Haversine bán kính 300\u00A0m, gửi email qua Brevo API và tự động xuất báo cáo Excel (SheetJS).',
      en: 'Implemented Code 128 barcode & QR check-in (jsbarcode / html5-qrcode) signed with HMAC-SHA256, 300\u00A0m Haversine GPS validation, Brevo API email delivery, and automated Excel exports (SheetJS).',
    },
    outcome: {
      vi: 'Đang chạy ổn định trên môi trường production (Vercel + Neon Serverless PostgreSQL).',
      en: 'Running live in production on Vercel backed by Neon Serverless PostgreSQL.',
    },
    previewImage: '/previews/vlu-lab.webp',
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL'],
    repoUrl: 'https://github.com/Duc-bug/vlu-lab-attendance',
    liveUrl: 'https://vlu-lab-attendance.vercel.app',
  },
];

export const OTHER_BUILDS: ProjectItem[] = [
  {
    id: 'my-pc-kit',
    title: {
      vi: 'My PC Kit',
      en: 'My PC Kit',
    },
    year: '2026',
    category: 'web-app',
    summary: {
      vi: 'Tiện ích dọn dẹp và quản trị hệ thống Windows 10/11 (~15 MB RAM), giao tiếp trực tiếp qua Win32 API.',
      en: 'Lightweight Windows 10/11 system utility (~15 MB RAM footprint) built with direct Win32 API integration.',
    },
    stack: ['Rust', 'Tauri 2.0', 'Vue 3.5'],
    repoUrl: 'https://github.com/Duc-bug/My-pc-kit',
  },
  {
    id: 'goldsa',
    title: {
      vi: 'GoldSA: Phân tích giá vàng',
      en: 'GoldSA: Gold Price Analytics',
    },
    year: '2026',
    category: 'web-app',
    summary: {
      vi: 'Dashboard theo dõi giá vàng Việt Nam theo thời gian thực qua Supabase Realtime, trực quan hóa bằng Recharts và dự báo xu hướng.',
      en: 'Real-time Vietnamese gold price dashboard powered by Supabase Realtime, Recharts, and trend forecasting.',
    },
    stack: ['React', 'Vite', 'Supabase', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Duc-bug/Gold-Gold-Gold',
    liveUrl: 'https://gold-gold-gold-flame.vercel.app',
  },
  {
    id: 'people-tracking',
    title: {
      vi: 'Real-time People Tracking',
      en: 'Real-time People Tracking',
    },
    year: '2026',
    category: 'ai-data',
    summary: {
      vi: 'Dịch vụ FastAPI phát hiện người từ webcam/RTSP, gán ID liên tục bằng ByteTrack, đếm lượt vào/ra, đồng thời truyền MJPEG và WebSocket.',
      en: 'FastAPI service for webcam/RTSP person detection, persistent ByteTrack ID tracking, IN/OUT counting, MJPEG streaming, and WebSocket telemetry.',
    },
    stack: ['Python', 'FastAPI', 'YOLOv8 ONNX', 'OpenCV'],
    repoUrl: 'https://github.com/Duc-bug/People_tracking',
  },
  {
    id: 'bedrock-chatbot',
    title: {
      vi: 'AWS Bedrock AI Chatbot',
      en: 'AWS Bedrock AI Chatbot',
    },
    year: '2026',
    category: 'ai-data',
    summary: {
      vi: 'Chatbot full-stack kết nối Amazon Bedrock Converse API, tách biệt khóa xác thực AWS IAM ở tầng backend Node.js/Express.',
      en: 'Full-stack LLM chatbot powered by Amazon Bedrock Converse API with backend AWS IAM credential isolation.',
    },
    stack: ['Node.js', 'Express', 'AWS Bedrock', 'JavaScript'],
    repoUrl: 'https://github.com/Duc-bug/aws-bedrock-chatbot',
  },
  {
    id: 'signature-verification',
    title: {
      vi: 'Ứng dụng Xác thực Chữ ký',
      en: 'Signature Verification App',
    },
    year: '2025',
    category: 'ai-data',
    summary: {
      vi: 'Ứng dụng web cho phép đăng ký chữ ký mẫu, vẽ chữ ký trực tiếp và đối chiếu độ tương đồng bằng xử lý ảnh.',
      en: 'Web app for registering reference signatures, drawing live signatures, and measuring similarity via image processing.',
    },
    stack: ['Python', 'Streamlit', 'Image Processing'],
    repoUrl: 'https://github.com/Duc-bug/DoanXLAS-Nhom23',
  },
];

export const EDUCATION = {
  period: '2023 – 2027',
  school: {
    vi: 'Trường Đại học Văn Lang',
    en: 'Van Lang University',
  },
  degree: {
    vi: 'Ngành Công nghệ Thông tin, chuyên ngành Trí tuệ Nhân tạo',
    en: 'Information Technology, Artificial Intelligence Track',
  },
  gpa: 'GPA 3.2/4.0',
  coursework: {
    vi: 'Môn học tiêu biểu: Cấu trúc dữ liệu, Nhập môn dữ liệu học sâu, Xử lý ảnh.',
    en: 'Relevant coursework: Data Structures, Deep Learning & Data Analysis, Image Processing.',
  },
};

export const ACTIVITIES: ActivityItem[] = [
  {
    period: '12/2025',
    title: {
      vi: 'Hội nghị Quốc tế RIVF 2025',
      en: 'RIVF 2025 International Conference',
    },
    role: {
      vi: 'Cộng tác viên Hỗ trợ Kỹ thuật & Điều phối',
      en: 'Technical Support & Event Coordination Volunteer',
    },
    detail: {
      vi: 'Hỗ trợ chuẩn bị tài liệu trực tuyến, điều phối phòng hội nghị, tiếp đón đại biểu quốc tế và tham dự các phiên báo cáo nghiên cứu về AI và Khoa học Dữ liệu.',
      en: 'Supported online materials, coordinated conference sessions for international delegates, and attended research talks in AI and Data Science.',
    },
  },
  {
    period: '07/2025 – 09/2025',
    title: {
      vi: 'Chiến dịch Mùa hè xanh',
      en: 'Green Summer Volunteer Campaign',
    },
    role: {
      vi: 'Tình nguyện viên',
      en: 'Community Volunteer',
    },
    detail: {
      vi: 'Tổ chức các hoạt động cộng đồng và hỗ trợ tân sinh viên tìm nhà trọ.',
      en: 'Organized community activities and helped incoming students find housing.',
    },
  },
];

export const CERTIFICATES: CertificateGroup[] = [
  {
    year: '2025',
    items: [
      'AI Workflow: Data Analysis and Hypothesis Testing',
      'Introduction to Computer Vision and Image Processing',
    ],
  },
  {
    year: '2024',
    items: [
      'VSTEP B1 (CEFR B1 English)',
      'Google AI Essentials',
      'HTML, CSS, and JavaScript (Coursera)',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: {
      vi: 'Trí tuệ Nhân tạo & Thị giác Máy tính',
      en: 'AI & Computer Vision',
    },
    core: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV'],
    supporting: ['ONNX', 'BioCLIP 2', 'TabPFN', 'AWS Bedrock'],
  },
  {
    label: {
      vi: 'Kỹ thuật Dữ liệu & Cơ sở dữ liệu',
      en: 'Data & Databases',
    },
    core: ['SQL', 'PostgreSQL', 'Pandas', 'NumPy'],
    supporting: ['Supabase', 'ETL / Data Pipelines'],
  },
  {
    label: {
      vi: 'Web & Hệ thống',
      en: 'Web & Systems',
    },
    core: ['TypeScript', 'Next.js', 'React', 'FastAPI'],
    supporting: [
      'Vue',
      'Node.js',
      'Rust / Tauri',
      'Prisma',
      'Tailwind CSS',
      'Git',
      'Docker',
    ],
  },
];

export const UI_COPY = {
  vi: {
    pageTitle: 'Portfolio | AI & Dữ liệu',
    skipToContent: 'Chuyển tới nội dung chính',
    navProjects: 'Dự án',
    navBackground: 'Hồ sơ',
    navContact: 'Liên hệ',
    headerCv: 'CV',
    ctaProjects: 'Xem dự án',
    ctaCv: 'Mở CV',
    copyEmail: 'Sao chép email',
    copied: 'Đã sao chép',
    projectsHeading: 'Dự án tiêu biểu',
    projectsIntro:
      'Các hệ thống về thị giác máy tính, dữ liệu và ứng dụng web được trình bày theo bài toán, hướng xử lý và kết quả thực tế.',
    filterAll: 'Tất cả',
    filterAiData: 'AI & Dữ liệu',
    filterWebApp: 'Web & Ứng dụng',
    flagshipLabel: 'Dự án trọng tâm',
    otherLabel: 'Dự án & công cụ khác',
    problemLabel: 'Bài toán',
    solutionLabel: 'Kỹ thuật',
    outcomeLabel: 'Kết quả',
    expandPreview: 'Xem ảnh lớn',
    closePreview: 'Đóng',
    productionPanelLabel: 'Kiến trúc vận hành thực tế',
    openLiveApp: 'Mở ứng dụng đang chạy',
    sourceCode: 'Mã nguồn',
    liveDemo: 'Xem trực tuyến',
    backgroundHeading: 'Học vấn & nền tảng',
    timelineHeading: 'Hành trình & hoạt động',
    certificatesHeading: 'Chứng chỉ',
    skillsHeading: 'Năng lực kỹ thuật',
    coreStackLabel: 'Nền tảng chính',
    supportingStackLabel: 'Công cụ & hệ sinh thái',
    contactHeading: 'Liên hệ & trao đổi',
    contactIntro:
      'Nếu anh/chị đang tìm ứng viên thực tập AI / Data Engineering hoặc muốn trao đổi về cơ hội hợp tác dự án, vui lòng để lại tin nhắn bên dưới.',
    formNameLabel: 'Họ tên',
    formNamePlaceholder: 'Nguyễn Văn A',
    formEmailLabel: 'Email',
    formEmailPlaceholder: 'name@company.com',
    formMessageLabel: 'Nội dung',
    formMessagePlaceholder:
      'VD: Vị trí tuyển dụng, thông tin công ty, hợp tác dự án hoặc nội dung anh/chị muốn trao đổi...',
    formSubmit: 'Gửi tin nhắn',
    formSending: 'Đang gửi...',
    formSuccess: 'Tin nhắn đã được gửi. Tôi sẽ phản hồi qua email trong thời gian sớm nhất.',
    formErrName: 'Vui lòng nhập họ tên (ít nhất 2 ký tự).',
    formErrEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
    formErrMessage: 'Vui lòng nhập nội dung ít nhất 10 ký tự.',
    formErrRateLimit: 'Anh/chị vừa gửi quá nhiều lần. Vui lòng thử lại sau ít phút hoặc gửi thẳng qua email.',
    formErrNotConfigured: 'Biểu mẫu trực tuyến tạm thời chưa khả dụng. Vui lòng dùng nút gửi email trực tiếp bên cạnh.',
    formErrSendFailed: 'Không thể gửi tin nhắn lúc này. Vui lòng thử lại sau hoặc dùng nút gửi email trực tiếp bên cạnh.',
    sendEmail: 'Gửi email trực tiếp',
    linksLabel: 'Hồ sơ & liên kết',
    cvLinkLabel: 'Xem CV (Google Drive)',
    formPrivacyNote:
      'Thông tin chỉ dùng để phản hồi qua email, không lưu cookie hay theo dõi.',
  },
  en: {
    pageTitle: 'Portfolio | AI & Data',
    skipToContent: 'Skip to main content',
    navProjects: 'Projects',
    navBackground: 'Background',
    navContact: 'Contact',
    headerCv: 'CV',
    ctaProjects: 'Browse projects',
    ctaCv: 'Open CV',
    copyEmail: 'Copy email',
    copied: 'Copied',
    projectsHeading: 'Selected work',
    projectsIntro:
      'Computer vision, data engineering, and web systems structured around the problem, system architecture, and real-world outcome.',
    filterAll: 'All',
    filterAiData: 'AI & Data',
    filterWebApp: 'Web & Apps',
    flagshipLabel: 'Flagship projects',
    otherLabel: 'Other builds',
    problemLabel: 'Problem',
    solutionLabel: 'Architecture',
    outcomeLabel: 'Outcome',
    expandPreview: 'Expand preview',
    closePreview: 'Close',
    productionPanelLabel: 'Production architecture',
    openLiveApp: 'Open live deployment',
    sourceCode: 'Source',
    liveDemo: 'Live site',
    backgroundHeading: 'Education & background',
    timelineHeading: 'Education & activities',
    certificatesHeading: 'Certificates',
    skillsHeading: 'Technical stack',
    coreStackLabel: 'Core',
    supportingStackLabel: 'Tools & ecosystem',
    contactHeading: 'Get in touch',
    contactIntro:
      'If you are hiring for an AI or Data Engineering internship, or would like to discuss a role or project collaboration, leave me a message below.',
    formNameLabel: 'Name',
    formNamePlaceholder: 'Your name',
    formEmailLabel: 'Email',
    formEmailPlaceholder: 'you@company.com',
    formMessageLabel: 'Message',
    formMessagePlaceholder:
      "e.g. Role details, company info, project collaboration, or anything you'd like to discuss...",
    formSubmit: 'Send message',
    formSending: 'Sending...',
    formSuccess: 'Message sent. I will reply via email soon.',
    formErrName: 'Please enter your name (at least 2 characters).',
    formErrEmail: 'Please enter a valid email address.',
    formErrMessage: 'Please enter a message of at least 10 characters.',
    formErrRateLimit: 'Too many requests. Please wait a few minutes or email me directly.',
    formErrNotConfigured: 'Contact form is temporarily unavailable. Please use the direct email button instead.',
    formErrSendFailed: 'Could not send message right now. Please try again or use direct email.',
    sendEmail: 'Send email',
    linksLabel: 'Profiles & CV',
    cvLinkLabel: 'CV (Google Drive)',
    formPrivacyNote:
      'Your details are sent via email solely to reply—no cookies or tracking.',
  },
} as const;
