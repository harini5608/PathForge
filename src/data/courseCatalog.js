// Each resource teaches exactly one primary skill (skillId) and belongs to a type.
// hours = estimated effort. level mirrors the skill's tier for quick badges.
let uid = 1;
const id = () => `res-${uid++}`;

const R = (skillId, type, title, provider, hours, level, description) => ({
  id: id(),
  skillId,
  type, // "course" | "project" | "assessment"
  title,
  provider,
  hours,
  level,
  description,
});

export const CATALOG = [
  // AI & ML
  R("py-basics", "course", "Python for Everybody", "PathForge Academy", 12, "Beginner", "Syntax, data structures, functions and file I/O through hands-on notebooks."),
  R("py-basics", "assessment", "Python Fundamentals Check", "PathForge Academy", 1, "Beginner", "15-question adaptive quiz confirming core Python readiness."),
  R("stats-basics", "course", "Statistics & Probability for ML", "PathForge Academy", 10, "Beginner", "Distributions, hypothesis testing and Bayes' theorem with applied examples."),
  R("data-wrangling", "course", "Data Wrangling with Pandas & NumPy", "PathForge Academy", 8, "Intermediate", "Clean, reshape and merge real-world messy datasets."),
  R("data-wrangling", "project", "Retail Sales Cleanup Project", "PathForge Studio", 6, "Intermediate", "Turn a messy 50k-row retail export into an analysis-ready dataset."),
  R("ml-fundamentals", "course", "Machine Learning Fundamentals", "PathForge Academy", 16, "Intermediate", "Regression, classification, trees and model evaluation with scikit-learn."),
  R("ml-fundamentals", "project", "House Price Predictor", "PathForge Studio", 8, "Intermediate", "Build and evaluate a regression model end-to-end."),
  R("deep-learning", "course", "Deep Learning & Neural Networks", "PathForge Academy", 20, "Advanced", "Backpropagation, CNNs and training dynamics using PyTorch."),
  R("deep-learning", "project", "Image Classifier from Scratch", "PathForge Studio", 10, "Advanced", "Train a CNN on a custom image dataset and deploy an inference demo."),
  R("nlp", "course", "NLP & LLM Applications", "PathForge Academy", 14, "Advanced", "Tokenization, embeddings, transformers and prompt-based apps."),
  R("nlp", "project", "AI Support Ticket Classifier", "PathForge Studio", 9, "Advanced", "Fine-tune a text classifier and wrap it in a simple API."),
  R("mlops", "course", "MLOps & Model Deployment", "PathForge Academy", 12, "Advanced", "Packaging, versioning and serving models reliably in production."),
  R("ai-capstone", "project", "Applied AI Capstone: Personalized Recommender", "PathForge Studio", 18, "Advanced", "Ship a full recommendation system with an explainability layer."),

  // Web Development
  R("html-css", "course", "HTML & CSS Foundations", "PathForge Academy", 8, "Beginner", "Semantic markup, layout, Flexbox and Grid."),
  R("js-basics", "course", "JavaScript Fundamentals", "PathForge Academy", 12, "Beginner", "Variables, functions, async/await, and the DOM."),
  R("react-basics", "course", "React Fundamentals", "PathForge Academy", 14, "Intermediate", "Components, props, hooks and the render lifecycle."),
  R("react-basics", "project", "Personal Portfolio Site", "PathForge Studio", 6, "Intermediate", "Ship a responsive, deployed portfolio built with React."),
  R("state-mgmt", "course", "State Management & Routing", "PathForge Academy", 8, "Intermediate", "Context, reducers, and client-side routing patterns."),
  R("backend-node", "course", "Node.js & REST APIs", "PathForge Academy", 12, "Intermediate", "Build and document a REST API with Express."),
  R("databases", "course", "Databases & ORMs", "PathForge Academy", 10, "Intermediate", "Relational modeling, migrations and query optimization."),
  R("fullstack-auth", "course", "Auth & Security Basics", "PathForge Academy", 6, "Intermediate", "Sessions, JWTs, hashing and common web vulnerabilities."),
  R("web-capstone", "project", "Full-Stack Capstone: Marketplace App", "PathForge Studio", 22, "Advanced", "Ship an authenticated full-stack app with a database-backed API."),

  // Data Analytics
  R("excel-sql", "course", "SQL & Spreadsheet Analytics", "PathForge Academy", 10, "Beginner", "Joins, aggregations, pivot tables and query optimization."),
  R("data-viz", "course", "Data Visualization Principles", "PathForge Academy", 8, "Intermediate", "Chart selection, storytelling and dashboard design."),
  R("data-viz", "project", "Sales Performance Dashboard", "PathForge Studio", 7, "Intermediate", "Build an interactive dashboard from a raw sales export."),
  R("biz-analytics", "course", "Business Analytics & KPIs", "PathForge Academy", 9, "Intermediate", "Translate business questions into measurable metrics."),
  R("advanced-analytics", "course", "Predictive Analytics", "PathForge Academy", 14, "Advanced", "Forecasting, segmentation and A/B testing."),
  R("analytics-capstone", "project", "Analytics Capstone: Churn Study", "PathForge Studio", 16, "Advanced", "Full analysis from raw data to an executive-ready report."),

  // Cloud & DevOps
  R("linux-basics", "course", "Linux & CLI Fundamentals", "PathForge Academy", 8, "Beginner", "Shell navigation, permissions, scripting basics."),
  R("cloud-fundamentals", "course", "Cloud Fundamentals (AWS/Azure)", "PathForge Academy", 12, "Intermediate", "Core compute, storage and networking services."),
  R("containers", "course", "Docker & Containers", "PathForge Academy", 9, "Intermediate", "Images, volumes, and multi-container apps."),
  R("containers", "project", "Containerize a Web App", "PathForge Studio", 5, "Intermediate", "Dockerize and run a multi-service app locally."),
  R("ci-cd", "course", "CI/CD Pipelines", "PathForge Academy", 10, "Advanced", "Automated build, test and deploy pipelines."),
  R("iac", "course", "Infrastructure as Code", "PathForge Academy", 11, "Advanced", "Provision reproducible cloud infra with Terraform."),
  R("devops-capstone", "project", "Cloud Capstone: Zero-Downtime Deploy", "PathForge Studio", 18, "Advanced", "Ship a pipeline with automated rollback and monitoring."),

  // Cybersecurity
  R("networking-basics", "course", "Networking Fundamentals", "PathForge Academy", 9, "Beginner", "OSI model, TCP/IP, DNS and routing basics."),
  R("security-fundamentals", "course", "Security Fundamentals", "PathForge Academy", 10, "Intermediate", "CIA triad, threat modeling and common attack classes."),
  R("vuln-assessment", "course", "Vulnerability Assessment", "PathForge Academy", 12, "Advanced", "Scanning, triage and remediation workflows."),
  R("vuln-assessment", "project", "Lightweight Vuln Scanner", "PathForge Studio", 10, "Advanced", "Build a scriptable scanner for common web misconfigurations."),
  R("pen-testing", "course", "Ethical Hacking & Pen Testing", "PathForge Academy", 16, "Advanced", "Reconnaissance, exploitation and reporting in a lab range."),
  R("security-capstone", "project", "Security Capstone: Red Team Report", "PathForge Studio", 16, "Advanced", "Run a full assessment against a lab target and write the report."),

  // UI/UX Design
  R("design-principles", "course", "Design Principles & Theory", "PathForge Academy", 7, "Beginner", "Hierarchy, contrast, color and typography fundamentals."),
  R("wireframing", "course", "Wireframing & Prototyping", "PathForge Academy", 9, "Intermediate", "Low to high-fidelity prototyping in Figma."),
  R("design-systems", "course", "Design Systems", "PathForge Academy", 10, "Advanced", "Tokens, components and documentation at scale."),
  R("ux-research", "course", "User Research & Testing", "PathForge Academy", 9, "Advanced", "Interviews, usability testing and synthesis."),
  R("design-capstone", "project", "UX Capstone: Portfolio Case Study", "PathForge Studio", 15, "Advanced", "Ship a full case study from research to hi-fi prototype."),
];

export const catalogForSkill = (skillId) => CATALOG.filter((c) => c.skillId === skillId);
