// Each skill: id, name, domain, tier (1=foundation .. 4=capstone), prereqs (skill ids)
export const DOMAINS = [
  "AI & Machine Learning",
  "Web Development",
  "Data Analytics",
  "Cloud & DevOps",
  "Cybersecurity",
  "UI/UX Design",
];

export const SKILLS = [
  // --- AI & Machine Learning ---
  { id: "py-basics", name: "Python Fundamentals", domain: "AI & Machine Learning", tier: 1, prereqs: [] },
  { id: "stats-basics", name: "Statistics & Probability", domain: "AI & Machine Learning", tier: 1, prereqs: [] },
  { id: "data-wrangling", name: "Data Wrangling with Pandas", domain: "AI & Machine Learning", tier: 2, prereqs: ["py-basics"] },
  { id: "ml-fundamentals", name: "Machine Learning Fundamentals", domain: "AI & Machine Learning", tier: 2, prereqs: ["py-basics", "stats-basics"] },
  { id: "deep-learning", name: "Deep Learning & Neural Nets", domain: "AI & Machine Learning", tier: 3, prereqs: ["ml-fundamentals"] },
  { id: "nlp", name: "NLP & LLM Applications", domain: "AI & Machine Learning", tier: 3, prereqs: ["deep-learning"] },
  { id: "mlops", name: "MLOps & Model Deployment", domain: "AI & Machine Learning", tier: 4, prereqs: ["ml-fundamentals"] },
  { id: "ai-capstone", name: "Applied AI Capstone", domain: "AI & Machine Learning", tier: 4, prereqs: ["nlp", "mlops"] },

  // --- Web Development ---
  { id: "html-css", name: "HTML & CSS", domain: "Web Development", tier: 1, prereqs: [] },
  { id: "js-basics", name: "JavaScript Fundamentals", domain: "Web Development", tier: 1, prereqs: [] },
  { id: "react-basics", name: "React Fundamentals", domain: "Web Development", tier: 2, prereqs: ["html-css", "js-basics"] },
  { id: "state-mgmt", name: "State Management & Routing", domain: "Web Development", tier: 2, prereqs: ["react-basics"] },
  { id: "backend-node", name: "Node.js & REST APIs", domain: "Web Development", tier: 2, prereqs: ["js-basics"] },
  { id: "databases", name: "Databases & ORMs", domain: "Web Development", tier: 3, prereqs: ["backend-node"] },
  { id: "fullstack-auth", name: "Auth & Security Basics", domain: "Web Development", tier: 3, prereqs: ["databases"] },
  { id: "web-capstone", name: "Full-Stack Capstone", domain: "Web Development", tier: 4, prereqs: ["state-mgmt", "fullstack-auth"] },

  // --- Data Analytics ---
  { id: "excel-sql", name: "SQL & Spreadsheet Analytics", domain: "Data Analytics", tier: 1, prereqs: [] },
  { id: "data-viz", name: "Data Visualization", domain: "Data Analytics", tier: 2, prereqs: ["excel-sql"] },
  { id: "biz-analytics", name: "Business Analytics & KPIs", domain: "Data Analytics", tier: 2, prereqs: ["excel-sql"] },
  { id: "advanced-analytics", name: "Predictive Analytics", domain: "Data Analytics", tier: 3, prereqs: ["data-viz", "stats-basics"] },
  { id: "analytics-capstone", name: "Analytics Capstone", domain: "Data Analytics", tier: 4, prereqs: ["advanced-analytics", "biz-analytics"] },

  // --- Cloud & DevOps ---
  { id: "linux-basics", name: "Linux & CLI Fundamentals", domain: "Cloud & DevOps", tier: 1, prereqs: [] },
  { id: "cloud-fundamentals", name: "Cloud Fundamentals (AWS/Azure)", domain: "Cloud & DevOps", tier: 2, prereqs: ["linux-basics"] },
  { id: "containers", name: "Docker & Containers", domain: "Cloud & DevOps", tier: 2, prereqs: ["linux-basics"] },
  { id: "ci-cd", name: "CI/CD Pipelines", domain: "Cloud & DevOps", tier: 3, prereqs: ["containers"] },
  { id: "iac", name: "Infrastructure as Code", domain: "Cloud & DevOps", tier: 3, prereqs: ["cloud-fundamentals"] },
  { id: "devops-capstone", name: "Cloud & DevOps Capstone", domain: "Cloud & DevOps", tier: 4, prereqs: ["ci-cd", "iac"] },

  // --- Cybersecurity ---
  { id: "networking-basics", name: "Networking Fundamentals", domain: "Cybersecurity", tier: 1, prereqs: [] },
  { id: "security-fundamentals", name: "Security Fundamentals", domain: "Cybersecurity", tier: 2, prereqs: ["networking-basics"] },
  { id: "vuln-assessment", name: "Vulnerability Assessment", domain: "Cybersecurity", tier: 3, prereqs: ["security-fundamentals"] },
  { id: "pen-testing", name: "Ethical Hacking & Pen Testing", domain: "Cybersecurity", tier: 3, prereqs: ["vuln-assessment"] },
  { id: "security-capstone", name: "Security Operations Capstone", domain: "Cybersecurity", tier: 4, prereqs: ["pen-testing"] },

  // --- UI/UX Design ---
  { id: "design-principles", name: "Design Principles & Theory", domain: "UI/UX Design", tier: 1, prereqs: [] },
  { id: "wireframing", name: "Wireframing & Prototyping", domain: "UI/UX Design", tier: 2, prereqs: ["design-principles"] },
  { id: "design-systems", name: "Design Systems", domain: "UI/UX Design", tier: 3, prereqs: ["wireframing"] },
  { id: "ux-research", name: "User Research & Testing", domain: "UI/UX Design", tier: 3, prereqs: ["wireframing"] },
  { id: "design-capstone", name: "UX Portfolio Capstone", domain: "UI/UX Design", tier: 4, prereqs: ["design-systems", "ux-research"] },
];

export const SKILL_MAP = Object.fromEntries(SKILLS.map((s) => [s.id, s]));

// Goal -> ordered list of target skill ids that define "mastery" of that goal.
export const GOAL_TARGETS = {
  "Become a Machine Learning Engineer": ["py-basics", "stats-basics", "data-wrangling", "ml-fundamentals", "deep-learning", "nlp", "mlops", "ai-capstone"],
  "Break into Data Analytics": ["excel-sql", "data-viz", "biz-analytics", "stats-basics", "advanced-analytics", "analytics-capstone"],
  "Become a Full-Stack Web Developer": ["html-css", "js-basics", "react-basics", "backend-node", "state-mgmt", "databases", "fullstack-auth", "web-capstone"],
  "Move into Cloud & DevOps Engineering": ["linux-basics", "cloud-fundamentals", "containers", "ci-cd", "iac", "devops-capstone"],
  "Start a Cybersecurity career": ["networking-basics", "security-fundamentals", "vuln-assessment", "pen-testing", "security-capstone"],
  "Design better products (UI/UX)": ["design-principles", "wireframing", "design-systems", "ux-research", "design-capstone"],
};
