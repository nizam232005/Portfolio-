/* ============================================
   PORTFOLIO CONFIGURATION DATA
   ============================================
   Edit this file to update your bio, projects,
   skills, stats, or contact links.
   ============================================ */

/* ============================================
   PORTFOLIO CONFIGURATION DATA
   ============================================ */

const PORTFOLIO_DATA = {
  profile: {
    name: "Mohammed Nizam V N",
    username: "nizam",
    role: "AI & Backend Engineer",
    tagline: "building production-minded ai systems, rag pipelines, and python apis",
    bio: [
      "Final-year B.Tech student in Artificial Intelligence & Data Science (8.0 CGPA) specializing in LLM workflows, retrieval-augmented generation, computer vision, and Python backend systems.",
      "I focus on taking models beyond notebooks into reliable applications — from asynchronous RAG APIs backed by Qdrant to multi-food detection engines and two-stage content moderation pipelines.",
      "Published an IJSRD survey paper on Explainable AI for DeepFake Detection, completed a software internship at Sysslan IT Solutions, and actively build open-source AI tools."
    ],
    availability: "Open to AI/ML & Python Internships"
  },

  stats: [
    {
      number: "8.0",
      label: "B.Tech AI & DS CGPA"
    },
    {
      number: "4+",
      label: "End-to-End AI Systems"
    },
    {
      number: "1",
      label: "IJSRD Survey Paper"
    },
    {
      number: "2x",
      label: "AI Comp Winner"
    }
  ],

  projects: [
    {
      name: "RAG Agent API – Asynchronous Document Q&A System",
      description: "A production-oriented Retrieval-Augmented Generation service that ingests PDF documents asynchronously, indexes vector embeddings, and serves grounded answers via REST endpoints.",
      highlights: "Event-driven PDF ingestion with Inngest, semantic vector search in Qdrant, Gemini-powered context synthesis, Dockerized deployment, and interactive Swagger docs.",
      tech: ["Python", "FastAPI", "Qdrant", "Inngest", "Gemini API", "Docker"],
      githubUrl: "https://github.com/nizam232005/rag-agent-api",
      tagColorClass: "tag--warm"
    },
    {
      name: "NutriSmart – Multi-Food Detection & Nutrition Platform",
      description: "An end-to-end computer vision and nutrition tracking web app that identifies multiple dishes from meal photos, scans nutrition labels, and estimates daily caloric intake.",
      highlights: "YOLOv8 + MobileNetV2 vision pipeline, OCR label extraction, ChromaDB-backed nutrition assistant using Gemini, and personalized calorie tracking dashboard.",
      tech: ["Python", "Flask", "YOLOv8", "MobileNetV2", "TensorFlow", "ChromaDB", "Gemini API", "Docker"],
      githubUrl: "https://github.com/nizam232005/food-calorie-project",
      tagColorClass: ""
    },
    {
      name: "Amazon Review Intelligence Assistant",
      description: "A semantic feedback analysis engine that resolves messy product catalog names and retrieves customer sentiment insights across large review datasets.",
      highlights: "Fuzzy string matching to reconcile database product mismatches, dense vector indexing with FAISS, and low-latency aspect summarization via Groq LLM.",
      tech: ["Python", "FAISS", "Groq API", "Sentence Transformers", "Fuzzy Matching", "Pandas"],
      githubUrl: "https://github.com/nizam232005", // Replace with exact repo slug if public
      tagColorClass: "tag--green"
    },
    {
      name: "Two-Stage YouTube Comment Moderator",
      description: "A hybrid moderation pipeline that filters toxic or spam comments automatically while routing borderline cases to an LLM for nuanced context evaluation.",
      highlights: "Fast primary ML classifier paired with confidence-threshold LLM escalation, structured JSONL audit logging, and YouTube comment workflow integration.",
      tech: ["Python", "Scikit-learn", "NLP", "LLM API", "YouTube Data API"],
      githubUrl: "https://github.com/nizam232005/comment-moderator",
      tagColorClass: "tag--warm"
    }
  ],

  skills: [
    {
      category: "Languages",
      icon: "💻",
      items: ["Python", "SQL", "JavaScript", "C", "R"]
    },
    {
      category: "AI, LLMs & Computer Vision",
      icon: "🧠",
      items: [
        "RAG Pipelines",
        "LangChain",
        "Gemini API",
        "Groq API",
        "Sentence Transformers",
        "TensorFlow",
        "Keras",
        "YOLOv8",
        "MobileNetV2",
        "OpenCV",
        "Scikit-learn",
        "NLP"
      ]
    },
    {
      category: "Backend & APIs",
      icon: "⚙️",
      items: ["FastAPI", "Flask", "REST APIs", "Inngest", "Streamlit"]
    },
    {
      category: "Vector & Relational Databases",
      icon: "🗄️",
      items: ["Qdrant", "FAISS", "ChromaDB", "MySQL", "SQLite"]
    },
    {
      category: "Data & Scientific Stack",
      icon: "📊",
      items: ["NumPy", "Pandas", "Matplotlib", "Jupyter Notebook", "LaTeX"]
    },
    {
      category: "Frontend & DevOps",
      icon: "🔧",
      items: ["Docker", "Git & GitHub", "Linux", "React.js", "HTML5", "CSS3"]
    }
  ],

  contact: {
    email: "mohammednizamvn@gmail.com",
    githubUrl: "https://github.com/nizam232005",
    linkedinUrl: "https://www.linkedin.com/in/mohammed-nizam-v-n-040985344"
  }
};
