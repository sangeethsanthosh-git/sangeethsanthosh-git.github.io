export type TextSegmentTone = "default" | "accent" | "strong";

export interface TextSegment {
  text: string;
  tone?: TextSegmentTone;
}

export interface SkillCategory {
  category: string;
  items: Array<{
    name: string;
    icon: string;
  }>;
}

export interface ProjectItem {
  title: string;
  description: string;
  status: "completed" | "working";
  backdropDesktop: string;
  backdropMobile?: string;
  preview: string;
  before?: string;
  after?: string;
  github?: string;
  live?: string;
  notice?: string;
}

export interface WorkItem {
  title: string;
  subtitle: string;
  info: string;
  image: string;
  overlayOpacity: number;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const navigation = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "project", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Hi I'm",
  title: "Sangeeth Santhosh",
  subtitle: "Web Developer",
  rotatingRoles: [
    "Web Developer",
    "AI Builder",
    "Freelance Engineer",
    "Creative Technologist",
  ],
  backgroundWord: "PORTFOLIO",
  sideLabel: "Explore",
  sideNote: "DEV",
  scrollLabel: "Scroll Down",
};

export const about = {
  backgroundImage: "/images/about.jpg",
  intro: [
    { text: "I'm a " },
    { text: "Full-Stack Developer", tone: "accent" },
    {
      text: " with a passion for creating digital solutions that are both functional and visually engaging. From ",
    },
    { text: "sleek user interfaces to reliable backends", tone: "accent" },
    { text: ", I focus on building products that deliver " },
    { text: "clarity, performance, and impact", tone: "strong" },
    { text: "." },
  ] satisfies TextSegment[],
  summary: [
    { text: "My approach blends " },
    {
      text: "clean code, thoughtful design, and curiosity-driven problem solving",
      tone: "strong",
    },
    { text: ". For me, development isn't just about building websites — " },
    { text: "it's about crafting digital experiences that matter", tone: "accent" },
    { text: "." },
  ] satisfies TextSegment[],
  ctaLabel: "See My Work",
  ctaHref: "#project",
};

