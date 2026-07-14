export const profile = {
  name: "Sreemansai Vishvaksena",
  shortName: "Sreeman",
  role: "Software Engineer",
  tagline: "Coder from the pre-AI era.",
  location: "Hyderabad, India",
  email: "sreemanlingala333@gmail.com",
  available: true,
  socials: {
    github: "https://github.com/Sreeman45",
    linkedin: "https://www.linkedin.com/in/sreeman-reddy-0aba64295/",
    twitter: "https://x.com/sreeman45",
  },
};

export const bio = [
  "Hey, I'm Sreeman — a full stack developer & AI engineer from Hyderabad, India. By day I build real-time digital twins and enterprise AI platforms at Zenfinity Energy; on the side I take up freelance work — web apps, AI agents, and bots that live in your Discord.",
  "I earned my stripes the hard way: 1000s of bugs debugged by hand and countless sleepless nights, long before AI could write a line of code for anyone. In my free time you'll find me contributing to open source or hunting hackathon bounties.",
];

export const statsLine = "1000+ bugs squashed by hand · ∞ sleepless nights · 15+ projects shipped";

export const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "C",
  "React",
  "Next.js",
  "Astro",
  "Tailwind CSS",
  "shadcn/ui",
  "Node.js",
  "Bun",
  "Express.js",
  "FastAPI",
  "WebSockets",
  "PostgreSQL",
  "MongoDB",
  "TimescaleDB",
  "Redis",
  "Prisma",
  "Drizzle",
  "Convex",
  "Docker",
  "Kafka",
  "MQTT",
  "LangChain",
  "LangGraph",
  "RAG",
  "LLM APIs",
  "n8n",
  "AWS",
  "GCP",
  "Cloudflare",
];

export interface WorkEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  tech: string[];
}

export const work: WorkEntry[] = [
  {
    company: "Zenfinity Energy",
    role: "Full Stack Engineer",
    location: "Hyderabad, India",
    period: "Dec 2025 — Present",
    current: true,
    points: [
      "Architected and built Iris, a Digital Twin platform for battery intelligence — scalable real-time data pipelines, live SSE dashboards, workflow automation and backend services handling high-frequency telemetry.",
      "Engineered Volta, an enterprise AI knowledge platform automating issue management, ticket creation, semantic search and Q&A using LangChain and LLMs.",
      "Led the company's e-commerce migration from Shopify to Next.js — inventory management, CRM integrations, admin tooling and database architecture.",
      "Migrated production storage and hosting from GCP to AWS (EC2, S3, CloudFront), cutting cloud costs by 50% while maintaining reliability.",
      "Managed a team of 2 interns, reporting directly to the product manager.",
    ],
    tech: ["TypeScript", "Python", "Next.js", "MQTT", "Redis", "TimescaleDB", "PostgreSQL", "LangChain", "AWS", "GCP"],
  },
  {
    company: "Zenfinity Energy",
    role: "SDE Intern",
    location: "Hyderabad, India",
    period: "Aug 2025 — Nov 2025",
    points: [
      "Built an inventory management system from scratch for daily company-wide use.",
      "Built the Battery Aadhar platform tracking battery cycles with real-time streaming from EV batteries (IoT) via Kafka.",
      "Integrated a blockchain layer for immutable data storage, lifting customer satisfaction by 30%.",
      "Architected database schemas for smooth, efficient data retrieval.",
    ],
    tech: ["TypeScript", "Next.js", "Kafka", "WebSockets", "Docker"],
  },
  {
    company: "Modelsuite.ai",
    role: "Full Stack Developer Intern",
    location: "Remote",
    period: "May 2025 — Jul 2025",
    points: [
      "Built core React components, delivering polished UI with highly optimized code.",
      "Shipped a content-upload feature for sharing image, video, audio and PDF files between agencies and models.",
    ],
    tech: ["MERN Stack", "Tailwind CSS", "Redux"],
  },
  {
    company: "DCverse",
    role: "Frontend Developer Intern",
    location: "Remote",
    period: "Jan 2025 — Mar 2025",
    points: [
      "Built core components in React with a high percentage of client satisfaction.",
      "Built chatbot UIs that improved customer engagement by 20%.",
    ],
    tech: ["React", "TypeScript", "Redux"],
  },
  {
    company: "Freelance & Open Source",
    role: "Full Stack Engineer",
    location: "Remote",
    period: "2024 — Present",
    current: true,
    points: [
      "Coded and shipped multiple AI, Discord and Telegram bots for communities and client integrations, including RAG-powered chatbots.",
      "Actively contribute to interesting open-source repositories.",
      "Regular at hackathons, hunting bounties. Active member of 100xdevs cohort-2.",
    ],
    tech: ["discord.js", "Telegraf", "LangChain", "RAG", "Next.js", "TypeScript"],
  },
];

