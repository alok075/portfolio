export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  status?: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  modules: string[];
}

export interface ExperienceItem {
  title: string;
  description: string;
  skills: string[];
}

export const CANDIDATE_PROFILE = {
  name: "Alok Kumar",
  title: "Computer Science Student | Software Developer | Full Stack Web Developer | AI Developer",
  headline: "Computer Science Student Building Web & AI-Powered Applications.",
  supportingText: "Passionate about software development, full-stack web technologies, and AI-powered solutions. I enjoy turning ideas into practical, responsive, and user-focused applications.",
  location: "Lucknow, Uttar Pradesh, India",
  email: "alokpr15@gmail.com",
  phone: "+91 7985645246",
  status: "Open to Work & Opportunities",
  socials: {
    github: "https://github.com/alokpr15",
    linkedin: "https://linkedin.com/in/alokkumar15",
  },
  resumeUrl: "#contact", // Set to "/resume.pdf" once added to public/resume.pdf
};

export const ABOUT_TEXT = {
  paragraph1: "I am a motivated Computer Science student pursuing my B.Tech at Babu Banarsi Das University, Lucknow (2022–2026). With a strong foundation in Java programming, data structures, and computer science core principles, I focus on building practical, user-centered web applications.",
  paragraph2: "My technical experience spans full-stack web development with the MERN stack (MongoDB, Express.js, React.js, Node.js), REST APIs, JWT authentication, and integrating AI-powered capabilities into interactive platforms. I am eager to apply my problem-solving skills and hands-on project experience to real-world software engineering challenges.",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    skills: ["Java", "C", "C++", "Python", "JavaScript"],
  },
  {
    category: "Web Technologies",
    skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
  },
  {
    category: "Database",
    skills: ["MongoDB", "SQL"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Git", "GitHub", "Postman", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Core Concepts",
    skills: [
      "Object-Oriented Programming",
      "Data Structures",
      "DBMS",
      "Operating Systems",
    ],
  },
];

export const FEATURED_PROJECT: Project = {
  id: "ai-pronunciation-coach",
  title: "AI Pronunciation Coach",
  category: "AI / Full Stack / Education",
  tagline: "An AI-powered pronunciation learning platform designed to help users practice English pronunciation and receive intelligent feedback.",
  problem: "Many students struggle with English pronunciation and lack immediate, personalized feedback while practicing speaking.",
  solution: "Built an AI-powered pronunciation coaching application that helps users practice English pronunciation and improve their speaking skills through interactive exercises and intelligent feedback.",
  keyFeatures: [
    "Interactive pronunciation practice exercises",
    "AI-powered real-time pronunciation feedback",
    "Speech-based learning experience with audio interaction",
    "Personalized improvement suggestions and accuracy evaluation",
    "User-friendly practice interface with dynamic visual cues",
    "Progress-oriented learning experience",
    "Responsive web interface for seamless mobile and desktop practice",
  ],
  techStack: ["React.js", "JavaScript", "Node.js", "Express.js", "AI APIs", "REST API"],
  githubUrl: "https://github.com/alokpr15/ai-pronunciation-coach",
  liveDemoUrl: "https://ai-pronunciation-coach.vercel.app",
  featured: true,
};

