// Single source of truth for all portfolio content (also used by the AI assistant).
export const profile = {
  name: "Ahmed Salah Bube",
  short: "ASB",
  role: "Full Stack Engineer",
  location: "Mogadishu, Somalia",
  email: "bube.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/asbube",
  github: "https://github.com/ASBube",
  resume: "/resume.pdf",
  resumeName: "Ahmed-Salah-Bube-Resume.pdf",
  summary:
    "I build enterprise web and mobile platforms for education, business management, and Hajj & Umrah services — with Frappe/ERPNext, PHP and modern JavaScript.",
};

export const stats: { value: number; prefix?: string; suffix: string; label: string }[] = [
  { value: 4, suffix: "+", label: "Years of experience" },
  { value: 3, suffix: "", label: "Enterprise platforms led" },
  { value: 10000, suffix: "+", label: "Records migrated, zero data loss" },
  { value: 40, prefix: "~", suffix: "%", label: "Faster API & page loads" },
];

export const marquee = [
  "Frappe", "ERPNext", "PHP", "CodeIgniter", "REST APIs", "JWT", "MySQL", "React", "Vue.js",
  "TypeScript", "Tailwind CSS", "Flutter", "Capacitor", "Linux", "OPcache",
];

export const skillGroups = [
  { title: "Backend & APIs", items: ["Frappe Framework", "ERPNext", "PHP CodeIgniter", "RESTful APIs", "JWT", "MySQL"] },
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript ES6+", "React", "Vue.js", "TypeScript", "Tailwind CSS"] },
  { title: "Mobile", items: ["Flutter", "Capacitor", "Push notifications"] },
  { title: "DevOps & Cloud", items: ["Linux", "DevOps & cloud fundamentals", "Server tuning"] },
  { title: "Practices", items: ["Code review", "Mentoring", "Debugging"] },
];

export const experience = [
  {
    role: "Full Stack Engineer",
    company: "Yooltech",
    period: "Aug 2022 — Present",
    location: "Mogadishu, Somalia",
    blurb:
      "A leading IT solutions provider established in 2015, delivering end-to-end technology solutions; engineering team of 20+.",
    points: [
      "Upgraded Schoolly from CodeIgniter to a Frappe-based custom app (Etschoolly) with iOS and Android apps for students, parents, teachers and drivers, covering admissions, fee billing with auto-invoicing, transport, hostel, timetabling, biometric attendance, exams and report cards.",
      "Migrated three years of legacy data (~10,000+ student records) for Hoygaxamar, one of the largest schools in Somalia, with zero data loss and minimal downtime.",
      "Led development of Schoolly (2023 — present), EasyTouch (2022 — present) and Cabqari (2022 — 2024).",
      "Designed RESTful APIs integrating web, mobile and third-party services.",
      "Built a Flutter app embedded in EasyTouch via WebView that prints receipts directly to POS hardware.",
      "Tuned servers (OPcache, indexing, session cleanup), cutting API and page load times by ~40%.",
      "Mentor 3+ junior developers and lead code reviews.",
    ],
  },
  {
    role: "Lecturer Assistant, Java Programming",
    company: "Jamhuriya University of Science & Technology",
    period: "2022",
    location: "Mogadishu, Somalia",
    blurb: "",
    points: ["Supported Java programming lab sessions, debugging help and assignment evaluation."],
  },
  {
    role: "Graphic Designer",
    company: "Fiin Digital Print & Media Design",
    period: "2021",
    location: "Mogadishu, Somalia",
    blurb: "",
    points: ["Created marketing collateral and brand identities."],
  },
];

export const projects = [
  {
    name: "Etschoolly",
    tag: "Frappe / ERPNext",
    period: "2023 — Present",
    summary: "Frappe/ERPNext school administration app powering Schoolly.",
    details: [
      "Student API for login and profiles",
      "Transport module with multiple vehicles per route",
      "Discount features",
      "Drag-and-drop ID card designer with PDF output",
    ],
  },
  {
    name: "EasyTouch",
    tag: "Business Management",
    period: "2022 — Present",
    summary: "All-in-one business management system.",
    details: [
      "CRM, POS, inventory, accounting and HR",
      "E-commerce and real-time analytics",
      "Integrated Flutter receipt-printing app for POS hardware",
    ],
  },
  {
    name: "Cabqari",
    tag: "Hajj & Umrah",
    period: "2022 — 2024",
    summary: "Hajj and Umrah management software for travel agencies.",
    details: ["Streamlines travel agency operations for Hajj and Umrah end to end"],
  },
  {
    name: "QR-Code Based Exam Hall Authentication and Attendance System with Temperature Sensing Using IoT",
    tag: "Graduation Project · IoT",
    period: "Mar — Oct 2022",
    summary: "University graduation team project at Jamhuriya University of Science & Technology.",
    details: [
      "QR-code based exam hall authentication and attendance",
      "IoT temperature sensing",
      "Won Best Innovation Project 2022",
    ],
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Jamhuriya University of Science & Technology",
  period: "2018 — 2022",
};

export const certifications = [
  "Introduction to Cloud Computing — IBM (Nov 2024)",
  "APIs in PHP: from Basic to Advanced — Udemy (Nov 2024)",
  "DevOps Basics for Everyone — IBM (Oct 2024)",
  "Software Engineering Basics for Everyone — IBM (Sep 2024)",
];

export const awards = [
  "Best Innovation Project 2022 — Jamhuriya University of Science & Technology",
  "Best Employee of the Year 2023 — Yooltech",
];

export const languages = ["Somali (Native)", "English (Full Professional Working Proficiency)"];

export const askSuggestions = [
  "What did you build at Yooltech?",
  "Tell me about the Hoygaxamar migration",
  "What is your tech stack?",
];

export const FALLBACK_ANSWER = `I don't have that information. Please contact me at ${profile.email}`;

export function portfolioAsText() {
  return [
    `${profile.name} — ${profile.role}, ${profile.location}. Email ${profile.email}. LinkedIn ${profile.linkedin}. GitHub ${profile.github}.`,
    `Summary: ${profile.summary}`,
    `Skills: ${skillGroups.map((g) => `${g.title}: ${g.items.join(", ")}`).join("; ")}.`,
    `Experience:\n${experience
      .map((e) => `- ${e.role}, ${e.company} (${e.period}). ${e.blurb} ${e.points.join(" ")}`)
      .join("\n")}`,
    `Projects:\n${projects.map((p) => `- ${p.name} (${p.tag}, ${p.period}): ${p.summary} ${p.details.join("; ")}.`).join("\n")}`,
    `Education: ${education.degree}, ${education.school} (${education.period}).`,
    `Certifications: ${certifications.join("; ")}.`,
    `Awards: ${awards.join("; ")}.`,
    `Languages: ${languages.join(", ")}.`,
  ].join("\n");
}