export const research = [
  {
    title: "Deep Learning Based Forest Wildfire Detection",
    description:
      "A deep-learning experiment on forest wildfire detection in machine vision — joint research published in the International Research Journal of Modernization in Engineering, Technology and Science.",
    tags: ["IRJMETS", "Deep Learning", "Machine Vision", "Research"],
    link: "https://drive.google.com/file/d/1Lo0xdYFEulNQKfFaCOni69ExDkej-8oi/view?usp=drivesdk",
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  live?: string;
  github?: string;
  accent: string;
}

export const projects: Project[] = [
  {
    title: "formsAI",
    description:
      "An AI form builder that generates survey, job and questionnaire forms from a single prompt, with a Q&A chatbot that lifted user satisfaction by 30%.",
    tech: ["Next.js", "TypeScript", "Convex", "Gemini API", "Clerk", "shadcn/ui"],
    live: "https://form-ai-chi.vercel.app",
    github: "https://github.com/Sreeman45/formAI",
    accent: "mauve",
  },
  {
    title: "Image2code",
    description:
      "Converts any image, screenshot or wireframe into working code using LLMs. Crossed 100+ users within the first week of launch.",
    tech: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Firebase", "LLM APIs"],
    live: "https://imagetocod.netlify.app/",
    github: "https://github.com/Sreeman45/image2code",
    accent: "blue",
  },
  {
    title: "QuickNote",
    description:
      "Notes app with a voice-recording chatbot agent, JWT + bcrypt security and a highly scalable CRUD backend.",
    tech: ["MERN Stack", "Tailwind CSS", "Gemini LLM"],
    github: "https://github.com/Sreeman45/QuickNote",
    accent: "green",
  },
  {
    title: "AI / Discord / Telegram Bots",
    description:
      "A fleet of social-media bots and RAG-powered chatbots built for communities and integrations.",
    tech: ["discord.js", "Telegraf", "LangChain", "RAG"],
    github: "https://github.com/Sreeman45",
    accent: "pink",
  },
  {
    title: "commitChecker",
    description: "Inspect any GitHub repo's daily commits with beautiful charts.",
    tech: ["React", "TypeScript", "Recharts", "shadcn/ui"],
    live: "https://commitchecker.vercel.app/",
    github: "https://github.com/Sreeman45/commit_Checker",
    accent: "peach",
  },
  {
    title: "Text Editor",
    description: "A clean, distraction-free text editor with Google OAuth.",
    tech: ["React", "Google OAuth"],
    live: "https://warrante-me.vercel.app/",
    github: "https://github.com/Sreeman45/Text-editor",
    accent: "yellow",
  },
  {
    title: "URL Shortener",
    description: "Paste a URL, hit submit — done. Your short link is ready.",
    tech: ["Node.js", "Express", "MongoDB"],
    live: "https://url-shortener-omega-gray.vercel.app/",
    github: "https://github.com/Sreeman45/url-shortener",
    accent: "teal",
  },
  {
    title: "Weather App",
    description: "Live weather lookups for any city on the planet.",
    tech: ["JavaScript", "Weather API"],
    live: "https://sreeman45.github.io/wheather-app/",
    accent: "sky",
  },
];
