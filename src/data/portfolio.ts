export type Lang = 'vi' | 'en';
export type ProjectCategory = 'ai-data' | 'web-app';
export type ProjectFilter = 'all' | ProjectCategory;

export interface BilingualText {
  vi: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: BilingualText;
  year: string;
  category: ProjectCategory;
  summary: BilingualText;
  highlight?: BilingualText;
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
  items: string[];
}

export const PROFILE = {
  name: 'Nguyễn Thiện Đức',
  role: {
    vi: 'Sinh viên Trí tuệ Nhân tạo & Kỹ thuật Dữ liệu',
    en: 'AI & Data Engineering Student',
  },
  location: {
    vi: 'Bình Thạnh, TP. Hồ Chí Minh',
    en: 'Binh Thanh, Ho Chi Minh City',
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

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'biolens',
    title: {
      vi: 'BioLens Vietnam',
      en: 'BioLens Vietnam',
    },
    year: '2026',
    category: 'ai-data',
    summary: {
      vi: 'Hệ thống nhận diện qua ảnh và tra cứu 3.570 loài thực vật, nấm dược liệu Việt Nam trên bộ dữ liệu VietMediSpecies2026 (310.647 ảnh thực địa, chuẩn phân loại GBIF). Sử dụng BioCLIP 2 (ViT-L/14) kết hợp 2-view flip TTA và gom cụm độ tương đồng cosine để chống rò rỉ dữ liệu trùng góc.',
      en: 'Image-based recognition and lookup system for 3,570 Vietnamese medicinal plant and fungi species on VietMediSpecies2026 (310,647 field images, GBIF taxonomy). Powered by BioCLIP 2 (ViT-L/14) with 2-view flip TTA and cosine-similarity clustering to prevent near-duplicate leakage.',
    },
    highlight: {
      vi: 'Độ chính xác Top-1 đạt 88,17%',
      en: '88.17% Top-1 accuracy',
    },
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
    category: 'ai-data',
    summary: {
      vi: 'Ứng dụng web hỗ trợ phát hiện bình luận seeding và tính lại điểm sao thực tế cho sản phẩm trên Shopee Việt Nam. Hệ thống rút trích 20 đặc trưng từ văn bản tiếng Việt, thời gian đăng và hành vi mua hàng để phân loại bằng mô hình TabPFN v2.',
      en: 'Web tool for detecting seeding reviews and recalculating authentic product star ratings on Shopee Vietnam. Extracts 20 features from Vietnamese review text, timestamps, and purchasing behavior for classification with TabPFN v2.',
    },
    highlight: {
      vi: '20 đặc trưng hành vi & văn bản tiếng Việt',
      en: '20 Vietnamese text and behavioral features',
    },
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
    category: 'web-app',
    summary: {
      vi: 'Hệ thống quản lý lịch trực và điểm danh ra/vào phòng LAB Khoa CNTT – Trường Đại học Văn Lang bằng mã vạch Code 128 và QR Code. Tích hợp chữ ký xác thực HMAC-SHA256, kiểm tra định vị GPS bán kính 300 m và xuất báo cáo Excel, email tự động.',
      en: 'Lab duty scheduling and check-in/check-out system for the IT Faculty at Van Lang University using Code 128 barcodes and QR codes. Includes HMAC-SHA256 verification, 300m Haversine GPS validation, and automated Excel and email reporting.',
    },
    highlight: {
      vi: 'Đang vận hành bản production trên Vercel & Neon PostgreSQL',
      en: 'Deployed on Vercel with Neon PostgreSQL',
    },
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
      vi: 'Tiện ích dọn dẹp và quản trị hệ thống Windows 10/11 theo tiêu chuẩn không phần mềm rác (~15 MB RAM), giao tiếp trực tiếp Win32 API.',
      en: 'Lightweight Windows 10/11 system maintenance utility (~15 MB RAM footprint) built with direct Win32 API integration and zero bloatware.',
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
      vi: 'Dashboard theo dõi giá vàng Việt Nam theo thời gian thực qua Supabase Realtime, biểu đồ tương tác Recharts và dự báo xu hướng.',
      en: 'Real-time Vietnamese gold price dashboard powered by Supabase Realtime, interactive Recharts views, and trend forecasting.',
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
      vi: 'Dịch vụ FastAPI phát hiện người từ webcam/RTSP, gán ID liên tục bằng ByteTrack, đếm lượt vào/ra qua vạch ảo, truyền MJPEG và WebSocket.',
      en: 'FastAPI service for webcam/RTSP person detection, persistent ByteTrack ID tracking, IN/OUT line counting, MJPEG streaming, and WebSocket telemetry.',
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
      en: 'Full-stack LLM chatbot powered by Amazon Bedrock Converse API with backend AWS IAM credential isolation in Node.js and Express.',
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
      vi: 'Ứng dụng web cho phép đăng ký chữ ký mẫu, vẽ chữ ký trực tiếp và đối chiếu độ tương đồng bằng kỹ thuật xử lý ảnh.',
      en: 'Web app for registering reference signatures, drawing live signatures, and measuring similarity using image processing.',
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
    items: [
      'Python',
      'PyTorch',
      'YOLOv8',
      'OpenCV',
      'ONNX',
      'BioCLIP 2',
      'TabPFN',
      'LangChain',
      'AWS Bedrock',
    ],
  },
  {
    label: {
      vi: 'Kỹ thuật Dữ liệu & Cơ sở dữ liệu',
      en: 'Data & Databases',
    },
    items: [
      'SQL',
      'PostgreSQL',
      'Supabase',
      'Pandas',
      'NumPy',
      'ETL / Data Pipelines',
    ],
  },
  {
    label: {
      vi: 'Web, Hệ thống & Công cụ',
      en: 'Web, Systems & Tools',
    },
    items: [
      'TypeScript',
      'Next.js',
      'React',
      'Vue',
      'FastAPI',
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
    ctaProjects: 'Xem dự án',
    ctaCv: 'Mở CV',
    copyEmail: 'Sao chép email',
    copied: 'Đã sao chép',
    projectsHeading: 'Dự án đã thực hiện',
    projectsIntro:
      'Một số hệ thống về thị giác máy tính, xử lý dữ liệu và web mình trực tiếp xây dựng.',
    filterAll: 'Tất cả',
    filterAiData: 'AI & Dữ liệu',
    filterWebApp: 'Web & Ứng dụng',
    flagshipLabel: 'Dự án trọng tâm',
    otherLabel: 'Dự án & công cụ khác',
    sourceCode: 'Mã nguồn',
    liveDemo: 'Bản chạy thử',
    backgroundHeading: 'Học vấn & nền tảng',
    eduHeading: 'Học vấn',
    activitiesHeading: 'Hoạt động',
    certificatesHeading: 'Chứng chỉ',
    skillsHeading: 'Kỹ năng kỹ thuật',
    contactHeading: 'Liên hệ & trao đổi',
    contactIntro:
      'Mình đang tìm kiếm cơ hội thực tập ở mảng AI Engineering hoặc Data Engineering, và luôn sẵn sàng trao đổi về các bài toán dữ liệu, thị giác máy tính hoặc sản phẩm web.',
    sendEmail: 'Gửi email trực tiếp',
    linksLabel: 'Liên kết ngoài',
    cvLinkLabel: 'Xem CV (Google Drive)',
    avatarToggleHint: 'Nhấn để đổi tông màu bảng chữ',
  },
  en: {
    pageTitle: 'Nguyễn Thiện Đức | AI & Data Engineering',
    skipToContent: 'Skip to main content',
    navProjects: 'Projects',
    navBackground: 'Background',
    navContact: 'Contact',
    ctaProjects: 'Browse projects',
    ctaCv: 'Open CV',
    copyEmail: 'Copy email',
    copied: 'Copied',
    projectsHeading: 'Selected work',
    projectsIntro:
      'Systems across computer vision, data engineering, and web applications that I built from the ground up.',
    filterAll: 'All',
    filterAiData: 'AI & Data',
    filterWebApp: 'Web & Apps',
    flagshipLabel: 'Flagship projects',
    otherLabel: 'Other builds',
    sourceCode: 'Source',
    liveDemo: 'Live demo',
    backgroundHeading: 'Education & background',
    eduHeading: 'Education',
    activitiesHeading: 'Activities',
    certificatesHeading: 'Certificates',
    skillsHeading: 'Technical stack',
    contactHeading: 'Get in touch',
    contactIntro:
      'Currently looking for an AI Engineering or Data Engineering internship, and always open to conversations about computer vision, data pipelines, or web engineering.',
    sendEmail: 'Send email',
    linksLabel: 'Profiles & resume',
    cvLinkLabel: 'Resume (Google Drive)',
    avatarToggleHint: 'Click to switch specimen palette',
  },
} as const;
