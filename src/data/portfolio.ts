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
    vi: 'Sinh viên Trí tuệ Nhân tạo & Kỹ thuật Dữ liệu',
    en: 'AI & Data Engineering Student',
  },
  summary: {
    vi: 'Sinh viên ngành Công nghệ Thông tin (chuyên ngành Trí tuệ Nhân tạo) tại Đại học Văn Lang (2023–2027, GPA 3.2/4.0). Mình tập trung xây dựng mô hình thị giác máy tính, pipeline xử lý dữ liệu và ứng dụng web thực tế, hướng tới vị trí thực tập AI / Data Engineer và học lên Thạc sĩ.',
    en: 'Information Technology student specializing in Artificial Intelligence at Van Lang University (2023–2027, GPA 3.2/4.0). I build computer vision models, data pipelines, and practical web applications, aiming for an AI or Data Engineering internship and graduate study.',
  },
  email: 'nthienduc5@gmail.com',
  githubUrl: 'https://github.com/Duc-bug',
  linkedinUrl: 'https://www.linkedin.com/in/thienduc07/',
  facebookUrl: 'https://www.facebook.com/RgB341/',
  cvUrl: 'https://tinyurl.com/3bj8a92r',
};

export const QUICK_FACTS: QuickFact[] = [
  {
    label: {
      vi: 'Trạng thái',
      en: 'Availability',
    },
    value: {
      vi: 'Sẵn sàng thực tập',
      en: 'Open for internship',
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
      vi: 'Kết quả mô hình',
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
      vi: '3 sản phẩm live',
      en: '3 live deployments',
    },
    detail: {
      vi: 'VLU Lab, GoldSA, Signature',
      en: 'VLU Lab, GoldSA, Signature',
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
      vi: 'Hệ thống nhận diện qua ảnh và tra cứu 3.570 loài thực vật, nấm dược liệu Việt Nam trên bộ dữ liệu VietMediSpecies2026.',
      en: 'Image-based recognition and lookup system for 3,570 Vietnamese medicinal plant and fungi species on VietMediSpecies2026.',
    },
    problem: {
      vi: 'Bộ dữ liệu 310.647 ảnh thực địa có gần 25% ảnh trùng góc chụp, dễ gây rò rỉ dữ liệu giữa tập huấn luyện và kiểm thử.',
      en: 'The 310,647 field images contained nearly 25% near-duplicate angles, risking data leakage across train and evaluation splits.',
    },
    solution: {
      vi: 'Trích xuất đặc trưng 768 chiều bằng BioCLIP 2 (ViT-L/14), áp dụng 2-view flip TTA và gom cụm Union-Find với ngưỡng tương đồng cosine >= 0,95.',
      en: 'Extracted 768-dim embeddings with BioCLIP 2 (ViT-L/14), 2-view flip TTA, and Union-Find clustering at cosine similarity >= 0.95.',
    },
    outcome: {
      vi: 'Độ chính xác Top-1 đạt 88,17% trên 253.260 cụm độc lập, đảm bảo 0 cặp trùng nằm khác tập.',
      en: 'Reached 88.17% Top-1 accuracy across 253,260 independent clusters with zero cross-split leakage.',
    },
    previewImage:
      'https://raw.githubusercontent.com/Duc-bug/BioLens/main/docs/results/web_ui_preview.png',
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
      en: 'Web tool for detecting seeding reviews and recalculating authentic product star ratings on Shopee Vietnam.',
    },
    problem: {
      vi: 'Điểm sao hiển thị thường bị nhiễu bởi đánh giá ảo, khó nhận biết bằng mắt thường và bị giới hạn trần API khi tải đánh giá.',
      en: 'Displayed product ratings are skewed by synthetic seeding reviews and incomplete API pagination caps.',
    },
    solution: {
      vi: 'Bù tỷ lệ phân bố sao khi chạm ngưỡng API, rút trích 20 đặc trưng văn bản tiếng Việt, thời gian đăng và hành vi mua để phân loại bằng TabPFN v2.',
      en: 'Compensated API star-distribution caps and extracted 20 Vietnamese text, timestamp, and purchase-behavior features classified with TabPFN v2.',
    },
    outcome: {
      vi: 'Hoàn thiện giao diện web cùng tài liệu API Swagger (FastAPI) để kiểm tra link sản phẩm trực tiếp.',
      en: 'Delivered an interactive web demo and FastAPI Swagger service for live product review auditing.',
    },
    previewImage:
      'https://raw.githubusercontent.com/Duc-bug/Trustlens-VN-e-com/main/results/web_demo_ui.png',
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
      vi: 'Hệ thống quản lý lịch trực và điểm danh ra/vào phòng LAB Khoa CNTT, Trường Đại học Văn Lang.',
      en: 'Lab duty scheduling and check-in/check-out system for the IT Faculty at Van Lang University.',
    },
    problem: {
      vi: 'Điểm danh phòng thực hành thủ công tốn thời gian, khó đối soát đúng vị trí trực và thiếu báo cáo tổng hợp nhanh.',
      en: 'Manual lab attendance tracking was slow, lacked location verification, and required tedious spreadsheet reporting.',
    },
    solution: {
      vi: 'Hỗ trợ quét mã vạch Code 128 và QR Code kèm chữ ký xác thực HMAC-SHA256, định vị GPS Haversine bán kính 300 m và tự động xuất báo cáo Excel.',
      en: 'Implemented Code 128 barcode & QR check-in signed with HMAC-SHA256, 300m Haversine GPS validation, and automated Excel exports.',
    },
    outcome: {
      vi: 'Đang chạy ổn định trên môi trường production (Vercel + Neon Serverless PostgreSQL).',
      en: 'Running live in production on Vercel backed by Neon Serverless PostgreSQL.',
    },
    architectureSpecs: [
      {
        label: { vi: 'Nhận diện mã', en: 'Code Engine' },
        value: 'Barcode Code 128 + QR (jsbarcode / html5-qrcode)',
      },
      {
        label: { vi: 'Xác thực & vị trí', en: 'Security & Geo' },
        value: 'HMAC-SHA256 + GPS Haversine (300 m)',
      },
      {
        label: { vi: 'Hạ tầng dữ liệu', en: 'Database & Mail' },
        value: 'Prisma ORM + Neon PostgreSQL + Brevo API',
      },
      {
        label: { vi: 'Báo cáo', en: 'Reporting' },
        value: 'SheetJS (.xlsx) + PDF Parse',
      },
    ],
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
      vi: 'Dashboard theo dõi giá vàng Việt Nam theo thời gian thực qua Supabase Realtime, biểu đồ Recharts và dự báo xu hướng.',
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
      vi: 'Dịch vụ FastAPI phát hiện người từ webcam/RTSP, gán ID liên tục bằng ByteTrack, đếm lượt vào/ra, truyền MJPEG và WebSocket.',
      en: 'FastAPI service for webcam/RTSP person detection, persistent ByteTrack ID tracking, IN/OUT counting, and WebSocket telemetry.',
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
      vi: 'Ứng dụng Nhận diện Chữ ký',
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
    liveUrl: 'https://doanxlas-nhom23-app-nhan-dien-chu-ki.streamlit.app/',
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
    en: 'B.Eng. in Information Technology, Artificial Intelligence Track',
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
      vi: 'Hỗ trợ chuẩn bị tài liệu trực tuyến, điều phối phòng hội nghị, tiếp đón đại biểu quốc tế và theo dõi các báo cáo nghiên cứu về AI và Khoa học Dữ liệu.',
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
      vi: 'Tham gia tổ chức hoạt động cộng đồng và hỗ trợ tân sinh viên tìm nhà trọ.',
      en: 'Helped organize community activities and assisted incoming students in finding housing.',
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
      'VSTEP B1',
      'Google AI Essentials',
      'HTML, CSS, and JavaScript (Coursera)',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: {
      vi: 'Trí tuệ Nhân tạo & Thị giác máy tính',
      en: 'AI & Computer Vision',
    },
    core: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV'],
    supporting: ['ONNX', 'BioCLIP 2', 'TabPFN', 'LangChain', 'AWS Bedrock'],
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
      vi: 'Web, Hệ thống & Công cụ',
      en: 'Web, Systems & Tools',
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
    pageTitle: 'Nguyễn Thiện Đức | Trí tuệ Nhân tạo & Dữ liệu',
    skipToContent: 'Chuyển tới nội dung chính',
    navProjects: 'Dự án',
    navBackground: 'Hồ sơ',
    navContact: 'Liên hệ',
    headerCv: 'CV',
    ctaProjects: 'Xem dự án',
    ctaCv: 'Mở CV',
    copyEmail: 'Sao chép email',
    copied: 'Đã sao chép',
    projectsHeading: 'Dự án đã thực hiện',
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
    liveDemo: 'Bản chạy thử',
    backgroundHeading: 'Học vấn & nền tảng',
    timelineHeading: 'Hành trình & hoạt động',
    certificatesHeading: 'Chứng chỉ',
    skillsHeading: 'Năng lực kỹ thuật',
    coreStackLabel: 'Nền tảng chính',
    supportingStackLabel: 'Công cụ & mở rộng',
    contactHeading: 'Liên hệ & trao đổi',
    contactIntro:
      'Nếu bạn đang tìm ứng viên thực tập AI / Data Engineering, cần trao đổi về cơ hội tuyển dụng hoặc hợp tác dự án, hãy để lại tin nhắn trực tiếp cho mình bên dưới.',
    formNameLabel: 'Họ tên',
    formNamePlaceholder: 'Nguyễn Văn A',
    formEmailLabel: 'Email',
    formEmailPlaceholder: 'name@company.com',
    formMessageLabel: 'Nội dung',
    formMessagePlaceholder:
      'VD: Vị trí tuyển dụng, thông tin công ty, hợp tác dự án hoặc nội dung bạn muốn trao đổi...',
    formSubmit: 'Gửi tin nhắn',
    formSending: 'Đang gửi...',
    formSuccess: 'Tin nhắn đã được gửi. Mình sẽ phản hồi sớm qua email.',
    formErrName: 'Vui lòng nhập họ tên (ít nhất 2 ký tự).',
    formErrEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
    formErrMessage: 'Vui lòng nhập nội dung ít nhất 10 ký tự.',
    formErrRateLimit: 'Bạn vừa gửi quá nhiều lần. Vui lòng thử lại sau ít phút hoặc gửi thẳng qua email.',
    formErrNotConfigured: 'Biểu mẫu chưa kích hoạt khóa gửi email. Bạn vui lòng bấm nút gửi email trực tiếp bên cạnh.',
    formErrSendFailed: 'Không thể gửi tin nhắn lúc này. Bạn thử lại sau hoặc dùng nút gửi email trực tiếp bên cạnh.',
    sendEmail: 'Gửi email trực tiếp',
    linksLabel: 'Liên kết ngoài',
    cvLinkLabel: 'Xem CV (Google Drive)',
  },
  en: {
    pageTitle: 'Nguyễn Thiện Đức | AI & Data Engineering',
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
      'Computer vision, data engineering, and web systems structured around the problem, engineering approach, and measurable outcome.',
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
    liveDemo: 'Live demo',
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
    formErrNotConfigured: 'Contact form email key is not configured yet. Please use the direct email link instead.',
    formErrSendFailed: 'Could not send message right now. Please try again or use direct email.',
    sendEmail: 'Send email',
    linksLabel: 'Profiles & resume',
    cvLinkLabel: 'Resume (Google Drive)',
  },
} as const;
