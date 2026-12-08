export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  subtitle: string;
  iconKey:
    | "python"
    | "java"
    | "sql"
    | "pandas"
    | "numpy"
    | "matplotlib"
    | "mysql"
    | "snowflake"
    | "powerbi"
    | "excel"
    | "html"
    | "css"
    | "javascript"
    | "springboot";
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "purple" | "cyan";
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveDemoUrl: string;
  isPlaceholderLinks: boolean;
  metricsBadge: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  graduationYear: string;
  academicDetails: string;
  highlights: string[];
}

export type AchievementCategory =
  | "Technical Certifications"
  | "Online Courses"
  | "Workshops"
  | "Academic Achievements";

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: AchievementCategory;
  status: string;
  description: string;
  credentialUrl?: string;
}

export const siteConfig = {
  name: "Praveen Gandham",
  shortName: "PG",
  roleTitles: [
    "Aspiring Data Analyst",
    "Python Developer",
    "SQL Developer",
    "Data Enthusiast",
  ],
  heroDescription:
    "I'm an Electronics and Communication Engineering graduate passionate about transforming raw data into meaningful insights. I work with Python, SQL, Excel, and Power BI to analyze data, discover patterns, and build interactive dashboards.",
  availabilityBadge: "Open to Entry-Level Data Analyst & Python Developer Roles",
  location: "Hyderabad, India",
  email: "praveengandham277@gmail.com",
  resumeUrl: "/Praveen_Gandham_Resume.pdf",
  resumeFileName: "Praveen_Gandham_Resume.pdf",
  socials: {
    // Update these URLs with your exact GitHub and LinkedIn profile URLs
    github: "https://github.com/praveengandham",
    linkedin: "https://www.linkedin.com/in/praveengandham",
  },
  seo: {
    title: "Praveen Gandham | Data Analyst & Python Developer Portfolio",
    description:
      "Portfolio of Praveen Gandham, an Electronics and Communication Engineering graduate skilled in Python, SQL, Snowflake, Power BI, and Excel for data analytics and interactive dashboards.",
    keywords: [
      "Praveen Gandham",
      "Data Analyst Portfolio",
      "Python Developer",
      "SQL Developer",
      "Power BI",
      "Snowflake",
      "Pandas",
      "NumPy",
      "Hyderabad",
    ],
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const aboutData = {
  paragraphs: [
    "I'm an enthusiastic and detail-oriented aspiring Data Analyst with a background in Electronics and Communication Engineering. I have practical knowledge of Python, SQL, Excel, Power BI, and data analysis libraries. I enjoy cleaning datasets, performing exploratory data analysis, building dashboards, and extracting meaningful business insights.",
    "I continuously work on improving my technical skills through practical projects and hands-on learning.",
  ],
  technicalInterests: [
    "Exploratory Data Analysis (EDA) & Data Cleaning",
    "SQL Query Optimization & Cloud Data Warehousing",
    "Interactive Business Intelligence Dashboards (Power BI & Excel)",
    "Python Automation & Backend Foundations",
  ],
  careerGoals:
    "Seeking an entry-level Data Analyst or Python Developer role where I can apply structured problem-solving, analytical rigor, and visualization skills to drive measurable business decisions.",
  stats: [
    {
      label: "Datasets Analyzed",
      value: "10,000+",
      detail: "Records cleaned, validated & modeled across projects",
    },
    {
      label: "Core Projects",
      value: "03",
      detail: "End-to-end BI, Snowflake & Python analytics builds",
    },
    {
      label: "Technical Stack",
      value: "14+",
      detail: "Tools spanning Python, SQL, BI & Web foundations",
    },
    {
      label: "B.Tech Aggregate",
      value: "74%",
      detail: "Electronics & Communication Engineering (2022–2026)",
    },
  ] satisfies StatItem[],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages for scripting, querying, and application logic.",
    accent: "purple",
    skills: [
      { name: "Python", subtitle: "Scripting & Data Pipelines", iconKey: "python" },
      { name: "Java", subtitle: "Object-Oriented Programming", iconKey: "java" },
      { name: "SQL", subtitle: "Joins, CTEs & Aggregations", iconKey: "sql" },
    ],
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description: "Libraries for cleaning, wrangling, and exploratory analysis.",
    accent: "cyan",
    skills: [
      { name: "Pandas", subtitle: "DataFrames & Transformation", iconKey: "pandas" },
      { name: "NumPy", subtitle: "Numerical Computing", iconKey: "numpy" },
      { name: "Matplotlib", subtitle: "Statistical Plotting", iconKey: "matplotlib" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational storage and cloud data warehousing.",
    accent: "purple",
    skills: [
      { name: "MySQL", subtitle: "Relational Schema & Queries", iconKey: "mysql" },
      { name: "Snowflake", subtitle: "Cloud Data Warehouse", iconKey: "snowflake" },
    ],
  },
  {
    id: "visualization",
    title: "Visualization",
    description: "Interactive dashboards, KPIs, and executive reporting.",
    accent: "cyan",
    skills: [
      { name: "Power BI", subtitle: "DAX, Power Query & Reports", iconKey: "powerbi" },
      { name: "Microsoft Excel", subtitle: "Pivot Tables & Dashboards", iconKey: "excel" },
    ],
  },
  {
    id: "development",
    title: "Development",
    description: "Web fundamentals and backend service foundations.",
    accent: "purple",
    skills: [
      { name: "HTML", subtitle: "Semantic Markup", iconKey: "html" },
      { name: "CSS", subtitle: "Responsive Layouts", iconKey: "css" },
      { name: "JavaScript", subtitle: "Interactive Logic", iconKey: "javascript" },
      { name: "Spring Boot", subtitle: "Java Backend Framework", iconKey: "springboot" },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "flipkart-sales-dashboard",
    title: "Flipkart Sales Dashboard",
    category: "Business Intelligence",
    description:
      "Developed an interactive sales dashboard to analyze revenue, orders, customer behavior, product performance, and geographical sales trends.",
    technologies: ["Power BI", "Excel", "SQL"],
    features: [
      "Revenue analysis",
      "Monthly sales trends",
      "Category-wise performance",
      "Top-selling products",
      "City-wise revenue analysis",
      "Interactive filters",
    ],
    image: "/images/projects/flipkart-dashboard.svg",
    imageAlt:
      "Flipkart Sales Dashboard mockup showing monthly revenue trend, category breakdown, and city-wise sales filters",
    // Replace with actual GitHub repository and live dashboard links
    githubUrl: "https://github.com/praveengandham/flipkart-sales-dashboard",
    liveDemoUrl: "https://github.com/praveengandham/flipkart-sales-dashboard#live-demo",
    isPlaceholderLinks: true,
    metricsBadge: "BI & Revenue Insights",
  },
  {
    id: "ecommerce-analytics",
    title: "E-commerce Analytics",
    category: "Cloud Data Warehouse",
    description:
      "Designed an e-commerce analytics project using Snowflake to organize and analyze customer, product, and order-related information.",
    technologies: ["Snowflake", "SQL", "Power BI"],
    features: [
      "Database schema design",
      "SQL queries",
      "Data transformation",
      "Business insights",
      "Power BI visualization",
    ],
    image: "/images/projects/ecommerce-analytics.svg",
    imageAlt:
      "E-commerce Analytics architecture visual showing Snowflake schema design, SQL transformations, and Power BI KPIs",
    // Replace with actual GitHub repository and live dashboard links
    githubUrl: "https://github.com/praveengandham/ecommerce-snowflake-analytics",
    liveDemoUrl: "https://github.com/praveengandham/ecommerce-snowflake-analytics#live-demo",
    isPlaceholderLinks: true,
    metricsBadge: "10,000+ Order Records",
  },
  {
    id: "python-data-analysis",
    title: "Python Data Analysis",
    category: "Exploratory Data Analysis",
    description:
      "Performed exploratory data analysis using Python libraries to clean, transform, analyze, and visualize structured datasets.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
    features: [
      "Missing value & outlier handling",
      "Data cleaning & validation",
      "Statistical summary & aggregation",
      "Distribution & correlation charts",
      "Reproducible EDA notebooks",
    ],
    image: "/images/projects/python-eda.svg",
    imageAlt:
      "Python Exploratory Data Analysis mockup displaying Pandas data pipeline and Matplotlib visual distributions",
    // Replace with actual GitHub repository and live notebook links
    githubUrl: "https://github.com/praveengandham/python-exploratory-data-analysis",
    liveDemoUrl: "https://github.com/praveengandham/python-exploratory-data-analysis#notebook",
    isPlaceholderLinks: true,
    metricsBadge: "EDA & Visualization",
  },
];

// Editable education configuration — update institution, graduationYear, or academicDetails anytime
export const educationData: EducationItem[] = [
  {
    id: "btech-ece",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Communication Engineering",
    institution: "CMR Engineering College",
    location: "Hyderabad, India",
    graduationYear: "2022 – 2026",
    academicDetails: "Aggregate: 74% • Core focus on analytical problem-solving and engineering mathematics.",
    highlights: [
      "Applied structured analytical thinking from ECE signal & systems coursework to data modeling.",
      "Built hands-on analytics projects using Python, SQL, Snowflake, Power BI, and Excel alongside academics.",
    ],
  },
];

// Editable achievements & certifications — only verified items from resume are listed; add workshops or awards as earned
export const achievementsData: AchievementItem[] = [
  {
    id: "nptel-python",
    title: "Programming in Python",
    issuer: "NPTEL",
    category: "Technical Certifications",
    status: "Certified",
    description:
      "Completed structured coursework and proctored evaluation covering Python programming fundamentals, data structures, and problem solving.",
  },
  {
    id: "iitb-mysql",
    title: "MySQL Training — Certificate of Completion",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    category: "Online Courses",
    status: "Completed",
    description:
      "Hands-on database training covering relational schema creation, SQL querying, joins, constraints, and data manipulation in MySQL.",
  },
  {
    id: "tcs-ion-career-edge",
    title: "TCS iON Career Edge — Young Professional",
    issuer: "TCS iON",
    category: "Online Courses",
    status: "Completed",
    description:
      "Professional development program focused on business communication, analytical reasoning, and workplace readiness.",
  },
];

export const achievementCategoryNotes: Record<AchievementCategory, string> = {
  "Technical Certifications":
    "Verified technical certifications earned through accredited assessments.",
  "Online Courses":
    "Structured courses and technical training programs completed.",
  Workshops:
    "Editable section — add hands-on data, SQL, or Python workshops attended.",
  "Academic Achievements":
    "Editable section — add hackathons, academic honors, or project recognitions.",
};
