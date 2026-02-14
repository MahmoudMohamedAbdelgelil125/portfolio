export const personalInfo = {
  name: "Mahmoud Mohamed",
  title: "Backend Engineer",
  tagline: "Building Scalable Backend Systems",
  description: "Senior Computer Science student at Nile University specializing in scalable backend systems. Experienced in .NET, Django, and building intelligent, high-performance applications that solve real problems.",
  email: "mahmoudmohamedabdelgelil@gmail.com",
  phone: "+20 106 520 8514",
  github: "https://github.com/mahmoudmohamedabdelgelil125",
  linkedin: "https://linkedin.com/in/mahmoudmohamedabdelgelil125",
  photo: "/images/photo-linkedin.jpeg"
};

export const stats = [
  {
    number: "5+",
    label: "Projects Built"
  },
  {
    number: "1",
    label: "Year Experience"
  }
];

export const skills = [
  {
    category: 'Backend Development',
    icon: '⚡',
    items: [
      'ASP.NET Core (MVC, Web API)',
      'Django & FastAPI',
      'RESTful API Design',
      'Authentication & Authorization'
    ]
  },
  {
    category: 'Database Systems',
    icon: '💾',
    items: [
      'SQL Server & PostgreSQL',
      'Entity Framework Core',
      'Database Design & Optimization',
      'LINQ & Complex Queries'
    ]
  },
  {
    category: 'Programming Languages',
    icon: '🎯',
    items: [
      'C# (Primary)',
      'Python (Advanced)',
      'OOP & SOLID Principles',
      'Clean Code Architecture'
    ]
  },
  {
    category: 'Tools & Practices',
    icon: '🛠️',
    items: [
      'Git Version Control',
      'Docker Containerization',
      'Swagger/OpenAPI',
      'Agile Development'
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: 'Quran Application',
    year: '2025',
    description: 'Comprehensive backend RESTful API providing access to complete Quran data. Features advanced search capabilities across Arabic and English text, bookmark management, and reading history tracking for all 114 Surahs.',
    tech: ['ASP.NET Core 8', 'Entity Framework', 'SQLite', 'REST API'],
    icon: '📖',
    github: 'https://github.com/MahmoudMohamedAbdelgelil125/QuranWebApp'
  },
  {
    id: 2,
    title: 'GradeA — LMS Platform',
    year: '2025',
    description: 'Full-featured Learning Management System supporting multi-role authentication (students, instructors, administrators). Implements complex business logic for course enrollment, grade calculation, and academic record management.',
    tech: ['ASP.NET Core MVC', 'SQL Server', 'Identity Framework', 'Authorization'],
    icon: '🎓',
    github: 'https://github.com/MahmoudMohamedAbdelgelil125/GradeA'
  },
  {
    id: 3,
    title: 'LectureRAG — AI Retrieval',
    year: '2025',
    description: 'Intelligent information retrieval system leveraging semantic search and vector embeddings. Processes lecture PDFs and enables natural language question answering through advanced text chunking techniques.',
    tech: ['Python', 'FastAPI', 'ChromaDB', 'Vector Embeddings'],
    icon: '🤖',
    github: 'https://github.com/MahmoudMohamedAbdelgelil125/LectureRAG-AI-Lecturer-Assistant-Using-RAG'
  },
  {
    id: 4,
    title: 'StockDB — Inventory System',
    year: '2025',
    description: 'Enterprise-grade inventory management backend with comprehensive CRUD operations. Features robust input validation, error handling, and efficient database interactions through Entity Framework Core.',
    tech: ['ASP.NET Core Web API', 'SQL Server', 'EF Core', 'Validation'],
    icon: '📦',
    github: 'https://github.com/MahmoudMohamedAbdelgelil125/stock-db'
  }
];

export const experiences = [
  {
    title: 'Backend Development Intern',
    company: 'Telecom Egypt (WE) — Training & Development Sector',
    period: 'Jul 2025 – Sep 2025',
    points: [
      'Designed relational database schemas for internal backend systems under technical supervision',
      'Implemented backend services using ASP.NET Core following industry best practices',
      'Applied SOLID principles and clean code practices to ensure maintainable, scalable solutions',
      'Utilized Entity Framework and LINQ for efficient database operations and complex queries'
    ]
  },
  {
    title: 'Computer Science Student',
    company: 'Nile University — GPA: 3.99 / 4.00',
    period: 'Oct 2022 – Jun 2026',
    points: [
      'Specialized in backend engineering and software architecture',
      'Completed coursework in data structures, algorithms, and database systems',
      'Built multiple full-stack projects demonstrating technical proficiency',
      'Maintained academic excellence while developing practical engineering skills'
    ]
  }
];
