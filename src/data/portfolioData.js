import jahangirnagarLogo from "../assets/images/jahangirnagarLogo.png";
import metropolitanLogo from "../assets/images/metropolitanLogo.png";
import nibizLogo from "../assets/images/nibizLogo.png";
import softvenceLogo from "../assets/images/softvenceLogo.png";
import cmcLogo from "../assets/images/cmcLogo.png";
import elivaBookCover from "../assets/images/elivaBookCover.jpg";

export const PROFILE = {
  name: "Md. Jamil Khan",
  shortName: "Jamil Khan",
  role: "AI Engineer & Data Scientist",
  statusBadge: "Open to AI & Data Science Roles",
  location: "Dhaka, Bangladesh",
  email: "jamilkhanemon@gmail.com",
  phone: "+880 1760 413449",
  whatsappUrl: "https://wa.me/8801760413449",
  resumePdfPath: "/jamil_khan.pdf",
  github: "https://github.com/JamilKhanEmon",
  linkedin: "https://linkedin.com/in/jamilkhanemon",
  arxiv: "https://arxiv.org/abs/2604.09468",
  summary:
    "AI Engineer and Data Scientist with nearly two years of experience across production AI systems, empirical machine learning research, and full-stack enterprise software. Published ML and DL researcher (Q2 SCI/Scopus and arXiv), currently pursuing an M.Sc. in Applied Statistics and Data Science at Jahangirnagar University.",
  secondarySummary:
    "Focused on statistical modeling, time-series anomaly detection, deep computer vision, and Explainable AI (SHAP and LIME), alongside shipping multi-tenant SaaS, Agentic RAG, Voice AI, Industrial IoT, and enterprise ERP, HRM, and CRM platforms.",
  snapshot: [
    {
      label: "Current Role",
      value: "AI Engineer (Full Stack), Nibiz Soft"
    },
    {
      label: "Graduate Study",
      value: "M.Sc. in Applied Statistics & Data Science, JU"
    },
    {
      label: "Research Output",
      value: "CMC (Q2, SCI, Scopus), arXiv & 1 Authored Book"
    },
    {
      label: "Live SaaS Product",
      value: "app.aistackex.com",
      href: "https://app.aistackex.com"
    }
  ],
  focusAreas: [
    "Statistical ML & XAI",
    "Deep Computer Vision",
    "Agentic RAG & Voice AI",
    "Multi-Tenant SaaS & ERP",
    "AppSec & Industrial IoT"
  ]
};

