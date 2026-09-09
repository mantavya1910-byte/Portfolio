export interface TimelineItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: 'experience' | 'education' | 'club' | 'hackathon';
  description: string;
  achievements: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: string;
  architectureSummary?: string;
  highlights: string[];
  featured?: boolean;
}

export interface InterestItem {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  iconName: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: string; highlight?: boolean }[];
}

export interface ResumeData {
  personal: {
    name: string;
    tagline: string;
    avatarUrl?: string;
    quote: {
      text: string;
      author: string;
    };
    bioParagraphs: string[];
    university: {
      name: string;
      degree: string;
      gradYear: string;
      location: string;
    };
    contact: {
      email: string;
      github: string;
      githubUsername: string;
      linkedin: string;
      linkedinUsername: string;
      location: string;
      status: string;
    };
  };
  timeline: TimelineItem[];
  projects: ProjectItem[];
  interests: InterestItem[];
  skillsData: SkillCategory[];
  certifications: {
    title: string;
    issuer: string;
    date: string;
    credentialUrl?: string;
    badgeText?: string;
  }[];
}

export const resumeData: ResumeData = {
  personal: {
    name: "Mantavya Sharma",
    tagline: "Computer Science Engineer & Tech Enthusiast | Building Scalable Cloud Systems & Modern Web Experiences.",
    avatarUrl: "/images/profile.jpg",
    quote: {
      text: "Go for it before it's too late.",
      author: ""
    },
    bioParagraphs: [
      "I am a Computer Science & Engineering student at Vellore Institute of Technology (VIT), Chennai, with a deep curiosity for distributed systems, cloud computing, and intelligent software engineering.",
      "I love taking challenging technical problems and transforming them into elegant, performant, and reliable applications. My focus spans architecting serverless pipelines on AWS to building rich, responsive web applications.",
      "Beyond coursework, I am passionate about modern system design, open-source development, and emerging technologies. I thrive on collaborating with peers, building impactful projects, and continuously expanding my engineering horizons."
    ],
    university: {
      name: "Vellore Institute of Technology (VIT), Chennai",
      degree: "B.Tech in Computer Science & Engineering",
      gradYear: "2025 - 2029",
      location: "Chennai, India"
    },
    contact: {
      email: "mantavya.1910@gmail.com",
      github: "https://github.com/mantavya1910-byte",
      githubUsername: "github.com/mantavya1910-byte",
      linkedin: "https://www.linkedin.com/in/mantavya-sharma-25591a373/",
      linkedinUsername: "linkedin.com/in/mantavya-sharma",
      location: "Chennai, India",
      status: "OPEN TO NEW OPPORTUNITIES"
    }
  },
  timeline: [
    {
      id: "exp-hack-1",
      role: "Hackathon Builder & Participant",
      organization: "Resonance 1.0 (48-Hour Hackathon) — SCOPE, VIT Chennai",
      period: "Sept 7 – 9, 2026",
      location: "VIT Chennai",
      type: "hackathon",
      description: "Competed in an intensive 48-hour hackathon addressing Problem Statement 5, architecting and building Lithium — an autonomous SRE self-healing platform.",
      achievements: [
        "Architected full-stack autonomous SRE intelligence platform with Python, FastAPI, SQLite (WAL), and Gemini AI.",
        "Built dynamic HTML5 Canvas topology graph, chaos injector, time-horizon scrubber, and live SSE streaming.",
        "Presented functional digital twin simulation and automated post-mortem reporting engine to jury."
      ],
      skills: ["FastAPI", "Python", "SQLite WAL", "SRE Architecture", "Google Gemini AI", "Chaos Engineering"]
    },
    {
      id: "exp-1",
      role: "Active Member",
      organization: "AVR Club — VIT Chennai",
      period: "2025 - Present",
      location: "VIT Chennai",
      type: "club",
      description: "Engaging in immersive technologies, augmented and virtual reality concepts, and collaborative student initiatives.",
      achievements: [
        "Participating in technical hands-on workshops and emerging technology seminars.",
        "Collaborating with club peers on experimental interactive projects and hackathon ideations.",
        "Contributing to club discussions on real-time rendering, 3D systems, and modern computing interfaces."
      ],
      skills: ["AR/VR Concepts", "Interactive Tech", "Team Collaboration", "Problem Solving"]
    },
    {
      id: "exp-2",
      role: "Active Member",
      organization: "GLA Club — VIT Chennai",
      period: "2025 - Present",
      location: "VIT Chennai",
      type: "club",
      description: "Active member contributing to student networking, technical symposiums, and organizational events.",
      achievements: [
        "Assisting in coordinating club activities, technical discussions, and student meetups.",
        "Building strong peer connections across different engineering batches and domains.",
        "Actively expanding skills in modern software engineering and community leadership."
      ],
      skills: ["Event Coordination", "Peer Networking", "Technical Exploration", "Leadership"]
    },
    {
      id: "edu-1",
      role: "B.Tech in Computer Science & Engineering",
      organization: "Vellore Institute of Technology (VIT), Chennai",
      period: "2025 - 2029",
      location: "Chennai, India",
      type: "education",
      description: "Core academic foundation in Data Structures, Algorithms, Cloud Computing, Operating Systems, Computer Networks, and Object-Oriented Software Design.",
      achievements: [
        "Active participant in collegiate hackathons, technical symposia, and coding challenges.",
        "Exploring AWS Cloud architectures, autonomous operations, and modern full-stack web engineering.",
        "Collaborating with student clubs and developer peer groups on software builds."
      ],
      skills: ["Data Structures", "Algorithms", "Cloud Computing", "C/C++", "Java", "Python", "SQL*Plus"]
    }
  ],
  projects: [
    {
      id: "proj-lithium",
      title: "Lithium — Autonomous SRE & Self-Healing Platform",
      category: "SRE / Distributed Systems & AI",
      description: "An autonomous operations intelligence platform built during Resonance 1.0 (48-hr Hackathon) that detects microservice outages, diagnoses root causes with AI, and executes zero-touch self-healing.",
      longDescription: "Lithium is an enterprise-grade autonomous operations platform engineered during the 48-hour Resonance 1.0 Hackathon (Sept 7–9, 2026) at VIT Chennai. It combines a real-time reactive SRE dashboard with a Python/FastAPI orchestration backend, SQLite 3 WAL persistence, Scikit-learn anomaly scoring, and Google Gemini 2.5 post-mortem intelligence.",
      techStack: ["FastAPI", "Python 3.13", "SQLite 3 (WAL)", "Google Gemini AI", "Scikit-learn", "HTML5 Canvas", "Tailwind CSS"],
      metrics: "Resonance 1.0 (48-Hr Build)",
      architectureSummary: "FastAPI Telemetry Stream -> HTML5 Canvas Topology -> Scikit-learn IsolationForest -> Gemini 2.5 PIR Generator -> SQLite 3 WAL Ledger",
      highlights: [
        "Engineered real-time microservice dependency topology on HTML5 Canvas with live SSE telemetry streams.",
        "Developed chaos injection suite simulating DB deadlocks, Auth pod OOM leaks, and volumetric DDoS surges.",
        "Implemented dual autonomy modes (Hybrid AI-assisted & Full Zero-Touch self-healing) with a safety kill-switch.",
        "Integrated digital twin time-horizon scrubber predicting saturation cliffs up to 12 minutes in advance."
      ],
      featured: true
    },
    {
      id: "proj-parallax",
      title: "Parallax — Unity Interactive Experience",
      category: "Game Engine / Interactive Media",
      description: "An interactive application developed in Unity Engine exploring multi-layered parallax depth mechanics, spatial physics, and C# scripting.",
      longDescription: "Parallax is a real-time interactive application built using the Unity Engine and C# scripting. It implements multi-plane parallax depth illusion, physics simulation, responsive camera viewports, and custom input handlers. Published and playable live on Itch.io.",
      techStack: ["Unity Engine", "C#", "Itch.io", "Game Physics", "2D/3D Math", "Spatial Design"],
      liveUrl: "https://mantavya1910.itch.io/parallax",
      metrics: "Live on Itch.io",
      architectureSummary: "Unity Engine Scene Hierarchy -> Multi-Layered Parallax Scroller -> C# Physics & Input Handlers -> Itch.io Web/Desktop Distribution",
      highlights: [
        "Architected multi-plane parallax depth illusion through synchronized camera viewports.",
        "Programmed core interaction physics, smooth camera movements, and asset controllers using C# in Unity.",
        "Built, packaged, and published the interactive application live for distribution on Itch.io."
      ],
      featured: true
    },
    {
      id: "proj-1",
      title: "Cloud-Deployed Animated Resume",
      category: "Cloud / Web Architecture",
      description: "Interactive editorial portfolio website with fluid spring physics, particle constellation background, and global edge CDN hosting on AWS.",
      longDescription: "An interactive, high-craft developer resume website built with modern frontend tools (React, Tailwind CSS, Framer Motion) and engineered for production deployment to AWS S3 distributed globally through CloudFront CDN with SSL security.",
      techStack: ["AWS CloudFront", "AWS S3", "React", "Tailwind CSS", "Framer Motion", "TypeScript"],
      liveUrl: "http://localhost:3000",
      githubUrl: "https://github.com/mantavya1910-byte",
      metrics: "< 50ms Edge Latency (AWS CDN)",
      architectureSummary: "S3 Static Origin -> CloudFront Global CDN Edge -> Custom Domain & SSL",
      highlights: [
        "Configured for AWS S3 and CloudFront distribution with Origin Access Control (OAC).",
        "Hardware-accelerated canvas particle constellation with mouse physics.",
        "Engineered responsive typography, AMOLED dark mode, and editorial glassmorphic styling."
      ],
      featured: true
    },
    {
      id: "proj-2",
      title: "C++ & Python Systems Project",
      category: "Software Development [WIP]",
      description: "Object-oriented software application focused on algorithmic problem solving, clean architecture, and modular code design.",
      longDescription: "An in-progress software engineering project utilizing C++ and Python to implement core data structures, algorithms, and object-oriented programming patterns. Currently in active development.",
      techStack: ["C++", "Python", "OOP", "Data Structures", "VS Code", "Git"],
      githubUrl: "https://github.com/mantavya1910-byte",
      metrics: "In Active Development",
      architectureSummary: "Modular C++ / Python Architecture with Automated Testing",
      highlights: [
        "Applying Object-Oriented Programming (OOP) paradigms: encapsulation, inheritance, and polymorphism.",
        "Benchmarking algorithmic time and space complexity across core data structures.",
        "Version-controlled repository hosted on GitHub."
      ],
      featured: false
    },
    {
      id: "proj-3",
      title: "SQL*Plus Relational Database System",
      category: "Database Engineering [WIP]",
      description: "Relational database schema modeling, normalization, and complex transactional query optimization built with SQL*Plus.",
      longDescription: "A relational database project engineered to model structured datasets, enforce integrity constraints, and run multi-table joins and subqueries in SQL*Plus.",
      techStack: ["SQL*Plus", "Oracle SQL", "Relational Schema", "Database Normalization"],
      githubUrl: "https://github.com/mantavya1910-byte",
      metrics: "In Active Development",
      architectureSummary: "Normalized Relational DB Schema + Optimized Indexing",
      highlights: [
        "Designed entity-relationship diagrams (ERD) and 3NF database normalization.",
        "Constructed complex multi-table SQL queries, aggregate views, and integrity checks.",
        "Tested schema resilience and data consistency with SQL*Plus."
      ],
      featured: false
    }
  ],
  interests: [
    {
      title: "AR / VR & Immersive Tech",
      subtitle: "Virtual Realities & 3D",
      description: "Exploring augmented and virtual reality paradigms, 3D interaction design, and spatial computing concepts with the AVR Club.",
      tag: "AVR & 3D SYSTEMS",
      iconName: "Sparkles"
    },
    {
      title: "Cloud & Distributed Systems",
      subtitle: "Scalable Infrastructure",
      description: "Fascinated by high-availability cloud architecture, serverless pipelines on AWS, edge CDN acceleration, and DevOps.",
      tag: "AWS & CLOUD",
      iconName: "Cloud"
    },
    {
      title: "Algorithmic Engineering",
      subtitle: "Data Structures & Core CS",
      description: "Deepening problem solving skills in C++, Python, and Java with efficient time-complexity algorithms.",
      tag: "CORE CS & DSA",
      iconName: "Cpu"
    },
    {
      title: "Gaming & Interactive Media",
      subtitle: "Creative Technology",
      description: "Passionate about interactive gameplay mechanics, modern computer graphics, and technical community building with GLA Club.",
      tag: "GLA & INTERACTIVE",
      iconName: "Rocket"
    },
    {
      title: "Database Architecture",
      subtitle: "Relational Modeling",
      description: "Mastering relational database design, query optimization in SQL*Plus, and transactional data consistency.",
      tag: "SQL & DATA",
      iconName: "BookOpen"
    },
    {
      title: "Continuous Learning",
      subtitle: "Engineering Growth",
      description: "Constantly expanding knowledge across new tech stacks, participating in university workshops, and building projects.",
      tag: "GROWTH & EXPLORATION",
      iconName: "Compass"
    }
  ],
  skillsData: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", highlight: true },
        { name: "C++", highlight: true },
        { name: "C", highlight: true },
        { name: "C#", highlight: true },
        { name: "Java", highlight: true },
        { name: "SQL", highlight: true }
      ]
    },
    {
      category: "Web & Frontend",
      skills: [
        { name: "HTML5", highlight: true },
        { name: "Modern CSS3", highlight: true },
        { name: "Responsive UI Design", highlight: false },
        { name: "React & JavaScript (Basics)", highlight: false }
      ]
    },
    {
      category: "Backend, SRE & Cloud",
      skills: [
        { name: "FastAPI", highlight: true },
        { name: "Python", highlight: true },
        { name: "AWS S3 & CloudFront", highlight: true },
        { name: "Google Gemini AI", highlight: true },
        { name: "Scikit-learn", highlight: false },
        { name: "Git & GitHub", highlight: true },
        { name: "VS Code", highlight: true },
        { name: "Command Line / Terminal", highlight: false }
      ]
    },
    {
      category: "Databases & Storage",
      skills: [
        { name: "SQLite 3 (WAL Mode)", highlight: true },
        { name: "SQL*Plus", highlight: true },
        { name: "Oracle SQL", highlight: true },
        { name: "Relational Database Design (3NF)", highlight: false },
        { name: "Object-Oriented Programming (OOP)", highlight: true },
        { name: "Data Structures & Algorithms", highlight: true }
      ]
    }
  ],
  certifications: [
    {
      title: "Data Structure & Algorithms Bootcamp",
      issuer: "GeeksforGeeks (by Mr. Sandeep Jain)",
      date: "2026",
      credentialUrl: "https://media.geeksforgeeks.org/courses/certificates/315144136df70e629412d0e9403c396c.pdf",
      badgeText: "GEEKSFORGEEKS"
    },
    {
      title: "SQL and Relational Databases 101",
      issuer: "Cognitive Class (Powered by IBM Developer Skills Network)",
      date: "August 2026",
      credentialUrl: "https://courses.cognitiveclass.ai/certificates/6f185a13ecba4f6b8bc7abef143cac24",
      badgeText: "IBM / COGNITIVE CLASS"
    },
    {
      title: "B.Tech Computer Science & Engineering",
      issuer: "VIT Chennai",
      date: "2025 - 2029",
      badgeText: "ACADEMIC"
    },
    {
      title: "AWS Cloud Architecture & Web Deployment",
      issuer: "Amazon Web Services (Project Build)",
      date: "2026",
      badgeText: "VERIFIED BUILD"
    }
  ]
};
