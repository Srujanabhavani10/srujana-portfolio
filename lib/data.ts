export const INTERNSHIP = {
  role: "Backend Intern",
  company: "Nosh by Euphotic Labs",
  period: "2025 — Present",
  summary:
    "Building and debugging AWS-backed services behind Nosh's live AI customer support platform (WhatsApp + voice).",
  responsibilities: [
    "Build and debug backend features for a live product site across AWS API Gateway, DynamoDB, and S3.",
    "Support the AI-first support stack: DynamoDB modeling for sessions and tickets, API Gateway request handling, and S3-based message archiving.",
    "Trace and fix issues across API request/response flows, DynamoDB operations, and S3 integrations to keep production stable.",
    "Collaborate with the backend team to reproduce, isolate, and resolve bugs in a cloud-based architecture.",
  ],
  technologies: [
    "AWS API Gateway",
    "DynamoDB",
    "Amazon S3",
    "Backend debugging",
    "REST APIs",
  ],
} as const;

export const ABOUT = {
  intro:
    "I'm a CSIT undergraduate at MLR Institute of Technology, currently a Backend Intern at Nosh by Euphotic Labs. I build full-stack and AI-powered features — from NLP complaint routing to real-time dashboards and cloud-backed APIs.",
  focus:
    "I care about software that survives real users: stable AWS pipelines, clear admin dashboards, and interfaces that stay usable on slow connections.",
  education: {
    school: "MLR Institute of Technology",
    degree: "B.Tech — Computer Science & IT",
    years: "2023 — Present",
    gpa: "8.58 / 10",
  },
  experience: [
    {
      role: "College-Level Winner",
      org: "Smart India Hackathon (SIH)",
      detail:
        "AI-based train induction planning system for Kerala Metro — automates daily scheduling that was previously manual.",
    },
    {
      role: "Core Member",
      org: "Avinya (CSIT Club)",
      detail:
        "Ran coding events for 300+ participants; led technical support across 10+ concurrent teams during competitions.",
    },
  ],
  skills: {
    Languages: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
    Frontend: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Bootstrap"],
    Backend: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
    Cloud: ["AWS API Gateway", "DynamoDB", "S3"],
    Data: ["MySQL", "MongoDB"],
    AI: ["NLP", "Chatbots", "ML workflows"],
  },
  learning: ["System Design", "Serverless patterns", "GraphQL"],
};

