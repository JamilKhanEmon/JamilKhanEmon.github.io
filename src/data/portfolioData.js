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
  statusBadge: "M.Sc. in Applied Statistics & Data Science · Open to AI & Data Science Roles",
  location: "Dhaka, Bangladesh",
  email: "jamilkhanemon@gmail.com",
  phone: "+880 1760 413449",
  whatsappUrl: "https://wa.me/8801760413449",
  resumePdfPath: "/jamil_khan.pdf",
  github: "https://github.com/JamilKhanEmon",
  linkedin: "https://linkedin.com/in/jamilkhanemon",
  arxiv: "https://arxiv.org/abs/2604.09468",
  summary:
    "AI Engineer and Data Scientist with nearly 2 years of experience across production AI systems, empirical machine learning research, and full-stack enterprise software. Published ML/DL researcher (Q2 SCI/Scopus, arXiv) currently pursuing an M.Sc. in Applied Statistics and Data Science at Jahangirnagar University.",
  secondarySummary:
    "I specialize in statistical data harmonization, time-series anomaly detection, deep computer vision, and Explainable AI (SHAP, LIME), alongside shipping schema-isolated multi-tenant SaaS, Agentic RAG, Voice AI, Industrial IoT, and enterprise ERP/HRM/CRM systems.",
  snapshot: [
    {
      label: "Current Position",
      value: "AI Engineer (Full Stack) · Nibiz Soft"
    },
    {
      label: "Graduate Research",
      value: "M.Sc. Applied Statistics & Data Science · JU"
    },
    {
      label: "Publications",
      value: "CMC (Q2, SCI, Scopus) · arXiv · 1 Authored Book"
    },
    {
      label: "Live Production SaaS",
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
    location: "Uttara, Dhaka, Bangladesh · On-site",
    period: "Jul 2026 – Present",
    logo: nibizLogo,
    highlights: [
      "Architected and customized production ERP and HRM modules covering inventory, procurement, invoicing, order and courier fulfillment, attendance, approval workflows, and multi-role RBAC dashboards.",
      "Curated visual datasets and trained custom YOLO, OpenCV, and OCR models from scratch to deploy an AI CCTV & Smart Toll System featuring real-time vehicle detection, ANPR plate recognition, and automated toll billing.",
      "Built internal RAG assistants, automated website/SEO data pipelines, predictive lead scoring, and voice/email outreach services integrated with FastAPI and PostgreSQL.",
      "Owned relational schema design, query optimization, and containerized Linux VPS deployments using Docker Compose, Nginx, and GitHub Actions CI/CD."
    ],
    tags: ["FastAPI", "Next.js", "PostgreSQL", "YOLO11", "EasyOCR", "ERP/HRM", "Docker", "CI/CD"]
  },
  {
    role: "AI Engineer",
    company: "Softvence",
    location: "Dhaka, Bangladesh · On-site",
    period: "Nov 2025 – Jun 2026",
    logo: softvenceLogo,
    highlights: [
      "Engineered production multi-agent workflows and RAG pipelines for international clients using LangGraph, CrewAI, LangChain, GPT-4o, Gemini, and Groq across pgvector, Pinecone, and FAISS with LangSmith observability.",
      "Built a multi-tenant conversational AI platform supporting 15+ specialized agents across 4 messaging channels, including a multimodal WhatsApp booking assistant handling text, audio, and OCR document inputs.",
      "Designed event-driven n8n automations and scheduled background workers across 5+ REST APIs and webhooks for appointment booking, support ticket triage, and CRM sync, deployed on AWS EC2 via Docker and CI/CD."
    ],
    tags: ["LangGraph", "CrewAI", "RAG", "pgvector", "Pinecone", "n8n", "AWS EC2"]
  },
  {
    role: "Graduate Research Assistant (Data Science & Deep Learning)",
    company: "Metropolitan University",
    location: "Sylhet, Bangladesh",
    period: "Oct 2024 – May 2025",
    logo: metropolitanLogo,
    highlights: [
      "Processed and harmonized multi-region clinical cohorts and 58,885+ histopathology images, executing statistical correlation analysis, missing-value imputation, outlier treatment, Chi-square feature selection, and PCA.",
      "Trained and benchmarked hybrid Vision Transformer (Swin + ResNet50), 1D CNN, and gradient-boosted ensemble models in PyTorch and TensorFlow, validating diagnostic predictions with SHAP, LIME, and occlusion sensitivity.",
      "Co-authored empirical studies published in a Q2 SCI/Scopus journal (CMC) and arXiv, achieving state-of-the-art classification accuracy across medical benchmarks."
    ],
    tags: ["PyTorch", "TensorFlow", "Scikit-learn", "Swin Transformer", "SHAP", "LIME", "PCA"]
  },
  {
    role: "Scientific Interview Lead & Research Contributor",
    company: "biggani.org",
    location: "Remote · Part-time",
    period: "May 2024 – Apr 2025",
    logo: null,
    highlights: [
      "Led structured scientific interviews with prominent Bangladeshi and international researchers and professors across emerging computational and scientific fields.",
      "Analyzed peer-reviewed literature and authored research-backed articles translating complex scientific and data-driven breakthroughs for a wide online readership."
    ],
    tags: ["Scientific Communication", "Literature Review", "Research Interviews"]
  }
];

