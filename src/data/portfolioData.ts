export const profile = {
  name: "Muhammad Shehzad",
  role: "AI & IT Engineer | Full-Stack Web Developer",
  tagline: "Computer Science undergraduate & former AI & IT Engineering Intern at BigBrainWay, building fast web applications with Astro, React, Firebase, and real-time Computer Vision systems in Python.",
  location: "Jalbai, Swabi (23600), Khyber Pakhtunkhwa, Pakistan",
  university: "Northern University, Nowshera, KPK, Pakistan",
  email: "ms6694591@gmail.com",
  phone: "+92 311 9920347",
  linkedin: "https://www.linkedin.com/in/muhammad-shehzad-9792743a4",
  avatar: "/images/profile.png",
  cvPath: "/Muhammad-Shehzad-CV.pdf",
  dob: "12 April 2005",
  nationality: "Pakistani"
};

export const experience = [
  {
    role: "AI & IT Engineer Intern",
    company: "BigBrainWay",
    period: "16 June 2026 – 16 August 2026 (2 Months)",
    type: "Internship",
    summary: "Completed a two-month AI & IT Engineering internship focused on modern web engineering, cloud backend integration, and AI-assisted development workflows.",
    highlights: [
      "Engineered and delivered a production-ready responsive website using Astro for the frontend architecture and Firebase for backend services and deployment.",
      "Implemented clean, component-based UI layouts, dynamic data integration, and cloud-hosted authentication/database features with Firebase.",
      "Collaborated on IT and AI engineering deliverables while optimizing page load speed and frontend performance."
    ],
    tech: ["Astro", "Firebase", "TypeScript", "Tailwind CSS", "AI & IT Engineering"]
  }
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "Northern University, Nowshera, KPK, Pakistan",
    period: "09/09/2024 – Current",
    level: "EQF Level 6",
    website: "https://www.northern.edu.pk",
    highlights: [
      "Programming Fundamentals",
      "Data Structures and Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems",
      "Software Engineering",
      "Operating Systems",
      "Computer Networks",
      "Web Development",
      "Artificial Intelligence",
      "Problem Solving & Analytical Skills"
    ]
  },
  {
    degree: "Higher Secondary School Certificate (HSSC)",
    institution: "GHSS Ayub Khan Killi, Swabi, KPK, Pakistan",
    period: "03/05/2022 – 16/07/2024",
    level: "EQF Level 4",
    highlights: ["Pre-Medical / Computer Science Foundations", "Mathematics & Analytical Reasoning"]
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "GHSS Ayub Khan Killi, Swabi, Pakistan",
    period: "16/06/2020 – 08/08/2022",
    level: "EQF Level 3",
    highlights: ["Science Group", "Foundational Computing & Mathematics"]
  }
];

export const projects = [
  {
    title: "BigBrainWay Internship Web Platform",
    period: "16/06/2026 – 16/08/2026",
    category: "Web Development",
    featured: true,
    summary: "Full-featured web application built during my AI & IT Engineer internship at BigBrainWay using an Astro frontend and Firebase backend.",
    details: [
      "Developed fast, modular frontend pages and reusable UI components with Astro and Tailwind CSS.",
      "Integrated Firebase backend services (Firestore, Authentication, and Hosting) for real-time data management."
    ],
    tech: ["Astro", "Firebase", "JavaScript", "Tailwind CSS", "HTML5/CSS3"]
  },
  {
    title: "Object and Color Detection System",
    period: "17/05/2026 – Current",
    category: "AI & Computer Vision",
    featured: true,
    summary: "Real-time computer vision pipeline engineered to detect, classify, and track objects and color profiles from live video streams.",
    details: [
      "Implemented image processing and color-space filtering techniques for accurate live-frame detection and tracking.",
      "Optimized frame processing loops in Python for smooth real-time visual feedback and diagnostics."
    ],
    tech: ["Python", "OpenCV", "NumPy", "Computer Vision"]
  },
  {
    title: "Hand Gesture Controlled Car (ML)",
    period: "09/10/2025 – 14/12/2025",
    category: "AI & Computer Vision",
    featured: true,
    summary: "Interactive machine-learning vision system that translates real-time hand landmarks into vehicle steering commands.",
    details: [
      "Built real-time hand landmark detection using MediaPipe and OpenCV to recognize directional gestures (forward, backward, left, right, stop).",
      "Integrated Pygame simulation feedback with low-latency gesture classification and debugging tools."
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pygame"]
  },
  {
    title: "Full-Stack MERN & Relational Web Apps",
    period: "2025 – Current",
    category: "Web Development",
    featured: false,
    summary: "Responsive, component-driven web platforms combining React frontends with Node/Express APIs and SQL/NoSQL databases.",
    details: [
      "Architected reusable UI systems with React, TypeScript, Tailwind CSS, MUI 5, and Styled Components.",
      "Built RESTful backend APIs with Node.js, Express.js, MongoDB, MySQL, and PostgreSQL."
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "MySQL"]
  }
];

export const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building accessible, responsive, and fast user interfaces.",
    skills: ["Astro", "React.js", "React Router", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Sass", "MUI 5", "Styled Components"]
  },
  {
    title: "Backend, Cloud & APIs",
    description: "Designing scalable server-side logic, cloud backends, and RESTful services.",
    skills: ["Firebase", "Node.js", "Express.js", "NPM", "REST APIs", "Java", "Software Engineering"]
  },
  {
    title: "Databases",
    description: "Structuring, querying, and managing relational and document stores.",
    skills: ["Firebase Firestore", "MongoDB", "PostgreSQL", "MySQL", "SQL", "Database Design"]
  },
  {
    title: "AI, Machine Learning & Computer Vision",
    description: "Developing real-time vision pipelines and ML/NLP prototypes.",
    skills: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pygame", "NLP Basics", "Machine Learning Fundamentals"]
  },
  {
    title: "Tools & DevOps",
    description: "Version control, containerization, and collaborative workflows.",
    skills: ["Git", "GitHub", "GitLab", "Docker", "Linux / OS Fundamentals"]
  }
];

export const languages = [
  { name: "Pashto", level: "Mother Tongue", badge: "Native" },
  { name: "Urdu", level: "Proficient User (C2)", badge: "C2" },
  { name: "English", level: "Reading & Writing: C2 | Spoken: B2", badge: "B2 / C2" }
];
