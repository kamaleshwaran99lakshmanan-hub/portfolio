// All site text lives here. Edit this file to update the portfolio.
export const profile = {
  name: "Kamaleshwaran L",
  role: "Software Engineer · Backend & Microservices",
  email: "kamaleshwaran99lakshmanan@gmail.com",
  summary:
    "I build REST APIs and MQTT-driven microservices. I have contributed to MES, QMS and WMS platforms, and I am currently pursuing an M.Tech in Computer Science (Cloud Computing).",
};

export const roles = ["Software Engineer", "Backend & Microservices", "NestJS · TypeScript · PostgreSQL"];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript"] },
  { group: "Backend", items: ["Node.js", "NestJS", "REST APIs", "MQTT", "Microservices"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Firebase"] },
  { group: "Frontend", items: ["React", "Redux", "React Router", "React Bootstrap", "HTML5"] },
  { group: "Cloud & DevOps (hands-on)", items: ["AWS CloudFormation", "AWS CodePipeline", "Docker", "Kubernetes", "Minikube", "Prometheus"] },
  { group: "Tools", items: ["Git", "GitHub", "GitLab CI", "Postman"] },
];

export const experience = {
  title: "Developer · Aagnia",
  dates: "Nov 2024 – Oct 2025",
  points: [
    "Contributed to a microservices architecture supporting RESTful APIs and MQTT-based event-driven communication.",
    "Developed and maintained modules for Manufacturing Execution, Quality Management and Warehouse Management systems.",
    "Worked across backend services and React/TypeScript frontends to support end-to-end integration.",
    "Used Redux for shared frontend state and initiating API calls.",
  ],
};

export const project = {
  name: "Synapse",
  tag: "Layoff Risk Intelligence Platform · Full-stack",
  // The first link is also where the project name goes.
  links: [
    { label: "Live demo", url: "https://synapse-frontend-t44c.onrender.com/" },
    { label: "Frontend code", url: "https://github.com/kamaleshwaran99lakshmanan-hub/synapse-frontend" },
    { label: "Backend code", url: "https://github.com/kamaleshwaran99lakshmanan-hub/synapse-backend" },
    { label: "ML engine code", url: "https://github.com/kamaleshwaran99lakshmanan-hub/synapse-ml" },
  ],
  points: [
    "Estimates a US public company's 6-month restructuring or layoff risk from SEC filings and market data.",
    "React and TypeScript frontend with ticker search, risk charts, top drivers, rankings and comparisons.",
    "NestJS and PostgreSQL API with JWT authentication, cached company results and a gateway to the ML service.",
    "Python FastAPI service running an XGBoost model.",
  ],
};

export const education = [
  { title: "M.Tech, Computer Science (Cloud Computing)", place: "SRM Institute of Science and Technology", dates: "Jul 2026 – Present · Expected 2028" },
  { title: "B.E., Electronics and Communication Engineering", place: "Sri Eshwar College of Engineering", dates: "Mar 2020 – Mar 2024 · CGPA 7.84" },
];

export const learning = [
  { title: "Data Structures & Algorithms", place: "TechDose", dates: "Sep 2025 – Present" },
  { title: "Microsoft Azure Training", place: "AZ-104, AZ-109", dates: "In progress" },
];