export const PUBLICATIONS = [
  {
    type: "Peer-Reviewed Journal · Q2 · SCI · Scopus",
    year: "Mar 2025",
    title:
      "Harmonization of Heart Disease Dataset for Accurate Diagnosis: A Machine Learning Approach Enhanced by Feature Engineering",
    venue: "CMC: Computers, Materials & Continua (Tech Science Press)",
    logo: cmcLogo,
    summary:
      "Harmonized multi-cohort clinical datasets through statistical EDA, missing-value imputation, outlier filtering, feature interaction engineering, Chi-square selection, and PCA (retaining 95% variance). Benchmarked RF, XGBoost, LightGBM, CatBoost, SVM, MLP, ensemble learners, and 1D CNN.",
    metrics: [
      "96.36% Diagnostic Accuracy",
      "99.51% Specificity",
      "+7% Gain via Feature Engineering",
      "PCA (95% Variance)"
    ],
    url: "https://www.techscience.com/cmc/online/detail/22560",
    linkLabel: "Read Published Paper",
    citation:
      "Harmonization of Heart Disease Dataset for Accurate Diagnosis: A Machine Learning Approach Enhanced by Feature Engineering. Computers, Materials & Continua (CMC), Tech Science Press, Mar 2025. https://www.techscience.com/cmc/online/detail/22560"
  },
  {
    type: "Research Preprint · Computer Vision & XAI",
    year: "2026",
    title:
      "DSVTLA: Deep Swin Vision Transformer-Based Transfer Learning Architecture for Multi-Type Cancer Histopathological Cancer Image Classification",
    venue: "arXiv Preprint (arXiv:2604.09468 · cs.CV)",
    logo: null,
    summary:
      "Designed a hybrid Swin-Base Transformer + ResNet50 transfer-learning framework in PyTorch across 58,885 histopathological images spanning 5 public cancer datasets (breast, oral, lung-colon, kidney, and leukemia), benchmarked against 9 deep learning baselines with LIME, SHAP, and occlusion sensitivity.",
    metrics: [
      "58,885 Medical Images",
      "99.23% Breast Cancer Accuracy",
      "Up to 100% Subset Accuracy",
      "LIME & SHAP Explainability"
    ],
    url: "https://arxiv.org/abs/2604.09468",
    linkLabel: "View on arXiv",
    citation:
      "DSVTLA: Deep Swin Vision Transformer-Based Transfer Learning Architecture for Multi-Type Cancer Histopathological Cancer Image Classification. arXiv preprint arXiv:2604.09468, 2026. https://arxiv.org/abs/2604.09468"
  }
];

export const AUTHORED_BOOK = {
  badge: "Authored Computer Science Book · ISBN: 978-9994983711",
  year: "2023",
  title: "Learn C Programming: Part One",
  publisher: "Eliva Press",
  cover: elivaBookCover,
  description:
    "A structured, beginner-focused Computer Science textbook introducing foundational systems programming in C—covering memory model fundamentals, data types, operators, control flow, modular functions, arrays, and pointers with worked examples.",
  url: "https://www.elivapress.com/en/book/book-5799919985/",
  linkLabel: "View Book on Eliva Press"
};