export const EXPERIENCES = [
  {
    role: "Artificial Intelligence Engineer (Full Stack)",
    company: "Nibiz Soft",
    location: "Uttara, Dhaka (On-site)",
    period: "Jul 2026 – Present",
    logo: nibizLogo,
    highlights: [
      "Architect and customize production ERP and HRM modules covering inventory, procurement, invoicing, order fulfillment, attendance, approval workflows, and RBAC dashboards.",
      "Curate visual datasets and train custom YOLO, OpenCV, and OCR models from scratch to deploy an AI CCTV and Smart Toll System with real-time vehicle detection, ANPR plate recognition, and automated billing.",
      "Build internal RAG assistants, automated website and SEO data pipelines, predictive lead scoring, and voice and email engagement services backed by FastAPI and PostgreSQL.",
      "Manage relational schema design, query optimization, and containerized Linux VPS deployments using Docker Compose, Nginx, and GitHub Actions CI/CD."
    ],
    tags: ["FastAPI", "Next.js", "PostgreSQL", "YOLO11", "EasyOCR", "ERP & HRM", "Docker", "CI/CD"]
  },
  {
    role: "AI Engineer",
    company: "Softvence",
    location: "Dhaka (On-site)",
    period: "Nov 2025 – Jun 2026",
    logo: softvenceLogo,
    highlights: [
      "Engineered production multi-agent workflows and RAG pipelines for international clients using LangGraph, CrewAI, LangChain, GPT-4o, Gemini, and Groq across pgvector, Pinecone, and FAISS.",
      "Built a multi-tenant conversational AI platform serving 15+ specialized agents across 4 messaging channels, including a multimodal WhatsApp booking assistant for text, audio, and OCR inputs.",
      "Automated appointment booking, support ticket triage, and CRM synchronization across 5+ REST APIs and webhooks using n8n and scheduled background workers on AWS EC2."
    ],
    tags: ["LangGraph", "CrewAI", "Agentic RAG", "pgvector", "Pinecone", "n8n", "AWS EC2"]
  },
  {
    role: "Graduate Research Assistant (Data Science & Deep Learning)",
    company: "Metropolitan University",
    location: "Sylhet, Bangladesh",
    period: "Oct 2024 – May 2025",
    logo: metropolitanLogo,
    highlights: [
      "Processed and harmonized multi-region clinical cohorts and 58,885+ histopathology images through statistical EDA, missing-value imputation, outlier filtering, Chi-square selection, and PCA.",
      "Trained and benchmarked hybrid Vision Transformer (Swin + ResNet50), 1D CNN, and gradient-boosted ensemble models in PyTorch and TensorFlow, validating predictions with SHAP and LIME.",
      "Co-authored peer-reviewed manuscripts published in a Q2 SCI/Scopus journal (CMC) and arXiv, achieving state-of-the-art diagnostic performance across benchmark datasets."
    ],
    tags: ["PyTorch", "TensorFlow", "Scikit-learn", "Swin Transformer", "SHAP", "LIME", "PCA"]
  },
  {
    role: "Scientific Interview Lead & Research Contributor",
    company: "biggani.org",
    location: "Remote (Part-time)",
    period: "May 2024 – Apr 2025",
    logo: null,
    highlights: [
      "Led structured scientific interviews with prominent Bangladeshi and international researchers and professors across computational and scientific disciplines.",
      "Reviewed peer-reviewed literature and authored accessible, research-grounded articles for a wide online readership."
    ],
    tags: ["Scientific Communication", "Literature Review", "Research Interviews"]
  }
];

export const PUBLICATIONS = [
  {
    type: "Peer-Reviewed Journal · Q2 (SCI, Scopus)",
    year: "Mar 2025",
    title:
      "Harmonization of Heart Disease Dataset for Accurate Diagnosis: A Machine Learning Approach Enhanced by Feature Engineering",
    venue: "CMC: Computers, Materials & Continua (Tech Science Press)",
    logo: cmcLogo,
    summary:
      "Harmonized multi-cohort clinical datasets using statistical EDA, missing-value imputation, outlier treatment, feature interaction engineering, Chi-square selection, and PCA (retaining 95% variance). Benchmarked Random Forest, XGBoost, LightGBM, CatBoost, SVM, MLP, ensemble learners, and 1D CNN.",
    metrics: [
      "96.36% Accuracy",
      "99.51% Specificity",
      "+7% Feature Gain",
      "PCA (95% Variance)"
    ],
    url: "https://www.techscience.com/cmc/online/detail/22560",
    linkLabel: "Read Paper",
    citation:
      "Harmonization of Heart Disease Dataset for Accurate Diagnosis: A Machine Learning Approach Enhanced by Feature Engineering. Computers, Materials & Continua (CMC), Tech Science Press, Mar 2025. https://www.techscience.com/cmc/online/detail/22560"
  },
  {
    type: "Research Preprint · Computer Vision & XAI",
    year: "2026",
    title:
      "DSVTLA: Deep Swin Vision Transformer-Based Transfer Learning Architecture for Multi-Type Cancer Histopathological Cancer Image Classification",
    venue: "arXiv Preprint (arXiv:2604.09468, cs.CV)",
    logo: null,
    summary:
      "Engineered a hybrid Swin-Base Transformer and ResNet50 transfer-learning framework in PyTorch across 58,885 histopathological images spanning five cancer types (breast, oral, lung-colon, kidney, and leukemia), evaluated against nine deep learning baselines with LIME and SHAP explainability.",
    metrics: [
      "58,885 Images",
      "99.23% Breast Accuracy",
      "Up to 100% Subset Accuracy",
      "SHAP & LIME XAI"
    ],
    url: "https://arxiv.org/abs/2604.09468",
    linkLabel: "View on arXiv",
    citation:
      "DSVTLA: Deep Swin Vision Transformer-Based Transfer Learning Architecture for Multi-Type Cancer Histopathological Cancer Image Classification. arXiv preprint arXiv:2604.09468, 2026. https://arxiv.org/abs/2604.09468"
  }
];

