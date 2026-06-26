/* ============================================
   PORTFOLIO CONFIGURATION DATA
   ============================================
   Edit this file to update your bio, projects,
   skills, stats, or contact links.
   ============================================ */

const PORTFOLIO_DATA = {
  profile: {
    name: "Mohammed Nizam V N",
    username: "nizam",
    role: "Backend Engineer",
    tagline: "building intelligent solutions with ai and code",
    bio: [
      "AI & Data Science student passionate about building intelligent applications using machine learning, Python, and modern web technologies.",
      "I love turning complex data problems into clean, production-ready solutions — from computer vision systems that detect food items to RAG pipelines that make documents conversational.",
      "When I'm not training models or designing APIs, I'm exploring new ways to bridge the gap between cutting-edge AI research and real-world applications that people can actually use."
    ],
    availability: "Available for opportunities"
  },

  stats: [
    {
      number: "15+",
      label: "GitHub Repos"
    },
    {
      number: "7+",
      label: "Technologies"
    },
    {
      number: "6+",
      label: "Frameworks"
    },
    {
      number: "∞",
      label: "Curiosity"
    }
  ],

  projects: [
    {
      name: "NutriSmart – AI-Powered Food & Calorie Tracker",
      description: "An AI-powered nutrition platform that detects multiple food items, estimates calories, provides personalized nutrition guidance, and tracks daily dietary intake.",
      highlights: "Multi-food detection, AI nutrition chatbot, OCR-based nutrition label scanning, personalized calorie prediction, and an interactive nutrition dashboard.",
      tech: ["Flask", "TensorFlow", "YOLOv8", "MobileNetV2", "ChromaDB", "Gemini API", "scikit-learn", "SQLite", "Docker"],
      githubUrl: "https://github.com/nizam232005/food-calorie-project.git",
      tagColorClass: "" // default blue
    },
    {
      name: "RAG Agent API – Retrieval-Augmented Generation System",
      description: "A production-ready RAG API that ingests PDF documents, stores embeddings in a vector database, and answers user questions using Google Gemini with context-aware retrieval.",
      highlights: "Asynchronous PDF ingestion, vector search with Qdrant, REST API endpoints, and interactive Swagger documentation for testing.",
      tech: ["Python", "FastAPI", "Inngest", "Google Gemini", "Qdrant", "dotenv"],
      githubUrl: "https://github.com/nizam232005/rag-agent-api",
      tagColorClass: "tag--warm" // violet
    },
    {
      name: "Garbage Classifier – Deep Learning Web App",
      description: "A deep learning web application that classifies waste into multiple categories to support efficient waste segregation and recycling.",
      highlights: "Interactive web interface with image upload, real-time predictions, confidence scores, and transfer learning using MobileNetV2.",
      tech: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Streamlit"],
      githubUrl: "https://github.com/nizam232005/garbage-classifier.git",
      tagColorClass: "tag--green" // green
    }
  ],

  skills: [
    {
      category: "Languages",
      icon: "💻",
      items: ["Python", "JavaScript", "SQL", "R"]
    },
    {
      category: "AI / Machine Learning",
      icon: "🧠",
      items: [
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "YOLOv8",
        "MobileNetV2",
        "LangChain",
        "ChromaDB",
        "Sentence Transformers",
        "NLP",
        "RAG Pipelines",
        "Recommendation Systems",
        "Gemini API",
        "Groq API"
      ]
    },
    {
      category: "Frontend",
      icon: "🎨",
      items: ["React.js", "HTML5", "CSS3", "Bootstrap", "JavaScript"]
    },
    {
      category: "Backend",
      icon: "⚙️",
      items: ["FastAPI", "Flask"]
    },
    {
      category: "Databases",
      icon: "🗄️",
      items: ["SQLite", "MySQL", "ChromaDB"]
    },
    {
      category: "Tools & Platforms",
      icon: "🔧",
      items: ["Git & GitHub", "VS Code", "Jupyter Notebook", "Matplotlib", "RStudio"]
    }
  ],

  contact: {
    email: "mohammednizamvn@gmail.com",
    githubUrl: "https://github.com/nizam232005",
    linkedinUrl: "https://www.linkedin.com/in/mohammed-nizam-v-n-040985344?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
  }
};