export const education = [
  {
    year: "2025 – Pursuing",
    degree: "Master of Computer Applications",
    place: "APJ Abdul Kalam Technological University",
  },
  {
    year: "2022 – 2025",
    degree: "Bachelor of Science in Computer Science",
    place: "Kerala University",
  },
  {
    year: "2021 – 2022",
    degree: "High School",
    place: "Central Board of Secondary Education",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Frontend & Design",
    items: [
      { name: "HTML", icon: "/skills/html.png" },
      { name: "CSS", icon: "/skills/css.png" },
      { name: "JavaScript", icon: "/skills/javascript.png" },
      { name: "React.js", icon: "/skills/react.png" },
      { name: "Next.js", icon: "/skills/nextjs.png" },
      { name: "TypeScript", icon: "/skills/typescript.png" },
      { name: "Tailwind CSS", icon: "/skills/tailwind.png" },
      { name: "Framer Motion", icon: "/skills/framer.png" },
      { name: "Figma", icon: "/skills/figma.png" },
      { name: "Canva", icon: "/skills/canva.png" },
    ],
  },
  {
    category: "Backend & Workflow",
    items: [
      { name: "Python", icon: "/skills/python.png" },
      { name: "Django", icon: "/skills/django.png" },
      { name: "Node.js", icon: "/skills/nodejs.png" },
      { name: "MySQL", icon: "/skills/mysql.png" },
      { name: "PostgreSQL", icon: "/skills/postgresql.png" },
      { name: "Postman", icon: "/skills/postman.png" },
      { name: "Git", icon: "/skills/git.png" },
      { name: "GitHub", icon: "/skills/github.png" },
      { name: "VS Code", icon: "/skills/vscode.png" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Rewind",
    description:
      "Retro portable cassette walkman & Hi-Fi local audio player for Android with tactile physics, animated spools, and physical cassette aesthetics.",
    backdropDesktop: "/images/rewind.webp",
    preview: "/images/rewind.webp",
    github: "https://github.com/sangeethsanthosh-git/rewind",
    live: "https://github.com/sangeethsanthosh-git/rewind",
    status: "completed",
  },
  {
    title: "Chronicle Journal",
    description:
      "Artisanal offline-first Android journaling app inspired by physical notebooks, scrapbooks, polaroids, and archival typography.",
    backdropDesktop: "/images/chronicle.webp",
    preview: "/images/chronicle.webp",
    github: "https://github.com/sangeethsanthosh-git/chronicle-journal",
    live: "https://github.com/sangeethsanthosh-git/chronicle-journal",
    status: "completed",
  },
  {
    title: "AURA AI",
    description:
      "Lightweight, local-first AI companion for Windows featuring unified chat, voice synthesis, local Ollama integration, and desktop assistant controls.",
    backdropDesktop: "/images/aura.webp",
    preview: "/images/aura.webp",
    github: "https://github.com/sangeethsanthosh-git/AURA",
    live: "https://github.com/sangeethsanthosh-git/AURA",
    status: "completed",
  },
  {
    title: "Dayform",
    description:
      "Serene, privacy-first personal calendar, habit tracker, reminder, and daily planner app built with Flutter and SQLite.",
    backdropDesktop: "/images/dayform.webp",
    preview: "/images/dayform.webp",
    github: "https://github.com/sangeethsanthosh-git/dayform",
    live: "https://github.com/sangeethsanthosh-git/dayform",
    status: "completed",
  },
  {
    title: "File Integrity Vault",
    description:
      "Cryptographic SHA-256 file integrity monitoring system with real-time tampering detection, automated logging, and alert notifications.",
    backdropDesktop: "/images/file-integrity.webp",
    preview: "/images/file-integrity.webp",
    github: "https://github.com/sangeethsanthosh-git/file-integrity",
    live: "https://github.com/sangeethsanthosh-git/file-integrity",
    status: "completed",
  },
  {
    title: "Kerala Tourism Hub",
    description:
      "Interactive cultural exploration platform showcasing Kerala destinations, festivals, and culinary heritage with responsive media galleries.",
    backdropDesktop: "/images/kerala-tourism.webp",
    preview: "/images/kerala-tourism.webp",
    github: "https://github.com/sangeethsanthosh-git/kerala-tourism",
    live: "https://github.com/sangeethsanthosh-git/kerala-tourism",
    status: "completed",
  },
  {
    title: "Website Traffic Analyzer",
    description:
      "Server traffic log parser and visitor session analytics engine with geo-IP lookup, referral clustering, and interactive trend charts.",
    backdropDesktop: "/images/website-traffic-analyzer.webp",
    preview: "/images/website-traffic-analyzer.webp",
    github: "https://github.com/sangeethsanthosh-git/website-traffic-analyzer",
    live: "https://github.com/sangeethsanthosh-git/website-traffic-analyzer",
    status: "completed",
  },
  {
    title: "EduSense",
    description:
      "Intelligent lecture assistant with automatic transcript summarization, keyword extraction, and contextual study flashcard generation.",
    backdropDesktop: "/images/edusense.webp",
    preview: "/images/edusense.webp",
    github: "https://github.com/sangeethsanthosh-git/Edusense",
    live: "https://github.com/sangeethsanthosh-git/Edusense",
    status: "completed",
  },
  {
    title: "AI Budget Planner",
    description:
      "Personal financial assistant utilizing time-series forecasting, expense anomaly detection, and automated monthly budget allocations.",
    backdropDesktop: "/images/ai-budget-planner.webp",
    preview: "/images/ai-budget-planner.webp",
    github: "https://github.com/sangeethsanthosh-git/ai-budget-planner",
    live: "https://github.com/sangeethsanthosh-git/ai-budget-planner",
    status: "completed",
  },
  {
    title: "PCOD Detection System",
    description:
      "Clinical machine learning decision support tool with multi-variable biomarker evaluation and packaged cross-platform desktop UI.",
    backdropDesktop: "/images/pcod-detection.webp",
    preview: "/images/pcod-detection.webp",
    github: "https://github.com/sangeethsanthosh-git/PCOD-Detection-System",
    live: "https://github.com/sangeethsanthosh-git/PCOD-Detection-System",
    status: "completed",
  },
  {
    title: "Cartoonizer AI",
    description:
      "AI-powered image and video stylization using OpenCV bilateral filtering and edge quantization, running entirely on CPU without heavy GPU servers.",
    backdropDesktop: "/images/cartoon.webp",
    preview: "/images/cartoon.webp",
    github: "https://github.com/sangeethsanthosh-git/Cartoonizer",
    live: "https://github.com/sangeethsanthosh-git/Cartoonizer",
    status: "completed",
  },
  {
    title: "Gistify AI",
    description:
      "Turns lengthy documents and research papers into clear summaries, extracted entities, and action plans with sub-second document Q&A.",
    backdropDesktop: "/images/gistify.webp",
    backdropMobile: "/images/gistify-mb.webp",
    preview: "/images/gistify.webp",
    github: "https://github.com/sangeethsanthosh-git/Gistify",
    live: "https://gistify-c.vercel.app/",
    status: "completed",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and interactive showcases.",
    backdropDesktop: "/images/portfolio.webp",
    backdropMobile: "/images/portfolio-mb.webp",
    preview: "/images/portfolio.webp",
    github: "https://github.com/sangeethsanthosh-git/sangeethsanthosh-git.github.io",
    live: "https://sangeethsanthosh-git.github.io/",
    status: "completed",
  },
  {
    title: "Finley Keycoders",
    description:
      "Smart group expense splitter and shared ledger web app built with JavaScript for clean settlement tracking.",
    backdropDesktop: "/images/finley-keycoders.webp",
    preview: "/images/finley-keycoders.webp",
    github: "https://github.com/sangeethsanthosh-git/FINLEY-KEYCODERS",
    live: "https://github.com/sangeethsanthosh-git/FINLEY-KEYCODERS",
    status: "completed",
  },
  {
    title: "AeroSense Mactrons",
    description:
      "Sensor telemetry exploration and predictive modeling workflows built in Python and Jupyter Notebook.",
    backdropDesktop: "/images/service2.webp",
    preview: "/images/service2.webp",
    github: "https://github.com/sangeethsanthosh-git/AEROSENSE-MACTRONS",
    live: "https://github.com/sangeethsanthosh-git/AEROSENSE-MACTRONS",
    status: "completed",
  },
  {
    title: "ICT Analytics",
    description:
      "Exploratory data analysis and machine learning experiments packaged as interactive Jupyter Notebooks.",
    backdropDesktop: "/images/service1.webp",
    preview: "/images/service1.webp",
    github: "https://github.com/sangeethsanthosh-git/ICT",
    live: "https://github.com/sangeethsanthosh-git/ICT",
    status: "completed",
  },
  {
    title: "GitHub Profile README",
    description:
      "Custom GitHub profile showcase highlighting tech stack, featured repositories, and developer metrics.",
    backdropDesktop: "/images/profile-readme.webp",
    preview: "/images/profile-readme.webp",
    github: "https://github.com/sangeethsanthosh-git/sangeethsanthosh-git",
    live: "https://github.com/sangeethsanthosh-git/sangeethsanthosh-git",
    status: "completed",
  },
  {
    title: "Demo Sandbox",
    description:
      "Experimental GitHub repository for testing workflows, prototypes, and quick web concepts.",
    backdropDesktop: "/images/service4.webp",
    preview: "/images/service4.webp",
    github: "https://github.com/sangeethsanthosh-git/demo",
    live: "https://github.com/sangeethsanthosh-git/demo",
    status: "completed",
  },
];

export const services: ServiceItem[] = [
  {
    title: "Web Development",
    description: "Responsive websites built with modern frontend and full-stack tooling.",
  },
  {
    title: "UI Design",
    description: "Clean, user-focused interfaces with attention to hierarchy and clarity.",
  },
  {
    title: "SEO Basics",
    description: "On-page structure, metadata, and content improvements for better discoverability.",
  },
  {
    title: "Branding Support",
    description: "Visual direction and lightweight identity work for personal and client projects.",
  },
  {
    title: "Performance",
    description: "Faster experiences through cleaner components, lighter motion, and better asset use.",
  },
];

export const work: WorkItem[] = [
  {
    title: "Client Website Builds",
    subtitle: "Tailored • Business • Website",
    info: "Custom websites for clients who need a dependable online presence.",
    image: "/images/service2.webp",
    overlayOpacity: 0.28,
  },
  {
    title: "Portfolio Site Building",
    subtitle: "Design • Develop • Deploy",
    info: "Personal and freelance portfolio sites that highlight skills and projects clearly.",
    image: "/images/service1.webp",
    overlayOpacity: 0.28,
  },
  {
    title: "E-commerce Website",
    subtitle: "Shopify • WooCommerce • Custom",
    info: "Storefront experiences tailored for local businesses and product-focused brands.",
    image: "/images/service3.webp",
    overlayOpacity: 0.4,
  },
  {
    title: "Teaching Assistance",
    subtitle: "One-on-One Concept Clarification",
    info: "Support with logic, implementation, project walkthroughs, and debugging.",
    image: "/images/service4.webp",
    overlayOpacity: 0.32,
  },
];

export const experience = {
  title: "Freelancer",
  summary:
    "Half poet, half developer, and fully focused on building digital experiences that feel thoughtful, useful, and easy to use.",
};

export const socials = {
  title: "Get In Touch",
  heading: "Connect With Me",
  description:
    "Open to freelance work, collaborations, and product-focused conversations.",
  emailHref:
    "mailto:sangeethsanthoshsaa@gmail.com?subject=Hi%20Sangeeth",
  copyrightName: "sangeethsanthoshsa",
  links: [
    {
      label: "Email",
      href: "mailto:sangeethsanthoshsaa@gmail.com?subject=Hi%20Sangeeth",
      icon: "/icons/gmail.png",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sangeethsanthoshsa",
      icon: "/icons/linkedin.png",
    },
    {
      label: "Fiverr",
      href: "https://www.fiverr.com/s/Zmb6R7l",
      icon: "/icons/fiverr.svg",
    },
    { label: "Instagram", href: "https://www.instagram.com/sangeethsanthosh.sa/", icon: "/icons/instagram.png" },
    {
      label: "GitHub",
      href: "https://github.com/sangeethsanthosh-git",
      icon: "/icons/github.png",
    },
    { label: "Twitter/X", href: "https://twitter.com/sangeeth_saa", icon: "/icons/x.png" },
  ] satisfies SocialLink[],
};