export type Project = {
  id: string;
  name: string;
  year: string;
  featured?: boolean;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  github: string;
  live?: string;
  image?: string;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    id: "01",
    name: "VisionSeek AI",
    year: "2026",
    featured: true,
    tagline: "Search a video by what was said or shown, then jump to that moment.",
    description:
      "A local studio for one video at a time. It transcribes speech, captions sampled frames, and ranks both so a short query can move the playhead.",
    features: [
      "Upload a local video or index a public link",
      "Timestamped speech transcription",
      "Captions for frames taken on a chosen interval",
      "Search results that seek the player",
      "Optional Groq vision captions and reranking when a key is saved on the machine",
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "faster-whisper", "BLIP"],
    github: "https://github.com/Srujanabhavani10/visionseek-ai",
    image: "/visionseek.png",
    accent: "#C4B5D4",
  },
  {
    id: "02",
    name: "AI-Based Complaint Grievance System",
    year: "2025",
    featured: true,
    tagline: "Civic complaints classified, prioritized, and sent to a department.",
    description:
      "A React app for reporting civic issues in text or images. Keyword analysis assigns a category and priority, then routes the complaint to one of five departments.",
    features: [
      "Keyword classification across sanitation, roads, water, drainage, and electricity",
      "Priority from low through critical",
      "Citizen tracking plus department and admin dashboards",
      "Image checks with an OCR validation step",
      "Sign-in for citizens, departments, and administrators, plus a chatbot",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/Srujanabhavani10/civic-ai",
    live: "https://civic-ai-lovat.vercel.app/",
    image: "/ai.png",
    accent: "#A8C5D4",
  },
  {
    id: "03",
    name: "Dish Dashboard",
    year: "2026",
    tagline: "Publish and unpublish dishes, and see the change on every open screen.",
    description:
      "A restaurant dashboard for dish cards stored in MongoDB. Publishing from the API or from the database itself is pushed to the browser with Socket.io.",
    features: [
      "Dish cards with images and published or unpublished status",
      "REST endpoints to list dishes and toggle publish",
      "MongoDB change streams broadcast updates through Socket.io",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Srujanabhavani10/DishDashboard",
    live: "https://dish-dashboard-brown.vercel.app",
    image: "/dishdashboard.jpeg",
    accent: "#E8A0A8",
  },
  {
    id: "04",
    name: "PagePulse",
    year: "2026",
    tagline: "A short technical audit of any public HTML page.",
    description:
      "Enter a public URL. The Express service fetches the page, and Cheerio reads a small set of structural and accessibility signals.",
    features: [
      "HTTP status and server response time",
      "Title, meta description, and H1 count",
      "Images missing alt text, plus an approximate word count",
      "Jest tests for the HTML parsing",
    ],
    stack: ["React", "Node.js", "Express", "Cheerio"],
    github: "https://github.com/Srujanabhavani10/PagePulse",
    live: "https://page-pulse-pink.vercel.app",
    image: "/pagepulse.png",
    accent: "#D4A8C5",
  },
  {
    id: "05",
    name: "MindEase",
    year: "2024",
    tagline: "A student mental-health support project.",
    description:
      "The README describes mood tracking, journal logging, self-help resources, and basic crisis support. The code checked into the repository is the Node.js backend package.",
    features: [
      "Express server package with MongoDB via Mongoose",
      "JWT and bcrypt listed for account auth",
      "OpenAI client listed for the help backend",
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Srujanabhavani10/MINDEASE",
    accent: "#C4B5A0",
  },
  {
    id: "06",
    name: "Farmers Weather Dashboard",
    year: "2026",
    tagline: "Current weather for Western Australian farms, in a Shiny dashboard.",
    description:
      "An R Shiny dashboard that loads DPIRD weather data and charts a station snapshot for farm operations.",
    features: [
      "Shiny dashboard with a weather tab",
      "Station conditions drawn with Highcharter",
      "Weather data from the Western Australian DPIRD APIs",
    ],
    stack: ["R", "Shiny", "Highcharter"],
    github: "https://github.com/Srujanabhavani10/FarmersWeatherDashboard",
    accent: "#A8B89A",
  },
  {
    id: "07",
    name: "Student Grade Management System",
    year: "2026",
    tagline: "A Java console for student marks, ranks, and report cards.",
    description:
      "A menu-driven program that stores students and subject marks in memory, then calculates totals, averages, grades, and rank order.",
    features: [
      "Add a student by roll number and name",
      "Record subject marks against a maximum",
      "View one student, every student, or the class ranked by average",
      "Print one report card or every report card",
    ],
    stack: ["Java"],
    github: "https://github.com/Srujanabhavani10/StudentManagementSystem",
    accent: "#B8C4A8",
  },
  {
    id: "08",
    name: "Hotel Management System",
    year: "2026",
    tagline: "A Java console for rooms, guests, and bookings.",
    description:
      "An object-oriented console app split into model and service classes for hotel rooms, guests, and stays.",
    features: [
      "Room and guest models",
      "Book a room for a guest",
      "Check a guest out of a room",
      "List bookings and total the revenue",
    ],
    stack: ["Java"],
    github: "https://github.com/Srujanabhavani10/HotelManagementSystem",
    accent: "#C4A8A0",
  },
];

export const CONTACT = {
  email: "srujanabhavani10@gmail.com",
  linkedin: "https://www.linkedin.com/in/srujanabhavani10/",
  github: "https://github.com/Srujanabhavani10",
  location: "Hyderabad, India",
  resume: "/Srujana_Bhavani_Resume.pdf",
};
