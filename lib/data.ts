export const PROFILE = {
  name: "Muhammad Haris",
  heroName: "Muhammad Haris",
  role: "Computer Science Student",
  tagline: "I explore modern technology and artificial intelligence while building practical digital projects with AI-assisted development tools.",
  phone: "+923489445833",
  phoneLabel: "+92 348 9445833",
  email: "harishkm9899@gmail.com",
  github: "https://github.com/professorharis",
  linkedin: "https://www.linkedin.com/in/harisxdev",
  heroPhoto: "/hero.png",
  aboutPhoto: "/haris-about.png",
  location: "District Mohmand, Khyber Pakhtunkhwa, Pakistan"
};

export const ABOUT = [
  "I am a Computer Science student from District Mohmand, Pakistan, with a background in Information Technology.",
  "I enjoy exploring AI, learning modern technologies, and building practical digital projects. My goal is to develop strong technical skills and contribute to the future of technology."
];

export const FORM_ENDPOINT = "https://formspree.io/f/maeqpzqn";

export const NAV = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Certificates", "certificates"],
  ["Achievements", "achievements"],
  ["Publication", "articles"],
  ["Contact", "contact"],
] as const;



export const SKILL_GROUPS = [
  {
    title: "Computer & IT Skills",
    icon: "</>",
    items: [
      "Computer Fundamentals",
      "Operating Systems",
      "Microsoft Office",
      "Internet and Online Research",
      "Digital Document Management",
      "Basic Computer Troubleshooting",
      "Cybersecurity Fundamentals",
      "Data and Information Management"
    ]
  },
  {
    title: "Web Development & Projects",
    icon: "WEB",
    items: [
      "HTML and CSS Fundamentals",
      "JavaScript Fundamentals",
      "TypeScript Fundamentals",
      "React and Next.js Familiarity",
      "Web Application Development",
      "Website Design and UI Implementation",
      "Visual Studio Code",
      "Git and GitHub",
      "Vercel Deployment",
    ]
  },
  {
    title: "AI & Digital Skills",
    icon: "AI",
    items: [
      "AI Tools and Assistants",
      "AI-Assisted Coding",
      "AI-Powered Design and Prototyping",
      "AI-Assisted Content Creation",
      "AI Image and Thumbnail Creation",
      "AI Voice Generation",
      "AI-Assisted Document Creation",
      "Prompt Writing",
      "Problem Solving",
      "Independent Learning"
    ]
  }
];



export const SERVICES = [
  {
    title: "Computer & IT Skills",
    icon: "IT",
    text: "Knowledge of computer fundamentals, operating systems, MS Office, internet usage, online research, and everyday digital tasks."
  },
  {
    title: "AI-Assisted Development & Creation",
    icon: "AI",
    text: "Using modern AI tools to create website designs, build applications and projects, generate digital content, and prepare documents."
  },
  {
    title: "Technology & Cybersecurity",
    icon: "</>",
    text: "Exploring modern technologies, artificial intelligence, cybersecurity fundamentals, and practical problem-solving."
  }
];


export type Project = {
  title: string;
  category: "AI" | "Excel";
  image: string;
  desc: string;
  tech: string[];
  github: string;
  live: string;
  pdf: string;
  date: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Zaplo — Personal AI Assistant",
    category: "AI",
    image: "/projects/zaplo.png",
    pdf: "/pdfs/zaplo.pdf",
    date: "Personal Project",
    desc: "A personal AI assistant featuring AI chat, web search, document uploads, and image-related questions.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Groq API"
    ],
    github: "https://github.com/professorharis/zaplo",
    live: "https://zaplo.vercel.app"
  },
  {
    title: "EraseBG — AI Background Remover",
    category: "AI",
    image: "/projects/erasebg.png",
    pdf: "/pdfs/erasebg.pdf",
    date: "Personal Project",
    desc: "An AI-powered background remover with image editing and customization features.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Clipdrop API"
    ],
    github: "https://github.com/professorharis/erasebg",
    live: "https://erasebg-web.vercel.app"
  },
  {
    title: "Student Performance Report",
    category: "Excel",
    image: "/projects/student-report.png",
    pdf: "/pdfs/student-report.pdf",
    date: "DIT Capstone Project",
    desc: "An Excel-based project for organizing student marks and generating performance reports.",
    tech: [
      "Microsoft Excel",
      "Data Organization",
      "Spreadsheet Formulas"
    ],
    github: "",
    live: ""
  }
];

export const EDUCATION = [
  {
    title: "FSc — Computer Science",
    place: "Government Higher Secondary School Ghallanai, District Mohmand",
    period: "2026",
    result: "72.5% (870/1200)",
    grade: ""
  },
  {
    title: "Diploma in Information Technology (DIT)",
    place: "Government College of Management Sciences Ghallanai, District Mohmand",
    period: "2025",
    result: "79% (789/1000)",
    grade: ""
  },
  {
    title: "Secondary School Certificate (Matric)",
    place: "Government Model Higher Secondary School Ghazi Baig, District Mohmand",
    period: "2024",
    result: "84.5%(1014/1200)",
    grade: ""
  }
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  about: string;
  image: string;
  pdf: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "Digital Skills: Artificial Intelligence",
    issuer: "FutureLearn / Accenture",
    date: "2025",
    about: "Explored AI and Generative AI fundamentals, industry impact, automation, and human-AI collaboration.",
    image: "/certs/accenture.webp",
    pdf: "/certs/accenture.pdf"
  },
  {
    title: "Data Science and Machine Learning",
    issuer: "KPSDP",
    date: "2026",
    about: "Fundamentals of data science and machine learning.",
    image: "/certs/ai-ds.png",
    pdf: "/certs/ai-ds.pdf"
  },
  {
    title: "Ethical Hacking and Cybersecurity",
    issuer: "KPSDP",
    date: "2025",
    about: "Basics of ethical hacking, cybersecurity and core security concepts.",
    image: "/certs/cybersecurity.png",
    pdf: "/certs/cybersecurity.pdf"
  }
];

export type Article = {
  slug: string;
  title: string;
  date: string;
  level: string;
  read: string;
  image: string;
  summary: string;
  points: string[];
  tags: string[];
  pdf: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "erasebg-report",
    title: "EraseBG: AI-Powered Background Removal and Image Editing",
    date: "Author: Muhammad Haris",
    level: "Technical Report",
    read: "Zenodo",
    image: "/erasebg-preview.png", 
    summary: "A technical report covering the development, technologies, features, and testing of my EraseBG project.",
    points: [],
    tags: [
      "EraseBG",
      "Technical Report"
    ],
    pdf: "https://doi.org/10.5281/zenodo.24851640"
  }
];

export const ACHIEVEMENTS = [
  {
    rank: "1st Position",
    title: "Computer Science Group",
    detail: "FSc"
  },
  {
    rank: "2nd Position",
    title: "Overall in FSc Class",
    detail: "Among 86 students"
  },
  {
    rank: "1st Position",
    title: "District-Level Drawing Competition",
    detail: "Inter-school competition, Class 10"
  },
];
