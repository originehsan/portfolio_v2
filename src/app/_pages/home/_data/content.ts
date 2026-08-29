import type { PortfolioContent } from "@/lib/portfolio-types";

type HomeContent = Omit<PortfolioContent, "projects">;

export const homeContent = {
  profile: {
    name: "Ehsan Ali",
    role: "Software Developer",
    email: "originehsan@gmail.com",
    heroEyebrow: "Software Developer · Web, mobile & backend",
    heroTitle: "I build robust software",
    heroAccent: "for complex, real-world workflows.",
    rotatingRoles: ["Mobile Application", "Gen AI", "Backend"],
    heroDescription:
      "I’m Ehsan Ali, a software developer working across web, mobile, backend, and data-intensive systems.",
    about:
      "I'm Ehsan Ali, a final-year Computer Science student at Ajay Kumar Garg Engineering College, building across **Mobile Apps**, **Gen AI**, and **Backend**. My work includes two published Dart packages on pub.dev with **240+ combined downloads**. Right now I'm actively building **Magnus**, a competitive programming analytics platform. As **App Lead** at Team Conatus, AKGEC's technical society, I mentor **20+ juniors** on App Development, Data Structures and algorithms, and System Design. I'm looking for **SDE and Mobile Application Developer** internship-to-full-time (**PPO**) opportunities where I can keep building things people actually use.",
    education:
      "B.Tech in Computer Science and Engineering · Ajay Kumar Garg Engineering College · Oct 2023 – Present",
  },
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/originehsan",
      ariaLabel: "Visit Ehsan Ali on GitHub (opens in a new tab)",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ehsan-7x/",
      ariaLabel: "Visit Ehsan Ali on LinkedIn (opens in a new tab)",
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/ehsan_7x/",
      ariaLabel: "Visit Ehsan Ali on LeetCode (opens in a new tab)",
    },
  ],
  proofMetrics: [
    { value: "Final year", label: "B.Tech Computer Science student" },
    { value: "Mobile Apps & Backend", label: "Flutter, Node.js, REST APIs" },
    { value: "Gen AI", label: "RAG pipelines & LLM integrations" },
    { value: "240+", label: "Combined pub.dev package downloads" },
    { value: "1400+", label: "CodeChef rating" },
  ],

  experience: [
    {
      company: "Team Conatus",
      role: "App Lead",
      period: "Oct 2024 - Present",
      location: "AKGEC Technical Society · Ghaziabad",
      logoUrl: "/images/companies/team-conatus/logo.png",
      technologies: [],
      highlights: [
        "Promoted to App Lead within a year, mentoring 20+ juniors in data structures, algorithms, and system design fundamentals",
        "Led technical events for 300+ students, coordinating planning and execution with the student team",
      ],
    },
    {
      company: "OniT Services",
      role: "Software Developer Intern",
      period: "Jul 2025 - Aug 2025",
      location: "Remote",
      logoUrl: "/images/companies/onit-services/logo.png",
      technologies: ["Flutter", "Dart", "REST APIs"],
      highlights: [
        "Built Flutter UI modules and integrated REST APIs for a cross-platform app serving 10,000+ customers, mapping JSON responses to Dart models and handling loading, success, and error states across screens",
      ],
    },
  ],
  skillGroups: [
    {
      label: "Languages",
      skills: ["Java", "Dart", "C", "Go (Beginner)"],
    },
    {
      label: "Web & mobile",
      skills: ["Flutter", "Firebase", "Firestore", "GetX", "Riverpod", "Provider", "Dio", "Hive", "ML Kit", "Android", "Cross-platform"],
    },
    {
      label: "Backend & data",
      skills: ["Node.js", "MySQL", "REST APIs", "Gemini API", "OpenAI", "Qdrant", "RAG pipelines"],
    },
    {
      label: "Delivery",
      skills: ["Git", "GitHub", "Android Studio", "VS Code", "Postman", "Gradle", "DSA", "System Design", "OOD", "DBMS", "OS", "Testing & Debugging", "Performance Optimization"],
    },
  ],
  achievements: [
    "Published 2 open-source Dart packages on pub.dev with 240+ combined downloads as a final-year undergraduate",
    "1400+ rating on CodeChef and 250+ problems solved on LeetCode",
    "Top 10 at ICAC – Inter Campus Algorithmic Cup Grand Finale",
    "Top 5 at Breeze Hackathon, Shiv Nadar University – developed RoamGini, a voice-based IVR travel planner",
  ],
} satisfies HomeContent;