export const PROJECTS = [
  {
    name: "AI Stackex",
    tagline: "Multi-Tenant AI Growth, Omni-Channel CRM & Autonomous Voice SaaS",
    status: "Live Production SaaS",
    statusTone: "live",
    liveUrl: "https://app.aistackex.com",
    liveLabel: "app.aistackex.com",
    overview:
      "End-to-end schema-isolated multi-tenant AI SaaS unifying B2B lead discovery, omni-channel social commerce CRM, unified RAG knowledge management, and low-latency autonomous voice agents.",
    highlights: [
      "Schema-isolated PostgreSQL multi-tenancy with RBAC, JWT + 2FA authentication, Fernet-encrypted BYOK credential vault, and automated Paddle subscription lifecycle billing.",
      "Playwright headless B2B crawler for business discovery, website/SEO data extraction, and deduplication paired with human-approved LLM email outreach (Gemini, OpenAI, Ollama, SMTP).",
      "1-click Meta OAuth across Facebook, Messenger, Instagram, and WhatsApp Business with real-time webhooks, comment/DM auto-reply, per-chat AI-to-human handover, and COD order/courier tracking.",
      "Low-latency Gemini Live + Telnyx/Twilio/WhatsApp voice calling grounded in a unified RAG Master Knowledge Base (URL scraping, docs, voice-to-KB), alongside Meta Ads Spy, CAPI, and AI video studio."
    ],
    architectureFlow: "Next.js 15 / React 19 → FastAPI Async Core → Schema-Isolated PostgreSQL + Redis → Playwright / Meta Graph / Gemini Live SIP",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy (Async)",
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
    name: "Kavach",
    tagline: "On-Premise AI Cyber Defense, Reverse-Proxy WAF & Autonomous SOC",
    status: "On-Premise · Active R&D",
    statusTone: "rnd",
    liveUrl: null,
    liveLabel: null,
    overview:
      "Air-gapped, zero-egress enterprise API security shield, deception mesh, cryptographic database integrity verifier, and local-LLM Security Operations Center designed for banking and healthcare workloads.",
    highlights: [
      "Zero-code inline reverse-proxy WAF and API shield (Active Block & 7-Day Shadow Monitor modes) mitigating SQLi/XSS, BOLA/IDOR scraping, JWT tampering (alg:none / jku), JA4 bot anomalies, and prompt injection.",
      "Honeytoken canary records, hash-chained HMAC database ledger verification, SHA-256 WORM audit blackbox logs, and an air-gapped Ollama LLM incident investigator with a real-time Next.js SOC wallboard.",
      "Built-in 12-vector automated red-team attack simulator paired with legitimate user traffic replay validating exploit blocking at 0% false positives."
    ],
    architectureFlow: "Inline Reverse-Proxy WAF → Deception Canaries + HMAC Ledger Verifier → SHA-256 WORM Blackbox → Local Ollama SOC Console",
    stack: [
      "Node.js",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Ollama (Local LLM)",
      "Server-Sent Events (SSE)",
      "HMAC / Scrypt Cryptography",
      "OWASP API Security"
    ]
  },
  {
    name: "InfraPulse AIoT",
    tagline: "Industrial & Healthcare Predictive Telemetry & Pre-Fire Safety Platform",
    status: "Industrial IoT · Active R&D",
    statusTone: "rnd",
    liveUrl: null,
    liveLabel: null,
    overview:
      "Deterministic statistical and machine-learning IIoT telemetry platform engineered to detect electrical pre-fire faults, compressor/boiler degradation, and cold-chain breaches across garment factories and hospital critical care units.",
    highlights: [
      "Real-time MQTT and WebSocket ingestion pipeline for ESP32 and RS485 Modbus sensor nodes monitoring 3-phase electrical load, busbar thermal rise, motor vibration, ICU oxygen pressure, and vaccine/blood-bank cold-chain drift.",
      "Zero-hallucination statistical ML pipeline using per-asset self-calibrating baselines, CUSUM change-point detection, FFT vibration spectral features, Isolation Forest anomaly scoring, and LightGBM failure prediction.",
      "Linear/exponential thermal time-to-breach forecasting and SHAP root-cause feature attribution for maintenance engineers and Accord/ESG compliance reporting."
    ],
    architectureFlow: "ESP32 / RS485 Modbus Nodes → Mosquitto MQTT → FastAPI Stream Worker + TimescaleDB → FFT / CUSUM / LightGBM + SHAP Attribution",
    stack: [
      "Python",
      "FastAPI",
      "MQTT (Mosquitto)",
      "ESP32 / RS485 Modbus",
      "Scikit-learn",
      "LightGBM",
      "SHAP",
      "SciPy (FFT)",
      "PostgreSQL / TimescaleDB",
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
      "1D / 2D CNN",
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
      "ESP32 / Modbus",
      "Asyncio",
      "SQLAlchemy (Async)",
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
      "ERP / HRM / CRM",
      "RBAC",
      "JWT / 2FA",
      "OWASP API Security",
      "Reverse-Proxy WAF",
      "Stripe & Paddle",
      "Docker Compose",
      "GitHub Actions (CI/CD)",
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
      "Undergraduate research in medical computer vision and clinical machine learning; recipient of Champion and 2nd Runner-Up honors in inter-university autonomous robotics competitions."
  }
];