export const AUTHORED_BOOK = {
  badge: "Published Textbook · ISBN 978-9994983711",
  year: "2023",
  title: "Learn C Programming: Part One",
  publisher: "Eliva Press",
  cover: elivaBookCover,
  description:
    "A structured Computer Science textbook introducing foundational systems programming in C, covering memory fundamentals, data types, operators, control structures, modular functions, arrays, and pointers with practical examples.",
  url: "https://www.elivapress.com/en/book/book-5799919985/",
  linkLabel: "View on Eliva Press"
};

export const PROJECTS = [
  {
    index: "01",
    name: "AI Stackex",
    tagline: "Multi-Tenant AI Growth, Omni-Channel CRM & Autonomous Voice SaaS",
    status: "Live Production",
    statusTone: "live",
    liveUrl: "https://app.aistackex.com",
    liveLabel: "Visit Live App",
    overview:
      "End-to-end schema-isolated multi-tenant SaaS unifying B2B lead intelligence, omni-channel social commerce CRM, unified RAG knowledge management, and low-latency voice agents.",
    highlights: [
      "Schema-isolated PostgreSQL multi-tenancy with RBAC, JWT and 2FA authentication, Fernet-encrypted BYOK vault, and automated Paddle subscription billing.",
      "Playwright headless crawler for B2B lead discovery, website and SEO auditing, and deduplication paired with approval-queued LLM email outreach.",
      "One-click Meta OAuth for Facebook, Messenger, Instagram, and WhatsApp with real-time webhooks, comment and DM auto-replies, human handover, and COD courier tracking.",
      "Low-latency Gemini Live, Telnyx, Twilio, and WhatsApp voice calling grounded in a unified RAG Master Knowledge Base, plus Meta Ads Spy and AI video studio."
    ],
    architectureSteps: [
      "Next.js 15 & React 19",
      "FastAPI Async Core",
      "Isolated PostgreSQL & Redis",
      "Meta Graph & Gemini Live SIP"
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "Playwright",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Docker",
      "GitHub Actions"
    ]
  },
  {
    index: "02",
    name: "Kavach",
    tagline: "On-Premise AI Cyber Defense, Reverse-Proxy WAF & Autonomous SOC",
    status: "On-Premise · Active R&D",
    statusTone: "rnd",
    liveUrl: null,
    liveLabel: null,
    overview:
      "Air-gapped enterprise API security shield, deception mesh, cryptographic ledger integrity verifier, and local-LLM Security Operations Center built for financial and healthcare systems.",
    highlights: [
      "Zero-code inline reverse-proxy WAF and API shield (Active Block and Shadow Monitor modes) defending against SQLi, XSS, BOLA and IDOR scraping, JWT tampering, JA4 bots, and prompt injection.",
      "Honeytoken canary records, hash-chained HMAC database ledger checks, SHA-256 WORM audit logs, and an air-gapped Ollama LLM investigator with a live Next.js SOC console.",
      "Automated 12-vector red-team attack simulator paired with legitimate user traffic replay validating exploit blocking with zero false positives."
    ],
    architectureSteps: [
      "Inline Reverse-Proxy WAF",
      "Canaries & HMAC Verifier",
      "SHA-256 WORM Blackbox",
      "Air-Gapped Ollama SOC"
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Ollama",
      "SSE Streaming",
      "HMAC & Scrypt",
      "OWASP AppSec"
    ]
  },
  {
    index: "03",
    name: "InfraPulse AIoT",
    tagline: "Industrial & Healthcare Predictive Telemetry & Pre-Fire Platform",
    status: "Industrial IoT · Active R&D",
    statusTone: "rnd",
    liveUrl: null,
    liveLabel: null,
    overview:
      "Deterministic statistical and machine-learning IIoT platform designed to detect electrical pre-fire faults, compressor and boiler wear, and cold-chain breaches across factories and hospitals.",
    highlights: [
      "Real-time MQTT and WebSocket telemetry pipeline for ESP32 and RS485 Modbus nodes tracking 3-phase load, busbar thermal rise, motor vibration, ICU oxygen pressure, and vaccine cold-chain drift.",
      "Zero-hallucination statistical pipeline using self-calibrating baselines, CUSUM change-point detection, FFT vibration spectral features, Isolation Forest, and LightGBM failure prediction.",
      "Thermal time-to-breach regression and SHAP root-cause attribution supporting maintenance teams and automated compliance audits."
    ],
    architectureSteps: [
      "ESP32 & RS485 Modbus",
      "Mosquitto MQTT Broker",
      "FastAPI & TimescaleDB",
      "FFT, CUSUM & LightGBM + SHAP"
    ],
    stack: [
      "Python",
      "FastAPI",
      "MQTT",
      "ESP32 & Modbus",
      "Scikit-learn",
      "LightGBM",
      "SHAP",
      "SciPy (FFT)",
      "TimescaleDB",
      "WebSockets",
      "Next.js"
    ]
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "Data Science & Statistical ML",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "SciPy",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "Feature Engineering",
      "PCA",
      "CUSUM",
      "SHAP",
      "LIME"
    ]
  },
  {
    category: "Deep Learning & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "Swin Transformer",
      "ResNet",
      "1D & 2D CNN",
      "Transfer Learning",
      "YOLO11",
      "OpenCV",
      "EasyOCR",
      "ANPR"
    ]
  },
  {
    category: "LLM, Agentic RAG & Voice AI",
    items: [
      "LangChain",
      "LangGraph",
      "CrewAI",
      "Agentic RAG",
      "MCP",
      "OpenAI",
      "Gemini",
      "Groq",
      "Ollama",
      "pgvector",
      "Pinecone",
      "FAISS",
      "Twilio",
      "Telnyx",
      "ElevenLabs"
    ]
  },
  {
    category: "Backend, IoT & Automation",
    items: [
      "FastAPI",
      "Node.js",
      "Laravel (PHP)",
      "REST APIs",
      "WebSockets",
      "MQTT",
      "ESP32 & Modbus",
      "Asyncio",
      "SQLAlchemy",
      "n8n",
      "Playwright",
      "Meta Graph API"
    ]
  },
  {
    category: "Frontend & Databases",
    items: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "PostgreSQL",
      "TimescaleDB",
      "MySQL",
      "MongoDB",
      "Redis",
      "Supabase"
    ]
  },
  {
    category: "Enterprise SaaS, AppSec & Cloud",
    items: [
      "Multi-Tenant SaaS",
      "ERP, HRM & CRM",
      "RBAC",
      "JWT & 2FA",
      "OWASP Security",
      "Reverse-Proxy WAF",
      "Stripe & Paddle",
      "Docker Compose",
      "GitHub Actions",
      "Nginx",
      "Linux VPS",
      "AWS EC2"
    ]
  }
];

export const EDUCATION = [
  {
    degree: "M.Sc. in Applied Statistics and Data Science",
    institution: "Jahangirnagar University",
    location: "Dhaka, Bangladesh",
    period: "2026 – Present",
    logo: jahangirnagarLogo,
    details:
      "Graduate coursework and research focused on statistical inference, stochastic modeling, multivariate analysis, and applied machine learning."
  },
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Metropolitan University",
    location: "Sylhet, Bangladesh",
    period: "2021 – 2025",
    badge: "CGPA: 3.67 / 4.00",
    logo: metropolitanLogo,
    details:
      "Undergraduate thesis and research in medical computer vision and clinical machine learning. Earned Champion and 2nd Runner-Up honors in inter-university autonomous robotics competitions."
  }
];
