export const personalInfo = {
  name: "Mahmoud Mohamed",
  title: "Backend Engineer",
  tagline: "Building Scalable Backend Systems",
  description:
    "Graduate Computer Science student at Nile University specializing in scalable backend systems. Experienced in .NET, Django, and building intelligent, high-performance applications that solve real problems.",
  email: "mahmoudmohamedabdelgelil@gmail.com",
  phone: "+20 106 520 8514",
  github: "https://github.com/mahmoudmohamedabdelgelil125",
  linkedin: "https://www.linkedin.com/in/mahmoud-mohamed-9097a8280/",
  photo: `${import.meta.env.BASE_URL}images/photo-linkedin.jpeg`,
  resume: `${import.meta.env.BASE_URL}resume/Mahmoud_Mohamed_Resume.pdf`,
};

export const stats = [
  {
    number: "5+",
    label: "Projects Built",
  },
  {
    number: "1",
    label: "Year Experience",
  },
];

export const skills = [
  {
    category: "Backend Development",
    icon: "⚡",
    items: [
      "ASP.NET Core (MVC, Web API)",
      "Django & FastAPI",
      "RESTful API Design",
      "Authentication & Authorization",
    ],
  },
  {
    category: "Database Systems",
    icon: "💾",
    items: [
      "SQL Server & PostgreSQL",
      "Entity Framework Core",
      "Database Design & Optimization",
      "LINQ & Complex Queries",
    ],
  },
  {
    category: "Programming Languages",
    icon: "🎯",
    items: [
      "C# (Primary)",
      "Python (Advanced)",
      "OOP & SOLID Principles",
      "Clean Code Architecture",
    ],
  },
  {
    category: "Tools & Practices",
    icon: "🛠️",
    items: [
      "Git Version Control",
      "Docker Containerization",
      "Swagger/OpenAPI",
      "Agile Development",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Quran Application",
    year: "2025",
    description:
      "Backend RESTful API providing full access to Quran data for search, bookmarking, and reading history.",
    highlights: [
      "Indexed and served the complete Quran text across all 114 Surahs via a RESTful API",
      "Implemented advanced search across both Arabic and English text",
      "Built bookmark management for saving and revisiting verses",
      "Tracked per-user reading history",
    ],
    tech: ["ASP.NET Core 8", "Entity Framework", "SQLite", "REST API"],
    icon: "📖",
    github: "https://github.com/MahmoudMohamedAbdelgelil125/QuranWebApp",
  },
  {
    id: 2,
    title: "GradeA — LMS Platform",
    year: "2025",
    description:
      "Full-featured Learning Management System backend with multi-role access control.",
    highlights: [
      "Designed multi-role authentication for students, instructors, and administrators",
      "Built end-to-end course enrollment workflows",
      "Implemented automated grade calculation logic",
      "Modeled academic records relationally in SQL Server",
    ],
    tech: [
      "ASP.NET Core MVC",
      "SQL Server",
      "Identity Framework",
      "Authorization",
    ],
    icon: "🎓",
    github: "https://github.com/MahmoudMohamedAbdelgelil125/GradeA",
  },
  {
    id: 3,
    title: "LectureRAG — AI Retrieval",
    year: "2025",
    description:
      "AI-powered retrieval system for lecture content using retrieval-augmented generation (RAG).",
    highlights: [
      "Processed lecture PDFs into searchable knowledge using advanced text chunking",
      "Implemented semantic search with vector embeddings via ChromaDB",
      "Enabled natural language question answering over lecture material",
      "Built the retrieval pipeline with FastAPI for low-latency responses",
    ],
    tech: ["Python", "FastAPI", "ChromaDB", "Vector Embeddings"],
    icon: "🤖",
    github:
      "https://github.com/MahmoudMohamedAbdelgelil125/LectureRAG-AI-Lecturer-Assistant-Using-RAG",
  },
  {
    id: 4,
    title: "StockDB — Inventory System",
    year: "2025",
    description:
      "Enterprise-grade inventory management backend built on ASP.NET Core Web API.",
    highlights: [
      "Built full CRUD operations for inventory management",
      "Implemented robust input validation and error handling",
      "Modeled efficient database interactions through Entity Framework Core",
      "Designed a SQL Server schema to support enterprise-scale inventory tracking",
    ],
    tech: ["ASP.NET Core Web API", "SQL Server", "EF Core", "Validation"],
    icon: "📦",
    github: "https://github.com/MahmoudMohamedAbdelgelil125/stock-db",
  },
  {
    id: 5,
    title: "SBS — Side-by-Side Broker",
    year: "2026",
    description:
      "Backend contribution to a side-by-side brokerage platform at Limitless Labs, covering a scheduled deal-matching engine and real-time inventory/request reporting.",
    highlights: [
      "Built a deal engine that runs on an hourly schedule to automatically match and process broker deals",
      "Built a reporting module for tracking inventory and requests in real time",
      "Boosted API response time by 15–25% through optimized Django backend services",
      "Cut PostgreSQL query execution time by 20–30% through efficient data modeling",
    ],
    tech: ["Python", "Django REST Framework", "PostgreSQL", "Scheduled Jobs"],
    iconImage: `${import.meta.env.BASE_URL}images/sbs-icon.jpg`,
    github: null,
  },
];

export const experiences = [
  {
    title: "Back End Developer",
    company: "Limitless Labs Egypt — Part-time · Hybrid",
    period: "Mar 2026 – Jul 2026",
    points: [
      "Contributed to backend development of a high-tech MVP at Limitless Labs Egypt, focusing on scalable architecture",
      "Developed backend services using Python and Django, enhancing API response time by 15–25%",
      "Implemented a real-time push notification system with Firebase Cloud Messaging for improved user engagement",
      "Optimized PostgreSQL queries, achieving a 20–30% reduction in query execution time through efficient data modeling",
    ],
  },
  {
    title: ".NET Backend Trainee",
    company: "Route — Internship · On-site",
    period: "Nov 2025 – Jul 2026",
    points: [
      "Developed RESTful APIs using ASP.NET Core Web API",
      "Designed and managed SQL Server databases (ERD, CRUD, stored procedures, indexing)",
      "Implemented Entity Framework Core (Code First & Database First, migrations, relationships)",
      "Applied OOP and SOLID principles using C#.",
      "Implemented Authentication & Authorization using ASP.NET Identity & JWT",
      "Built backend modules for E-commerce systems (Products, Orders, Payments).",
    ],
  },
  {
    title: "Backend Development Intern",
    company: "Telecom Egypt (WE) — Training & Development Sector",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Designed relational database schemas for internal backend systems under technical supervision",
      "Implemented backend services using ASP.NET Core following industry best practices",
      "Applied SOLID principles and clean code practices to ensure maintainable, scalable solutions",
      "Utilized Entity Framework and LINQ for efficient database operations and complex queries",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Nile University",
    gpa: "3.99 / 4.0",
    period: "Oct 2022 – Jun 2026",
    points: [
      "Specialized in backend engineering and software architecture",
      "Completed coursework in data structures, algorithms, and database systems",
      "Built multiple full-stack projects demonstrating technical proficiency",
      "Maintained academic excellence while developing practical engineering skills",
    ],
  },
];
