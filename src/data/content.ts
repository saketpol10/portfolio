// All text on the site lives here. Edit this file to update content;
// the layout files only decide how it looks.

export const profile = {
  name: "Saket Pol",
  role: "AI engineer building agentic systems, retrieval pipelines and vision models.",
  intro:
    "I'm an MSc Computer Science & Engineering student at TU Eindhoven. I like taking an idea all the way to something people can use, and then checking that it actually holds up.",
  availability: [
    "Open to thesis internships from March 2027",
    "and full-time roles from January 2028.",
  ],
  location: "Eindhoven, Netherlands",
  email: "saketpol10@gmail.com",
  github: "https://github.com/saketpol10",
  linkedin: "https://www.linkedin.com/in/saket-pol/",
  resume: "/saket-pol-resume.pdf",
};

export type Media =
  | { kind: "image"; src: string; alt: string }
  | { kind: "terminal"; caption: string; lines: string[] }
  | { kind: "pipeline"; caption: string; stages: string[]; methods: string[] };

export type Project = {
  id: string;
  name: string;
  area: string;
  summary: string;
  points: string[];
  stack: string[];
  status?: string;
  links: { label: string; href: string }[];
  media: Media;
};

export const projects: Project[] = [
  {
    id: "researchwiki",
    name: "ResearchWiki",
    area: "Agentic AI",
    summary:
      "Give it any topic and a team of agents researches it: a planner splits the question, researchers search the web in parallel, a writer produces a cited report and a judge scores it.",
    points: [
      "Four-stage pipeline: planner, parallel researcher agents (asyncio), a streaming synthesizer and an LLM-as-judge evaluator.",
      "Typed contracts between agents with Pydantic v2; every finding carries a confidence score the writer uses to weigh evidence.",
      "Reports are scored for relevance, depth, factual grounding and actionability, so quality is measured rather than assumed.",
      "Tuned for Groq's free tier: page fetches have hard deadlines and the researchers run on a smaller model with its own token quota, cutting a full run from 48–109 s to 13–19 s with no rate-limit stalls.",
    ],
    stack: ["Python", "asyncio", "Pydantic v2", "Groq (GPT-OSS 120B and 20B)", "DuckDuckGo search", "trafilatura"],
    links: [{ label: "Code", href: "https://github.com/saketpol10/ResearchWiki" }],
    media: {
      kind: "terminal",
      caption: "A real run, trimmed",
      lines: [
        "$ python main.py \"benefits of static site generators\"",
        "",
        "Step 1/4  Planning           5 sub-questions",
        "Step 2/4  Researching        5 findings, in parallel",
        "Step 3/4  Synthesizing       streaming report…",
        "Step 4/4  Evaluating",
        "",
        "  Relevance           9/10",
        "  Depth               7/10",
        "  Factual grounding   8/10",
        "  Actionability       6/10",
        "",
        "  Overall 7.5/10: comprehensive and well-sourced,",
        "  lacks concrete implementation guidance.",
      ],
    },
  },
  {
    id: "reposage",
    name: "RepoSage",
    area: "Retrieval-augmented generation",
    summary:
      "Point it at a public GitHub repository and ask questions in plain English. Every answer cites the exact files and line numbers it came from.",
    points: [
      "Indexing pipeline: fetches a repo through the GitHub API, splits code with language-aware chunkers and embeds it into Qdrant.",
      "Repo-scoped retrieval: questions are embedded at query time and the top five chunks, plus chat history, ground the answer.",
      "Answers stream token by token over server-sent events; FastAPI backend with JWT auth and PostgreSQL, Next.js frontend, CI/CD on GitHub Actions.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Qdrant", "sentence-transformers", "Groq (GPT-OSS 120B)", "Next.js", "TypeScript"],
    status: "Backend being redeployed",
    links: [{ label: "Code", href: "https://github.com/saketpol10/RepoSage" }],
    media: { kind: "image", src: "/projects/reposage.png", alt: "RepoSage landing page showing a question about authentication answered with file and line citations" },
  },
  {
    id: "offerscan",
    name: "OfferScan",
    area: "Applied LLM product",
    summary:
      "Paste a job offer or employment contract and get its risky clauses (non-competes, IP grabs, clawbacks, arbitration) explained in plain English, with what you can negotiate.",
    points: [
      "Structured LLM analysis in JSON mode, ranking each clause by severity with an explanation and a negotiation tip.",
      "Per-IP rate limiting with Upstash Redis that fails open, so an outage in the limiter never takes the product down.",
      "Traced with OpenTelemetry; the Vercel project and its configuration are managed as code with Terraform.",
    ],
    stack: ["Next.js", "TypeScript", "Groq (GPT-OSS 120B)", "Upstash Redis", "OpenTelemetry", "Terraform", "Vercel"],
    links: [
      { label: "Live demo", href: "https://offer-scanner.vercel.app" },
      { label: "Code", href: "https://github.com/saketpol10/offer-scan" },
    ],
    media: { kind: "image", src: "/projects/offerscan.png", alt: "OfferScan landing page inviting you to paste a job offer for analysis" },
  },
  {
    id: "continual-alignment",
    name: "Continual Alignment",
    area: "LLM fine-tuning research",
    summary:
      "When you align a language model in stages (first helpfulness, then safety, then coding), does each stage erase the last? This project measures that forgetting and tests ways to prevent it.",
    points: [
      "Sequential DPO fine-tuning with LoRA across three preference datasets, run as one reproducible pipeline.",
      "Four strategies compared side by side: naive sequential training, experience replay, elastic weight consolidation and isolated adapters.",
      "Every adapter is evaluated on every task to build a full results matrix, from which backward and forward transfer are computed.",
    ],
    stack: ["PyTorch", "Hugging Face TRL", "PEFT / LoRA", "DPO", "lm-evaluation-harness"],
    status: "In progress: pipeline verified end to end, full experiments next",
    links: [],
    media: {
      kind: "pipeline",
      caption: "Three alignment stages, four ways to train through them",
      stages: ["Base model", "Helpfulness", "Safety", "Coding"],
      methods: ["Sequential", "Replay", "EWC", "Isolated adapters"],
    },
  },
  {
    id: "datalens",
    name: "DataLens",
    area: "LLM-assisted analysis",
    summary:
      "Hand it any CSV and get an analyst's first read: a statistical profile, what the data is about, notable findings, anomalies and what to analyse next.",
    points: [
      "Deterministic profiling with pandas (types, missing values, IQR outliers, correlations) before any model is involved.",
      "The LLM infers the dataset's domain from columns and samples, then reasons over the profile rather than raw rows.",
      "Runs end to end in about four seconds on the Titanic dataset and saves a Markdown report.",
    ],
    stack: ["Python", "pandas", "Pydantic", "Groq (GPT-OSS 120B)", "Rich"],
    links: [{ label: "Code", href: "https://github.com/saketpol10/datalens" }],
    media: {
      kind: "terminal",
      caption: "Output on titanic.csv, trimmed",
      lines: [
        "$ python main.py titanic.csv",
        "",
        "Rows 891   Columns 12   Missing cells 8.1%",
        "",
        "Top correlations",
        "  Pclass ↔ Fare      0.549",
        "  SibSp  ↔ Parch     0.415",
        "",
        "Domain: transportation. Likely target: Survived",
        "",
        "Key finding",
        "  Fare is heavily right-skewed (median 14.45,",
        "  mean 32.20), which inflates its link to class.",
        "",
        "Saved → titanic_analysis.md      Total 4.4s",
      ],
    },
  },
];

