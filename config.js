/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION FILE — NAGIREDDY HEMANTH REDDY
 * Synchronized 100% with Official Resume & Verified Credentials
 * ============================================================================
 */

const CONFIG = {
  // Personal Details
  personal: {
    name: "Nagireddy Hemanth Reddy",
    logoText: "Hemanth",
    logoAccent: "Reddy",
    designation: [
      "Software Developer",
      "Python Developer",
      "Computer Science Engineering Student",
      "Full Stack Web Enthusiast"
    ],
    shortIntro: "Computer Science undergraduate with a strong foundation in Python, SQL, HTML, CSS, and JavaScript, along with hands-on experience developing responsive web applications and AI projects.",
    aboutBio: "Computer Science undergraduate with a strong foundation in Python, SQL, HTML, CSS, and JavaScript, along with hands-on experience in developing responsive web applications and AI-assisted projects. Passionate about software development, problem-solving, and building practical solutions. Seeking an entry-level Software Developer role where I can apply my technical skills, contribute to real-world projects, and continuously grow as a software engineer.",
    careerGoal: "Seeking an entry-level Software Developer role where I can apply my technical skills, contribute to real-world projects, and continuously grow as a software engineer.",
    educationSummary: "B.Tech (CSE) at VEMU Institute of Technology (2023–2027) with CGPA: 8.75/10. Intermediate at S.G.P Junior College (93.9%), SSC at Sri Venkateswara High School (99%).",
    interestsSummary: "Python Development, AI Workflows, Object-Oriented Programming (OOP), DBMS & SQL Databases, Data Structures & Responsive Web Engineering.",
    location: "Donakonda, Andhra Pradesh",
    email: "hemanthreddy19982@gmail.com",
    phone: "+91 6303013939",
    github: "https://github.com/hemanthreddy19982",
    linkedin: "https://www.linkedin.com/in/nagireddy-hemanth-reddy/",
    resumeLink: "assets/resume/Nagireddy_Hemanth_Reddy_Resume.pdf"
  },

  // Stats / Counters from Official Resume
  stats: [
    { label: "B.Tech CGPA", value: 8.75, suffix: " / 10" },
    { label: "SSC Score", value: 99, suffix: "%" },
    { label: "Intermediate Score", value: 93.9, suffix: "%" },
    { label: "Projects Completed", value: 5, suffix: "+" }
  ],

  // Technical Skills (Exact Match to Resume)
  skills: {
    programming: [
      { name: "Python", icon: "fa-brands fa-python", color: "#3776AB", description: "OOPs, Automation, Flask, Core Logic" },
      { name: "SQL", icon: "fa-solid fa-database", color: "#4479A1", description: "Queries, Relational Schemas & Joins" },
      { name: "Java (Basic)", icon: "fa-brands fa-java", color: "#007396", description: "Core Java & OOP Concepts" },
      { name: "JavaScript", icon: "fa-brands fa-js", color: "#F7DF1E", description: "ES6+, DOM Manipulation, Async JS" }
    ],
    frontend: [
      { name: "HTML5", icon: "fa-brands fa-html5", color: "#E34F26", description: "Semantic Markup, Accessibility & Structure" },
      { name: "CSS3", icon: "fa-brands fa-css3-alt", color: "#1572B6", description: "Responsive Web Design, Flexbox, Grid" }
    ],
    backend: [
      { name: "MySQL", icon: "fa-solid fa-database", color: "#00758F", description: "DBMS, Relational Schemas, Data Storage" },
      { name: "Flask", icon: "fa-solid fa-server", color: "#2E7D6B", description: "Python Web APIs & Services" }
    ],
    tools: [
      { name: "Git", icon: "fa-brands fa-git-alt", color: "#F05032", description: "Version Control & Branching" },
      { name: "GitHub", icon: "fa-brands fa-github", color: "#181717", description: "Repository Management & Hosting" },
      { name: "VS Code", icon: "fa-solid fa-code", color: "#007ACC", description: "Development Environment & Debugging" },
      { name: "OOP & DBMS", icon: "fa-solid fa-cubes", color: "#2E7D6B", description: "Object-Oriented Programming & Database Systems" },
      { name: "Data Structures", icon: "fa-solid fa-diagram-project", color: "#C88B3A", description: "Core DS Algorithms & Problem Solving" }
    ]
  },

  // Soft Skills & Languages
  softSkills: [
    "Problem Solving",
    "Communication",
    "Teamwork",
    "Analytical Thinking",
    "Adaptability"
  ],
  languages: ["English", "Telugu"],

  // Projects List
  projects: [
    {
      id: "resume-builder",
      title: "Fresher Resume Builder SaaS",
      categoryKey: "fullstack",
      categoryName: "Full Stack Web Application",
      description: "An intuitive web application allowing users to generate ATS-friendly professional resumes with real-time interactive preview and instant PDF export.",
      techStack: ["Python", "Flask", "JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/hemanthreddy19982/Resume_Builder",
      liveDemo: "https://resume-builder-alpha-lac.vercel.app/",
      featured: true,
      imageGradient: "linear-gradient(135deg, #2E7D6B 0%, #236354 100%)"
    },
    {
      id: "ai-chatbot",
      title: "AI Customer Support Chatbot",
      categoryKey: "python",
      categoryName: "Python & AI Application",
      description: "An intelligent conversational chatbot application designed for real-time customer query resolution with contextual intent matching and responsive UI.",
      techStack: ["Python", "Flask", "JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/hemanthreddy19982/AI_Chatbot",
      liveDemo: "https://ai-chatbot-three-brown.vercel.app/",
      featured: true,
      imageGradient: "linear-gradient(135deg, #C88B3A 0%, #2E7D6B 100%)"
    },
    {
      id: "smart-calculator",
      title: "Smart Converter & Calculator",
      categoryKey: "web",
      categoryName: "Frontend Web Application",
      description: "Developed a responsive calculator with scientific calculations, currency, temperature, distance and calorie converters using HTML, CSS and JavaScript.",
      techStack: ["JavaScript", "HTML5", "CSS3", "Responsive UI"],
      github: "https://github.com/hemanthreddy19982/Smart_Calculator",
      liveDemo: "https://hemanthreddy19982.github.io/Smart_Calculator/",
      featured: false,
      imageGradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)"
    },
    {
      id: "aa-gifts",
      title: "AA Gifts and Laser Craft",
      categoryKey: "web",
      categoryName: "E-Commerce Business Website",
      description: "A production business website for AA Gifts and Laser Craft featuring customized laser craft products, gift catalog showcase, and business branding.",
      techStack: ["HTML5", "CSS3", "JavaScript", "E-Commerce"],
      github: "https://github.com/hemanthreddy19982/",
      liveDemo: "https://aagiftsandlasercraft.com/",
      featured: false,
      imageGradient: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)"
    }
  ],

  // Real Education Timeline (Exact Resume Match)
  education: [
    {
      degree: "B.Tech (CSE)",
      institution: "VEMU Institute of Technology",
      year: "2023 — 2027",
      score: "CGPA: 8.75 / 10",
      status: "Pursuing B.Tech",
      details: "Computer Science undergraduate focusing on Python, Data Structures, Database Systems (DBMS), OOP, and Web Applications."
    },
    {
      degree: "Intermediate (MPC)",
      institution: "S.G.P Junior College",
      year: "2023",
      score: "93.9%",
      status: "Completed",
      details: "Specialized in Mathematics, Physics, and Chemistry."
    },
    {
      degree: "SSC (Class X)",
      institution: "Sri Venkateswara High School",
      year: "2021",
      score: "99%",
      status: "Completed",
      details: "Secondary School Certificate with distinction in Mathematics and Science."
    }
  ],

  // Certifications (Exact Resume & Verified Credentials Match)
  certifications: [
    {
      id: "fcc-responsive-web",
      title: "Responsive Web Design Developer Certification",
      issuer: "freeCodeCamp.org",
      date: "June 17, 2025",
      detail: "300 Hours Coursework",
      credentialId: "hemanthreddyn/responsive-web-design",
      description: "Certified proficiency in HTML5, CSS3, Flexbox, CSS Grid, Responsive Layout Architecture, and Web Accessibility standards.",
      image: "assets/certificates/freecodecamp_responsive_web_design.png",
      pdf: "assets/certificates/freecodecamp_responsive_web_design.pdf",
      verifyUrl: "https://freecodecamp.org/certification/hemanthreddyn/responsive-web-design",
      tags: ["HTML5", "CSS3", "Responsive Web Design", "Web Accessibility"],
      icon: "fa-brands fa-free-code-camp",
      badgeColor: "#0a0a23"
    },
    {
      id: "ibm-prompt-engineering",
      title: "AI0131EN: Introduction to Prompt Engineering",
      issuer: "IBM (offered via edX)",
      date: "April 18, 2024",
      detail: "Valid Credential ID: 735d8efabaa141d480c61f1c031d5fc1",
      credentialId: "735d8efabaa141d480c61f1c031d5fc1",
      description: "Verified certificate in Prompt Engineering fundamentals, Large Language Models (LLMs), AI prompt optimization, and generative AI patterns.",
      image: "assets/certificates/ibm_prompt_engineering.png",
      pdf: "assets/certificates/ibm_prompt_engineering.pdf",
      verifyUrl: "assets/certificates/ibm_prompt_engineering.pdf",
      tags: ["Prompt Engineering", "Generative AI", "IBM", "edX"],
      icon: "fa-solid fa-brain",
      badgeColor: "#052147"
    },
    {
      id: "ai-creativity-gen-models",
      title: "AI Creativity: Exploring Generative Models",
      issuer: "AI Certification",
      date: "Certified",
      detail: "Generative AI Models & Prompt Engineering",
      credentialId: "ai-creativity-generative-models",
      description: "Explored generative AI model architecture, prompt techniques, and AI-driven creative workflows.",
      image: "assets/certificates/ibm_prompt_engineering.png",
      pdf: "assets/certificates/ibm_prompt_engineering.pdf",
      verifyUrl: "https://github.com/hemanthreddy19982",
      tags: ["Generative AI", "AI Models", "Prompt Design"],
      icon: "fa-solid fa-wand-magic-sparkles",
      badgeColor: "#2E7D6B"
    }
  ]
};
