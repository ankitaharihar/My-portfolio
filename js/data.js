/**
 * data.js
 * ------------------------------------------------------------------
 * All editable portfolio content lives here so the site can be updated
 * without touching markup, styles, or logic.
 *
 * To update the site, edit the values below and push to GitHub.
 * ------------------------------------------------------------------
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Ankita Harihar",
    shortName: "Ani",
    role: "Computer Science Engineer",
    tagline: "Software Developer · AI/ML Enthusiast",
    email: "ankitaharihar81@gmail.com",
    github: "https://github.com/ankitaharihar",
    linkedin: "https://www.linkedin.com/in/ankita-harihar/",
    resumePath: "assets/resume/Ankita-Harihar-Resume.pdf",
    // Web3Forms access key for the contact form (free: https://web3forms.com).
    // It is safe to keep this public. While it is empty, the form opens the
    // visitor's email app with the message pre-filled instead.
    web3formsKey: "8c578d7b-e412-494c-9f8d-160bf24cbc37",
    location: "Pune, Maharashtra, India",
    status: "Open to Software / AI Opportunities",
  },

  quickStats: [
    { value: "6+", label: "Projects built" },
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
      id: "repoinsight",
      cover: "assets/images/cover-repoinsight",
      accent: "#f0b429",
      name: "RepoInsight",
      tagline: "Understand any GitHub repo in minutes.",
      description:
        "Paste any public GitHub repo and get a step-by-step guide to run it: setup commands, environment variables, a project map and what the repo is missing. An AI explains the steps, but every command is first checked against the repo's real files. Also includes a GitHub profile dashboard.",
      problem:
        "Many READMEs don't say how to actually run the project, and plain LLM answers invent commands and settings that don't exist.",
      solution:
        "Code extracts verified facts from the repo's own files (package.json, requirements.txt, .env.example, Dockerfile, Makefile); the LLM only explains those facts, and its output is validated against them before it is shown.",
      howItWorks: [
        "Fetches repo info, file tree and README with 4 GitHub API calls.",
        "Extracts facts with code (no AI): run scripts, dependencies, env variable names, Docker and Makefile targets — each tied to its source file.",
        "Shows a facts-only quick guide in about 2 seconds.",
        "An LLM (via OpenRouter) writes a friendly explanation from those facts only.",
        "Validation marks unsupported commands as unverified and removes invented env variables or folders; if the AI fails, the facts-only guide stays.",
        "Finished guides are cached per commit for 24 hours in MongoDB.",
      ],
      architecture: ["Repo link", "GitHub API", "Fact extraction", "LLM explain", "Validate", "Cache (MongoDB)"],
      features: [
        "Repo Guide: copyable setup steps with source file for each step",
        "Environment variables explained, never their values",
        "Hallucination guard: unverified commands are flagged",
        "Evaluated on 18 real repos: 18/18 correct run, install and env facts",
        "87 automated tests",
        "Profile dashboard with languages, activity and skill radar",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "OpenRouter", "GitHub API"],
      challenges:
        "Stopping the LLM from inventing commands. Building an eval set of 18 real repos exposed 9 extraction bugs; fixing them took accuracy from 9/18 to 18/18.",
      learned:
        "Let code decide the facts and let the AI only explain them, and measure accuracy with evals instead of trusting a few manual tries.",
      github: "https://github.com/ankitaharihar/RepoInsight",
      demo: "https://repoinsight-analysis.netlify.app/",
      image: "assets/images/cover-repoinsight",
      featured: true,
    },
    {
      id: "satark-vision",
      cover: "assets/images/cover-satark",
      accent: "#3f7dff",
      name: "Satark Vision",
      tagline: "Send a link, get a phishing verdict with the reasons.",
      description:
        "A Telegram bot that checks any link for phishing. It combines a locally served BERT model, URL heuristics, SSL and domain-age checks, and VirusTotal threat intelligence into one risk score with clear reasons.",
      problem:
        "Phishing links look almost identical to trusted ones, and blocklists miss brand-new scam domains because nobody has reported them yet.",
      solution:
        "Combine several independent signals: an ML model that reads the URL itself, rule-based heuristics, SSL and domain-age checks, and VirusTotal. A new scam domain with 0/97 VirusTotal flags was still caught by the BERT model (95.6%) and marked suspicious.",
      howItWorks: [
        "User sends a URL to @Satark_visionbot on Telegram.",
        "A locally served BERT model classifies the URL as phishing or safe.",
        "Heuristics check suspicious keywords and top-level domains.",
        "SSL certificate and domain age are checked.",
        "VirusTotal adds threat intelligence from known reports.",
        "All signals are combined into a risk score, verdict, reasons and a recommendation.",
      ],
      architecture: ["URL", "BERT model", "Heuristics", "SSL + domain age", "VirusTotal", "Risk score"],
      features: [
        "Local BERT phishing classifier",
        "VirusTotal threat intelligence",
        "SSL and domain-age checks",
        "Explains every verdict with reasons",
        "SAFE / SUSPICIOUS / PHISHING verdicts with a risk score",
        "12 passing tests",
      ],
      tech: ["Python", "BERT", "Transformers", "VirusTotal API", "Telegram Bot API"],
      challenges:
        "Blocklists alone miss new scam domains, and an ML model alone can be overconfident; weighting several signals into one score gave verdicts that are both accurate and explainable.",
      learned:
        "Why real security tools layer ML with rules and threat intel, and how to serve a transformer model locally behind a bot.",
      github: "https://github.com/ankitaharihar/Satark_visionbot",
      demo: "https://t.me/Satark_visionbot",
      demoLabel: "Try the bot",
      image: "assets/images/cover-satark",
      secondaryImage: "assets/images/satark-vision-web",
      award: "1st Prize — Smart Cops Hackathon 2025",
      featured: true,
    },
    {
      id: "rag-chatbot",
      cover: "assets/images/cover-rag",
      accent: "#7c9cff",
      name: "Multi-PDF RAG Chatbot",
      tagline: "Chat with your documents, with sources cited.",
      description:
        "A full-stack RAG app (React + FastAPI) where users upload multiple PDFs and chat with them. Answers come from the user's own documents through vector search, with page citations, per-user libraries and chat history.",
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
        "JWT login plus Google OAuth",
        "Conversation memory",
      ],
      tech: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "HuggingFace", "OpenRouter", "JWT"],
      challenges:
        "Chunking documents in a way that keeps enough context for accurate retrieval, without sending irrelevant text to the LLM, took several rounds of tuning.",
      learned:
        "How a full RAG pipeline fits together end to end — from raw PDFs to embeddings to grounded, source-aware answers — and how much retrieval quality determines the quality of the final response.",
      github: "https://github.com/ankitaharihar/RAG-PDF-Chatbot",
      demo: null,
      image: null,
      featured: true,
    },
    {
      id: "ai-lead-agent",
      cover: "assets/images/cover-lead-agent",
      accent: "#f2735c",
      name: "AI Lead Management Agent",
      tagline: "Every lead scored and answered within seconds.",
      description:
        "A serverless AI agent for small businesses: it captures leads from a Google Form, scores them Hot / Warm / Cold with Gemini, emails each customer a personalized reply, alerts the owner and sends a 9 AM daily digest. Zero hosting cost.",
      problem:
        "Small businesses lose leads because replies come too late and the owner can't tell which enquiries are serious.",
      solution:
        "An Apps Script agent triggered on every form submission: Gemini classifies the lead and writes the reply, the Google Sheet acts as a lightweight CRM, and Gmail handles alerts and the daily summary.",
      howItWorks: [
        "Customer submits the enquiry Google Form.",
        "An onFormSubmit trigger saves the lead to the Leads sheet.",
        "Gemini scores the lead (Hot / Warm / Cold) using defined criteria and few-shot examples.",
        "Gemini writes a personalized reply, which is emailed to the customer immediately.",
        "The owner gets an alert with the lead, its priority and the reply sent.",
        "A daily 9 AM trigger emails a digest of leads still marked New.",
      ],
      architecture: ["Google Form", "Apps Script trigger", "Gemini API", "Google Sheet", "Gmail"],
      features: [
        "Instant lead capture into a Sheet CRM",
        "AI lead scoring with few-shot examples",
        "AI-written personalized auto-replies",
        "Owner alerts and daily digest",
        "Serverless, zero hosting cost",
      ],
      tech: ["Google Apps Script", "Gemini API", "Google Sheets", "Google Forms", "Gmail"],
      challenges:
        "Getting consistent Hot / Warm / Cold labels from the LLM, solved with clear criteria and few-shot examples in the prompt.",
      learned:
        "How to build a useful AI agent end to end on free tools, with triggers, prompts and email flows that run without a server.",
      github: "https://github.com/ankitaharihar/ai-lead-agent",
      demo: null,
      image: "assets/images/cover-lead-agent",
      featured: false,
    },
    {
      id: "trackmate-ai",
      cover: "assets/images/cover-trackmate",
      accent: "#4ecb8d",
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
      github: "https://github.com/ankitaharihar/trackmate-ai",
      demo: null,
      image: null,
      featured: false,
    },
    {
      id: "lantern-isles",
      cover: "assets/images/cover-lantern",
      accent: "#ffb27a",
      name: "Lantern Isles",
      tagline: "A calm puzzle game, published and playable.",
      description:
        "A relaxing puzzle game I designed and shipped, published publicly on itch.io with a trailer.",
      problem:
        "Wanted to take a small game from idea to a real public release, not just a local prototype.",
      solution:
        "Built a calm puzzle game and published it on itch.io so anyone can play it in the browser.",
      howItWorks: [],
      architecture: [],
      features: ["Calm puzzle gameplay", "Published on itch.io", "Trailer on YouTube"],
      tech: ["Game development", "itch.io"],
      challenges: "",
      learned: "Shipping means more than code: store page, trailer, and getting it in front of players.",
      github: null,
      demo: "https://ani9.itch.io/lantern-isles",
      demoLabel: "Play on itch.io",
      image: null,
      featured: false,
    },
  ],

  experience: [
    {
      role: "Software Developer Intern",
      company: "Developer.Dev",
      period: "Aug 2025 – Oct 2025",
      points: [
        "Built backend modules and REST APIs using Python and SQL.",
        "Implemented JWT authentication and role-based access control.",
        "Improved API performance through SQL query optimization.",
        "Integrated frontend and backend services; worked on debugging and testing.",
      ],
    },
  ],

  journey: [
    { year: "2023", title: "Computer science foundations", text: "Built a base in programming and core CS fundamentals." },
    { year: "2024", title: "Web development", text: "Learned web development and strengthened programming skills." },
    { year: "2025", title: "Full-stack development", text: "Software Developer Intern at Developer.Dev, built full-stack projects and won 1st prize at Smart Cops Hackathon 2025." },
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
    { name: "Oracle Cloud Infrastructure Foundations Associate", issuer: "Oracle" },
    { name: "AI/ML for Geodata Analysis", issuer: "Google Cloud Skills Boost" },
    { name: "Introduction to Programming Using Python", issuer: "Great Learning" },
    { name: "Building Effective Human-Agent Teams (beta)", issuer: "Anthropic · Claude Academy", year: "2026" },
  ],

  github: {
    profile: "https://github.com/ankitaharihar",
    bio: "B.Tech CSE graduate (2026) · AI Engineer & Backend Developer · Open to AI, backend and full-stack roles",
    pinned: [
      {
        name: "RepoInsight",
        description: "Repo Guide: verified, AI-explained setup steps for any GitHub repo.",
        url: "https://github.com/ankitaharihar/RepoInsight",
        tech: ["React", "Node.js", "MongoDB"],
      },
      {
        name: "RAG-PDF-Chatbot",
        description: "Chat with multiple PDFs, with cited sources.",
        url: "https://github.com/ankitaharihar/RAG-PDF-Chatbot",
        tech: ["Python", "LangChain", "ChromaDB"],
      },
      {
        name: "Satark_visionbot",
        description: "Phishing URL detection bot. 1st prize, Smart Cops Hackathon 2025.",
        url: "https://github.com/ankitaharihar/Satark_visionbot",
        tech: ["Python", "Telegram Bot API"],
      },
      {
        name: "ai-lead-agent",
        description: "Serverless AI agent that scores and replies to leads.",
        url: "https://github.com/ankitaharihar/ai-lead-agent",
        tech: ["Apps Script", "Gemini"],
      },
    ],
  },
};