export const research = {
  title: "Context-aware scar segmentation in cardiac MRI",
  org: "TU Eindhoven, Department of Mathematics and Computer Science",
  dates: "July – October 2026",
  question:
    "Can neighbouring MRI slices help a model find scar tissue in the slice it is looking at?",
  body: [
    "Scar in late gadolinium enhancement (LGE) MRI is small, irregular and easy to confuse with bright blood. I adapted a context-aware U-Net–transformer from cine to LGE imaging and designed a centre-query attention block, in which the target slice reads from its two neighbours while only its own representation is updated.",
    "I built the framework to train and evaluate 30 model variants on TU/e's GPU cluster across 165 patients and 1,585 slices, comparing initialisation, loss, augmentation and sampling choices, and reported every result with patient-bootstrap confidence intervals.",
  ],
  caveat:
    "The best recipe also changes initialisation, loss and augmentation, so the gain is not attributed to attention alone.",
  // Validation set: 98 scar-positive and 141 scar-negative slices.
  metrics: [
    { label: "Scar Dice", note: "higher is better", baseline: 0.509, best: 0.572, min: 0.4, max: 0.65, format: "dec" },
    { label: "Scar-free slices with false scar", note: "lower is better", baseline: 38.3, best: 4.3, min: 0, max: 45, format: "pct" },
    { label: "Scar burden error", note: "lower is better, percentage points", baseline: 4.56, best: 3.12, min: 2, max: 5.5, format: "pp" },
  ],
  series: { baseline: "U-Net baseline", best: "Best context model" },
};