export const ADDITIONAL_PROJECTS: Project[] = [
  {
    id: "devconnect-mern",
    title: "DevConnect Platform",
    category: "Full Stack / MERN",
    tagline: "A developer networking and portfolio sharing web application with authenticated feeds.",
    problem: "Student developers need a lightweight platform to showcase ongoing projects, share source repositories, and exchange feedback with peers.",
    solution: "Engineered a responsive MERN full-stack application with secured JWT authentication, custom REST endpoints, and interactive project cards.",
    keyFeatures: [
      "JWT user authentication and protected routing",
      "RESTful API architecture built on Express & Node.js",
      "MongoDB database modeling for users and posts",
      "Responsive React UI with real-time feedback",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication", "REST API"],
    githubUrl: "https://github.com/alokpr15/devconnect",
    liveDemoUrl: "https://devconnect-alok.vercel.app",
  },
  {
    id: "smart-expense-api",
    title: "Smart Expense Manager & API",
    category: "Web Development / API",
    tagline: "A RESTful backend and dynamic client dashboard for personal budget management.",
    problem: "Users lack a simple, responsive tool to categorize daily expenses and monitor budget limits dynamically.",
    solution: "Developed a Node.js REST API with Express and MongoDB to handle expense operations, categorization metrics, and visual summary reporting.",
    keyFeatures: [
      "REST API design for expense CRUD operations",
      "Category summary and monthly analytics endpoints",
      "Postman tested endpoints with token authentication",
      "Clean visual dashboard with interactive breakdown",
    ],
    techStack: ["JavaScript", "Node.js", "Express.js", "MongoDB", "REST APIs", "Postman"],
    githubUrl: "https://github.com/alokpr15/smart-expense-manager",
    liveDemoUrl: "https://expense-manager-alok.vercel.app",
  },
];

export const PRACTICAL_EXPERIENCE: ExperienceItem[] = [
  {
    title: "Full-Stack Web Development (MERN)",
    description: "Hands-on experience building end-to-end web applications with React.js frontend interfaces, Node.js/Express.js backend logic, and MongoDB database integrations.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    title: "Java Programming & Algorithm Implementation",
    description: "Developing robust software foundations through object-oriented programming (OOP), Data Structures (arrays, lists, trees), and analytical problem solving in Java.",
    skills: ["Java", "OOP", "Data Structures", "Problem Solving"],
  },
  {
    title: "REST API Design & Security",
    description: "Designing RESTful web services, handling JSON web token (JWT) authentication flows, and rigorously testing API endpoints using Postman.",
    skills: ["REST APIs", "JWT", "Postman", "Node.js"],
  },
  {
    title: "AI / GenAI Practical Learning",
    description: "Integrating intelligent API services into web applications to create speech-interactive tools and automated feedback experiences.",
    skills: ["AI APIs", "JavaScript", "React.js", "GenAI Tools"],
  },
];

export const GENAI_SIMULATION = {
  title: "Forage – GenAI Powered Data Analytics Job Simulation",
  date: "November 2025",
  issuer: "Forage",
  highlights: [
    "Exploratory Data Analysis (EDA) to uncover actionable data insights",
    "Predictive Modeling techniques for data-driven forecasting",
    "Data Storytelling to communicate technical findings to stakeholders",
    "AI-driven Strategy Implementation to optimize decision workflows",
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Babu Banarsi Das University, Lucknow",
    period: "2022 – 2026",
    status: "Pursuing",
    details: "Focusing on Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Full Stack Web Technologies.",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "AIC College, Ghazipur",
    period: "2021",
    score: "62.33%",
    details: "Completed higher secondary education in Physics, Chemistry, and Mathematics (PCM).",
  },
  {
    degree: "High School (Class X)",
    institution: "SSP Inter College, Malsa, Ghazipur",
    period: "2019",
    score: "70.16%",
    details: "Completed secondary school education with distinction in Mathematics and Science.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "TCS iON Career Edge – Young Professional",
    issuer: "TCS iON",
    date: "April 2025",
    modules: [
      "Soft Skills",
      "Communication",
      "Interview Skills",
      "Group Discussion",
      "Email Etiquette",
      "Accounting Basics",
      "IT Fundamentals",
      "Introduction to Artificial Intelligence",
    ],
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Forage",
    date: "November 2025",
    modules: [
      "Exploratory Data Analysis",
      "Predictive Modeling",
      "Data Storytelling",
      "AI-driven Strategy Implementation",
    ],
  },
];

export const SOFT_SKILLS = [
  { name: "Problem Solving", desc: "Structured analytical thinking and algorithmic debugging." },
  { name: "Communication", desc: "Clear technical documentation, email etiquette, and presentation." },
  { name: "Leadership", desc: "Initiative in team project coordination and peer problem-solving." },
  { name: "Adaptability", desc: "Quick learner of new frameworks, modern AI tools, and stacks." },
];
