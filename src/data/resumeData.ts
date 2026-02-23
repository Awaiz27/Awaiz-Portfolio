export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  techStack: string[];
  tags: string[];
};

export type ProjectItem = {
  title: string;
  summary: string;
  stack: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  location: string;
  period: string;
  gpa: string;
};

export const resumeData = {
  profile: {
    name: "Awaiz Noor",
    photo: "/images/mypicnbg.png",
    roles: [
      "AI / ML Engineer",
      "Computer Vision Engineer",
      "Data Scientist",
      "Data Engineer",
    ],
    location: "United States",
    email: "noor.awaiz2000@gmail.com",
    phone: "+1-337-255-4598",
    github: "https://github.com/Awaiz27/",
    linkedin: "https://linkedin.com/in/awaiz-noor",
    summary:
      "I build production AI systems end-to-end LLM/VLM, computer vision, agentic RAG, and recommendation models—backed by scalable data pipelines, analysis, and dashboarding. Delivered on AWS with Snowflake/SQL, Python, Airflow, MLflow, and strong reliability/observability for measurable impact.",
  },

  highlights: [
  { value: "70%", label: "Research time cut via agentic RAG (LangChain/LangGraph + llamaIndex + vector DB)" },
  { value: "60%", label: "Manual report creation reduced with LLM-assisted authoring + export workflow" },
  { value: "50%", label: "Processing time reduced by automating orchestration + data workflows" },
  { value: "40%", label: "Error detection time reduced with production monitoring/observability + alerting" },
  { value: "30%", label: "Deployment cycles accelerated through standardized automated pipelines" },
  { value: "90%", label: "Scheduling effort reduced for 50+ employees via Microsoft Teams automation" },
  { value: "40% / 45%", label: "Reducing annotation efforts by using only 40% (GlaS) and 45% (MoNuSeg) labels" },
  { value: "AWS", label: "Production inference shipped on Lambda + Docker (ECR) with S3-backed data flows" },
  { value: "MLflow", label: "Reproducible experimentation: tracking, versioning, and model lifecycle" },
  { value: "Dashboards", label: "Simulation vs. production analytics to improve model transparency" },
  ],

  techRows: [
    [
      "PyTorch", "TensorFlow", "LangChain", "LangGraph", "scikit-learn",
      "Transformers", "vLLM", "ONNX", "TensorRT", "LiteLLM", "Ollama", "MCP",
    ],
    [
      "SAM", "ResNet", "ViT", "Swin-UNet", "U-Net", "OpenCV",
      "Active Learning", "t-SNE", "PCA", "DBSCAN", "K-Means", "Segmentation",
    ],
    [
      "PySpark", "Snowflake", "PostgreSQL", "Redis", "Docker", "AWS",
      "MLflow", "Airflow", "Dagster", "Grafana", "FAISS", "Pinecone",
      "Chroma", "Elasticsearch",
    ],
    [
      "Python", "SQL", "TypeScript", "FastAPI", "React", "Next.js",
      "Streamlit", "Gradio", "Plotly", "NumPy", "Pandas", "Polars", "Celery",
    ],
  ],

  experiences: [
    {
      company: "Stuller Inc.",
      role: "AI / ML Engineer Intern — Recommendation & AI Platforms",
      location: "Lafayette, Louisiana",
      period: "Dec 2025 — Present",
      tags: ["AI/ML", "Data Engineering"],
      summary:
        "Worked on the end-to-end VLM recommendation pipeline from Snowflake data extraction and feature engineering through MLflow-managed experimentation to AWS-productionized inference APIs. Built interactive Gradio + Plotly demos that fast-tracked stakeholder validation cycles.",
      techStack: [
        "VLM", "MLflow", "Snowflake", "AWS Lambda", "ECR", "S3",
        "Docker", "CI/CD", "Gradio", "Plotly", "Python", "SQL", "FastAPI", "Streamlit", "GitHub Actions", 
      ],
    },
    {
      company: "Subterra Technologies LLC",
      role: "AI Engineer Intern",
      location: "Mansura, Louisiana",
      period: "Jun 2025 — Aug 2025",
      tags: ["AI/ML", "Data Engineering"],
      summary:
        "Architected an agentic RAG platform with LangChain, LangGraph, and vector databases, slashing enterprise research time by ~70%. Delivered AI-assisted document authoring that automated extraction and rewriting — cutting manual reporting by ~60%.",
      techStack: [
        "LangChain", "LangGraph", "VectorDB", "FastAPI", "Python", "RAG", "FastAPI", "Next.js", "React", "TipTap", "n8n", "PostgreSQL", "OpenWebUI", "Faiss", "Pinecone", "Chroma",
      ],
    },
    {
      company: "University of Louisiana at Lafayette",
      role: "Graduate Student Researcher",
      location: "Lafayette, Louisiana",
      period: "Aug 2024 — Dec 2025",
      tags: ["Computer Vision", "Data Engineering"],
      summary:
        "Developed geometry-aware medical image segmentation combining hyperbolic representation learning with uncertainty-driven active learning  matching full-dataset accuracy with only 40–45% of labels. Built a Teams-integrated scheduling system reducing manual effort by ~90% for 50+ employees.",
      techStack: [
        "PyTorch", "SAM", "ViT", "U-Net", "Active Learning", "Python", "MS Teams API", "Power Automate", "MS Shifts API",
      ],
    },
    {
      company: "Afiniti Ltd.",
      role: "AI Advocate I — R&D Team",
      location: "Karachi, Pakistan",
      period: "Nov 2022 — Aug 2024",
      tags: ["AI/ML", "Data Engineering"],
      summary:
        "Built simulation-vs-production evaluation dashboards for model transparency. Implemented end-to-end monitoring pipelines, cutting error detection by 40%, while automating orchestration that reduced processing by 50% and deployment cycles by 30%.",
      techStack: [
        "Python", "SQL", "CI/CD", "Dashboards", "Monitoring", "Data Pipelines", "PySpark", "Grafana", "Airflow", "Dagster", "Pandas", "PostgreSQL", "Tableau", "Power BI",
      ],
    },
    {
      company: "AI Systems (PVT) Ltd.",
      role: "Machine Learning Engineer",
      location: "Karachi, Pakistan",
      period: "Apr 2022 — Nov 2022",
      tags: ["AI/ML", "Data Engineering"],
      summary:
        "Built time-series forecasting and feature engineering pipelines for demand planning across regional and SKU-level data. Automated ETL workflows with Python + Airflow, significantly reducing manual operations and accelerating reporting turnaround.",
      techStack: [
        "Python", "Airflow", "Pandas", "ETL", "Time Series", "Analytics", "Data Pipelines", "PySpark", "Dashboards", "SQL", "PostgreSQL", "Tableau", "Power BI", "Airflow"
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: "Hyperbolic Segmentation",
      summary:
        "Geometry-aware medical image segmentation using hyperbolic representation learning + uncertainty-driven active learning. Achieved full-dataset Dice scores with only ~40–45% of labels on GlaS and MoNuSeg benchmarks.",
      stack: ["PyTorch", "SAM", "ViT", "U-Net", "Active Learning", "Python"],
    },
    {
      title: "Agentic RAG Platform",
      summary:
        "Production agentic retrieval-augmented generation system with automated document ingestion, chunking, metadata enrichment, and LangGraph orchestration — cutting enterprise research time by ~70%.",
      stack: ["LangChain", "LangGraph", "VectorDB", "FastAPI", "Python"],
    },
    {
      title: "Movie-Analyst Chatbot",
      summary:
        "Context-aware movie analysis chatbot with custom LLM wrapper, Concentrate AI APIs, LlamaIndex agents, and multi-session orchestration deployed via Streamlit.",
      stack: ["Python", "LLM APIs", "LlamaIndex", "Streamlit"],
    },
    {
      title: "Briefly AI",
      summary:
        "AI-powered research-paper discovery platform that auto-ingests daily publications, extracts metadata, generates concise summaries, and supports paper-level Q&A.",
      stack: ["Python", "NLP", "Search", "FastAPI", "React"],
    },
    {
      title: "VLM Recommendation Engine",
      summary:
        "End-to-end VLM-based recommendation system for personalized product discovery — built with MLflow lifecycle management, Snowflake data pipelines, and AWS-productionized inference.",
      stack: ["VLM", "MLflow", "Snowflake", "AWS Lambda", "Gradio", "Plotly"],
    },
    {
      title: "Workforce Scheduling Automation",
      summary:
        "Microsoft Teams-integrated approval workflow enforcing location and hour-limit constraints, reducing manual scheduling effort by ~90% for 50+ employees.",
      stack: ["Python", "Microsoft Teams API", "Automation", "Backend"],
    },
  ] as ProjectItem[],

  education: [
     {
      school: "National University of Sciences and Technology (NUST)",
      degree: "Bachelors of Engineering in Electrical Engineering",
      gpa: "3.92/ 4.0",
      location: "Karachi, Pakistan",
      period: "Sep 2018 — June 2022",
  },
    {
      school: "University of Louisiana at Lafayette",
      degree: "Master of Science in Computer Science",
      gpa: "4.0 / 4.0",
      location: "Lafayette, LA, United States",
      period: "August 2024 — May 2026",
  },
 
  ] as EducationItem[],
};
