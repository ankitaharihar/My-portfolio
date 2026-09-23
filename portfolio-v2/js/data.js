/**
 * data.js
 * ------------------------------------------------------------------
 * All editable portfolio content lives here so the site can be updated
 * without touching markup, styles, or logic.
 *
 * NOTE FOR ANKITA:
 * Search this file for "TODO" to find every placeholder that still
 * needs a real value (resume file, live demo links, certificates,
 * repo URLs that couldn't be verified automatically).
 * ------------------------------------------------------------------
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Ankita Harihar",
    shortName: "Ani",
    role: "Computer Science Engineer",
    tagline: "Software Developer · AI/ML Enthusiast",
    email: "ankitaharihar81email@example.com", // TODO: replace with the email you want publicly listed
    github: "https://github.com/ankitaharihar",
    linkedin: "https://www.linkedin.com/in/ankita-harihar/",
    resumePath: "assets/resume/Ankita Harihar AIML.pdf", // TODO: add your resume PDF at this path
    location: "Pune, Maharashtra, India",
    status: "Open to Software / AI Opportunities",
  },

  quickStats: [
    { value: "5+", label: "Projects built" },
    { value: "10+", label: "Technologies used" },
    { value: "AI + Full Stack", label: "Primary focus" },
    { value: "2026", label: "CSE graduate" },
  ],

  skills: [
    {
      category: "Programming",
      items: [
        { name: "Python", note: "Backend development, automation and AI applications" },
        { name: "Java", note: "Object-oriented programming, backend development and DSA" },
        { name: "JavaScript", note: "Interactive web applications and frontend development" },
        { name: "TypeScript", note: "Type-safe development for scalable web applications" },
        { name: "SQL", note: "Database queries, data manipulation and relational databases" },
        { name: "HTML", note: "Semantic structure and accessible web interfaces" },
        { name: "CSS", note: "Responsive layouts, styling and modern UI design" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", note: "Component-based frontend development" },
        { name: "TypeScript", note: "" },
        { name: "Vite", note: "" },
        { name: "Tailwind CSS", note: "" },
        { name: "Framer Motion", note: "" },
        { name: "React Three Fiber", note: "" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "FastAPI", note: "High-performance REST APIs and backend services" },
        { name: "Flask", note: "" },
        { name: "Node.js", note: "" },
        { name: "Express.js", note: "" },
        { name: "REST APIs", note: "" },
        { name: "SQLAlchemy", note: "" },
        { name: "Pydantic", note: "" },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "PostgreSQL", note: "" },
        { name: "MongoDB", note: "" },
        { name: "SQLite", note: "" },
        { name: "ChromaDB", note: "Vector storage and semantic search" },
      ],
    },
    {
      category: "AI / GenAI",
      items: [
        { name: "LLMs", note: "" },
        { name: "RAG", note: "Retrieval-augmented generation pipelines" },
        { name: "Embeddings", note: "" },
        { name: "Vector Databases", note: "" },
        { name: "LangChain", note: "LLM workflows and retrieval-based applications" },
        { name: "Prompt Engineering", note: "" },
        { name: "OpenRouter API", note: "" },
      ],
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Git", note: "" },
        { name: "GitHub", note: "" },
        { name: "Postman", note: "" },
        { name: "VS Code", note: "" },
        { name: "Linux", note: "" },
        { name: "Render", note: "" },
        { name: "Netlify", note: "" },
      ],
    },
    {
      category: "Core Concepts",
      items: [
        { name: "OOP", note: "" },
        { name: "DSA", note: "" },
        { name: "REST API Design", note: "" },
        { name: "Authentication", note: "" },
        { name: "JWT", note: "" },
        { name: "OAuth2", note: "" },
        { name: "RBAC", note: "" },
        { name: "Caching", note: "" },
        { name: "Rate Limiting", note: "" },
        { name: "Query Optimization", note: "" },
        { name: "System Design", note: "" },
      ],
    },
  ],

  projects: [
    {
      id: "rag-chatbot",
      name: "Multi-PDF RAG Chatbot",
      tagline: "Chat with your documents, with sources cited.",
      description:
        "An AI-powered document intelligence app that lets users upload multiple PDFs, retrieve relevant passages with vector search, and hold a conversation with an LLM that answers from the uploaded content.",
      problem:
        "Reading through several long PDFs to find one answer is slow, and generic chatbots can't reason over a person's own documents.",
      solution:
        "Built a retrieval-augmented generation pipeline: documents are parsed, chunked, embedded and stored in a vector database, so the chatbot answers questions grounded in the uploaded files instead of guessing.",
      howItWorks: [
        "User uploads one or more PDFs into a personal document library.",
        "Each PDF is parsed and split into overlapping text chunks.",
        "Chunks are embedded and stored in ChromaDB for semantic search.",
        "A retriever pulls the most relevant chunks for each question.",
        "An LLM (via OpenRouter) generates an answer grounded in those chunks.",
        "Responses are returned with source references and kept in conversation history.",
      ],
      architecture: [
        "PDF Upload",
        "Text Extraction",
        "Chunking",
        "Embeddings",
        "ChromaDB",
        "Retriever",
        "LLM",
        "Response + Sources",
      ],
      features: [
        "Multi-PDF upload and personal document library",
        "Vector search over document chunks",
        "Retrieval-augmented generation",
        "Source-aware responses",
        "Persistent chat history",
        "User authentication",
        "Conversation memory",
      ],
      tech: ["Python", "LangChain", "ChromaDB", "OpenRouter", "SQLite", "Streamlit", "bcrypt"],
      challenges:
        "Chunking documents in a way that keeps enough context for accurate retrieval, without sending irrelevant text to the LLM, took several rounds of tuning.",
      learned:
        "How a full RAG pipeline fits together end to end — from raw PDFs to embeddings to grounded, source-aware answers — and how much retrieval quality determines the quality of the final response.",
      github: null, // TODO: add the GitHub repo URL for this project
      demo: null, // TODO: add a live demo URL if this project is deployed
      image: null,
      featured: true,
    },
    {
      id: "repoinsight",
      name: "RepoInsight",
      tagline: "GitHub Profile Intelligence, at a glance.",
      description:
        "A full-stack platform that analyzes public GitHub profiles and repositories, surfacing languages, commit activity, and developer insights using the GitHub API.",
      problem:
        "A raw GitHub profile page doesn't make it easy to see patterns in someone's activity — most-used languages, commit habits, or repository health — at a glance.",
      solution:
        "Built a web app that queries the GitHub API and turns the raw data into readable, structured insights about a profile's repositories, languages and activity.",
      howItWorks: [
        "User enters a GitHub username or repository.",
        "The app calls the GitHub API for profile, repo and commit data.",
        "Data is processed and grouped into languages and activity metrics.",
        "Results are rendered as clear, structured insights in the UI.",
      ],
      architecture: [],
      features: [
        "Repository and language breakdown",
        "Commit and developer activity overview",
        "GitHub API integration",
        "Serverless functions for data fetching",
      ],
      tech: ["JavaScript", "GitHub API", "Serverless Functions", "Netlify"],
      challenges:
        "Working within GitHub API rate limits while keeping the analysis responsive for larger profiles.",
      learned:
        "How to design around third-party API constraints and turn raw API data into something genuinely readable.",
      github: "https://github.com/ankitaharihar/RepoInsight",
      demo: "https://repoinsight-analysis.netlify.app/",
      image: null,
      featured: false,
    },
    {
      id: "trackmate-ai",
      name: "TrackMate AI",
      tagline: "AI-powered parcel tracking, end to end.",
      description:
        "An AI-powered parcel tracking platform with a FastAPI backend, PostgreSQL database, and a React + TypeScript dashboard for monitoring shipments.",
      problem:
        "Tracking parcels across a system usually means stitching together data from multiple places with no clear, unified dashboard.",
      solution:
        "Built a backend API to manage tracking data in PostgreSQL, paired with a typed React dashboard so shipment status is easy to monitor in one place.",
      howItWorks: [
        "Backend exposes REST endpoints built with FastAPI.",
        "Tracking data is persisted in PostgreSQL.",
        "A React + TypeScript dashboard consumes the API to display shipment status.",
      ],
      architecture: [],
      features: [
        "REST API for parcel tracking data",
        "PostgreSQL data persistence",
        "React + TypeScript dashboard",
      ],
      tech: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
      challenges:
        "Designing a clean API contract between the FastAPI backend and the typed React frontend.",
      learned:
        "Practical experience structuring a typed full-stack application end to end, from database schema to dashboard.",
      github: null, // TODO: add the GitHub repo URL for this project
      demo: null, // TODO: add a live demo URL if this project is deployed
      image: null,
      featured: false,
    },
    {
      id: "satark-vision",
      name: "Satark Vision",
      tagline: "Winner — Smart Cops Hackathon 2025.",
      description:
        "A phishing URL detection solution with a Telegram bot, browser extension, and web interface, analyzing SSL certificates, WHOIS records, and DNS configuration to flag suspicious links.",
      problem:
        "Phishing links are difficult for most people to spot by eye, especially when a URL looks nearly identical to a trusted domain.",
      solution:
        "Built a scanner that inspects SSL, WHOIS and DNS signals for a given URL and returns a clear risk assessment, available through a web interface, browser extension and a Telegram bot.",
      howItWorks: [
        "User submits a URL through the web app, browser extension, or Telegram bot.",
        "The system checks the SSL certificate status for the domain.",
        "WHOIS data is retrieved to assess domain registration details.",
        "DNS records (MX, SPF, DMARC) are analyzed for red flags.",
        "A combined risk score and recommendation is returned to the user.",
      ],
      architecture: [],
      features: [
        "SSL certificate analysis",
        "WHOIS domain lookup",
        "DNS security record checks (MX, SPF, DMARC)",
        "Risk scoring with clear recommendations",
        "Telegram bot, browser extension and web interface",
      ],
      tech: ["Python", "SSL Analysis", "WHOIS", "DNS Analysis", "Telegram Bot API"],
      challenges:
        "Combining several independent signals (SSL, WHOIS, DNS) into a single, understandable risk score without false confidence.",
      learned:
        "How real phishing detection tools reason about domain trust signals, and how to package that logic across multiple front-ends (web, extension, bot).",
      github: null, // TODO: add the GitHub repo URL for this project
      demo: null, // TODO: add a live demo URL if this project is deployed
      image: "assets/images/satark-vision-web",
      secondaryImage: "assets/images/satark-vision-bot",
      award: "1st Prize — Smart Cops Hackathon 2025",
      featured: true,
    },
  ],

  journey: [
    { year: "2023", title: "Computer science foundations", text: "Built a base in programming and core CS fundamentals." },
    { year: "2024", title: "Web development", text: "Learned web development and strengthened programming skills." },
    { year: "2025", title: "Full-stack development", text: "Built full-stack projects and won 1st prize at Smart Cops Hackathon 2025." },
    { year: "2026", title: "AI / Generative AI", text: "Focused on Generative AI, RAG and advanced projects; graduated with a B.Tech in CSE." },
  ],

  education: {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    institution: "Nanasaheb Mahadik College of Engineering, Sangli",
    cgpa: "7.87 / 10",
    year: "2026",
    areas: [
      "Data Structures",
      "Object-Oriented Programming",
      "Database Management",
      "Operating Systems",
      "Computer Networks",
      "Software Development",
      "AI / ML",
    ],
  },

  // Add certifications here as you earn/collect them. Each entry needs at
  // least a name and issuer; year and a verification link are optional.
  // Example:
  // { name: "Certified Something", issuer: "Platform Name", year: "2026", url: "https://..." }
  certifications: [
    // TODO: add your real certifications here. Leave empty to keep the
    // section hidden until you do — it will not render fake entries.
  ],

  github: {
    profile: "https://github.com/ankitaharihar",
    bio: "Final year CSE student · Backend & Full Stack Dev · Open to SDE roles",
    pinned: [
      {
        name: "RepoInsight",
        description: "GitHub profile & repository analysis platform.",
        url: "https://github.com/ankitaharihar/RepoInsight",
        tech: ["JavaScript", "GitHub API"],
      },
      {
        name: "Developer-roadmap",
        description: "Curated developer roadmap links and resources.",
        url: "https://github.com/ankitaharihar/Developer-roadmap",
        tech: ["Markdown"],
      },
    ],
  },
};