export const publication = {
  title: "AyurSanvaad: A Multilingual Chatbot for Ayurvedic Consultation using LLMs",
  authors: "S. Pol, A. Malusare, T. Parchure, J. Narkhede, S. Yenishetti, L. Panat",
  venue: "Advances in Health Sciences Research, Atlantis Press, 2025",
  href: "https://doi.org/10.2991/978-94-6463-831-8_41",
};

export const experience = [
  {
    when: "Jul – Oct 2026",
    title: "Research Intern",
    org: "TU Eindhoven",
    text: "Extended a multi-repository medical imaging codebase from cine to LGE cardiac MRI and ran 30 segmentation experiments on the HPC cluster (SLURM, GPUs). Wrote up the design choices and results in a technical report.",
  },
  {
    when: "Aug 2024 – Jun 2025",
    title: "Thesis Intern",
    org: "Centre for Development of Advanced Computing (C-DAC), Pune",
    text: "Built a modular RAG framework that grounds large language models in Indian medicinal knowledge, deployed it as a containerised assistant on the company's servers, and published the work.",
  },
];

export const education = [
  { when: "2026 – 2028", title: "MSc Computer Science & Engineering", org: "Eindhoven University of Technology", detail: "GPA 8/10" },
  { when: "2021 – 2025", title: "BE Computer Engineering", org: "Savitribai Phule Pune University", detail: "GPA 9/10" },
];

export const skills = [
  { group: "Languages", items: "Python, C++, SQL, TypeScript" },
  { group: "Machine learning", items: "PyTorch, scikit-learn, MONAI, Hugging Face TRL and PEFT, LoRA, DPO" },
  { group: "LLMs and agents", items: "Multi-agent pipelines, RAG, LLM-as-judge evaluation, Qdrant, FAISS, ChromaDB" },
  { group: "Engineering", items: "FastAPI, Next.js, Docker, SLURM and HPC, GitHub Actions, Terraform, Vercel, AWS" },
];

export const about = {
  body: [
    "I came to AI through retrieval: my bachelor's thesis grounded language models in medicinal texts, and that turned into a published paper. Since then I've moved between building agent systems, fine-tuning models and training vision networks on clinical data, and I enjoy all three.",
    "What ties my work together is a habit of verifying things. I like systems with measurable behaviour, evaluations that say something real, and demos that still work when someone actually clicks them.",
  ],
  learning:
    "Currently learning inference engineering (batching, KV caching, quantisation and serving) and how to evaluate agents that use tools.",
  outside:
    "Away from the keyboard I'm usually out running, playing football, trying a new recipe, or rereading The Lord of the Rings for the umpteenth time.",
};
