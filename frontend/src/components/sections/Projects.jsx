import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    image: "/public/image.png",
    name: "Careerpilot-ai",
    desc: "An AI-powered mock interview platform. Practice technical interviews, get instant GPT feedback, and track improvement over time.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "4 interview roles: Frontend, React, MERN Stack, Node.js Developer",
      "AI-generated questions (no repeats per session)",
      "Per-answer scoring: technical, grammar, confidence",
      "Contextual follow-up questions every 3rd answer",
      "Voice input via Web Speech API",
      "Performance reports with Line, Bar, and Radar charts",
      "JWT auth with bcrypt password hashing",
      "Full interview history stored in MongoDB",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      " AI Question Generation: OpenAI generates unique, non-repeating questions per session",
    solution:
      "Most developers struggle with interview preparation because real feedback is hard to get.",
    github: "https://github.com/MdSohail0786/careerpilot-ai",
    demo: "https://careerpilot-ai-five-zeta.vercel.app/",
  },
  {
    image: "/public/dashbord.png",
    name: "AI Review Dashboard",
    desc: "Intelligent dashboard that  visualizes customer review sentiment across Amazon, Shopify, and Google and helps you generate (and copy) customer-service reply drafts.",
    tags: [
      "HTML + Vanilla JavaScript",
      "Tailwind CSS",
      "Font Awesome ",
      "Google Fonts",
    ],
    features: [
      "Sentiment analysis via AI API",
      "Review aggregation & trend charts",
      "Keyword extraction",
      "PDF/CSV export",
      "Caching for expensive queries",
    ],
    arch: "React Dashboard → Express API → External AI API + MongoDB Aggregations",
    challenge:
      "Processing large review volumes without blocking the Node.js event loop.",
    solution:
      "Worker threads for NLP tasks and Redis caching for aggregation pipeline results.",
    github: "https://github.com/MdSohail0786/Review-Dashboard",
    demo: "review-dashboard-sage.vercel.app",
  },

  {
    image: "/public/doodle.png",
    name: "Doodle Duel",
    desc: " A production-structured clone of Skribbl.io built with React 19 + Vite on the frontend and Node.js + Express + Socket.IO on the backend. Players create or join rooms, take turns drawing a chosen word while everyone else guesses in real time, and compete for points across multiple rounds.",
    tags: [
      "React.js",
      "Tailwind CSS",
      "React Router DOM",
      " Context API",
      "Axios",
      " Socket.IO Client",
      " React Hot Toast",
      "  Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      " Helmet",
      "Morgan",
      "Compression",
      "express-validator",
      "express-rate-limit",
      "      UUID",
      "  CORS",
      "JWT",
    ],
    features: [
      "Real-time multiplayer drawing & guessing gameplay",
      "Turn-based rounds with automatic drawer rotation",
      "Live canvas sync across all players via Socket.IO",
      "Progressive hints, scoring & leaderboard system",
      "MongoDB-backed word bank with in-memory fallback",
    ],
    arch: "React (Vite) → Socket.IO Client → Node/Express + Socket.IO Server → In-Memory Room Store → MongoDB Atlas",
    challenge:
      "Keeping drawing strokes perfectly in sync across all connected clients in real time, while ensuring the target word stays hidden from every player except the current drawer.",
    solution:
      "Per-player tailored state broadcasts over Socket.IO (word only sent to the authorized drawer) combined with server-side turn validation, backed by in-memory room state instead of database round-trips to eliminate latency.",
    github: "https://github.com/MdSohail0786/skribbl-clone",
    demo: "https://skribbl-clone-ivory.vercel.app/",
  },
  {
    image: "/public/portfolio.png",
    name: "Portfolio Website",
    desc: "This futuristic space station portfolio — React + Vite frontend, Node.js backend, MongoDB contact storage.",
    tags: [
      "React.js",
      "Vite",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Nodemailer",
    ],
    features: [
      "Canvas star field & particle field",
      "Framer Motion animated sections",
      "Contact form → MongoDB storage",
      "Nodemailer email notifications",
      "Custom cursor & holographic UI",
    ],
    arch: "React + Vite → Express.js → MongoDB (contacts) → Nodemailer",
    challenge:
      "Achieving 60fps animations on mobile while keeping bundle size small.",
    solution:
      "Canvas-based rendering for particles, CSS transforms for UI, lazy-loaded sections.",
    github: "https://github.com/sohailsayed",
    demo: "personal-portfolio-two-black-34.vercel.app",
  },
  {
    image: "/public/fooditems.png",
    name: "Food Delivery Application",
    desc: "Full stack food ordering platform with real-time order tracking, restaurant management, and secure payments.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "User & restaurant auth with JWT",
      "Dynamic menu & cart management",
      "Real-time order status updates",
      "Admin dashboard with analytics",
      "Secure payment flow",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      "Handling concurrent orders and syncing state across multiple clients in real time.",
    solution:
      "Optimistic UI updates in React with server-side validation and rollback on failure.",
    github: "https://github.com/MdSohail0786/weather-app",
    demo: "https://weather-app-virid-psi-29.vercel.app/",
  },
  // Remaining cards (placeholders)
  {
    image: "/projects/project-6.png",
    name: "inkwell-article-app",
    desc: "To build a full-stack article management platform where authenticated users can write, edit, and delete articles with role-based access control, full-text search powered by Elasticsearch, AI-generated summaries using Google Gemini API, and Redis-based caching to optimize performance.",
    tags: [
      "Next.js 15",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Elasticsearch",
      "Redis",
      "Google Gemini API",
      "JWT",
      "Tailwind CSS",
      "Zustand",
    ],
    features: [
      "JWT auth with role-based access control (Admin/User)",
      "Full CRUD article management with ownership controls",
      "Elasticsearch full-text search with highlighted results",
      "AI summarization via Google Gemini API",
      "Redis caching for summaries with auto-invalidation",
      "MongoDB to Elasticsearch idempotent sync script",
    ],
    arch: "Next.js 15 (App Router) → Axios → Express REST API → Mongoose → MongoDB + Elasticsearch (search) + Redis (cache)",
    challenge:
      "Keeping MongoDB and Elasticsearch in sync without duplicates, and invalidating Redis cache only when article content actually changes.",
    solution:
      "Sync script uses MongoDB _id as Elasticsearch document ID (upsert semantics) ensuring idempotency. Cache invalidation triggers only on content field change, not title-only updates.",
    github: "https://github.com/MdSohail0786/inkwell-article-app",
    demo: "https://github.com/MdSohail0786/inkwell-article-app",
  },
  {
    image: "/public/visionex.png",
    name: "Visionex",
    desc: "Full stack food ordering platform with real-time order tracking, restaurant management, and secure payments.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "User & restaurant auth with JWT",
      "Dynamic menu & cart management",
      "Real-time order status updates",
      "Admin dashboard with analytics",
      "Secure payment flow",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      "Handling concurrent orders and syncing state across multiple clients in real time.",
    solution:
      "Optimistic UI updates in React with server-side validation and rollback on failure.",
    github: "https://github.com/MdSohail0786/Visionex",
    demo: "visionex-three.vercel.app",
  },
  {
    image: "/public/resume analyzer.png",
    name: "Resume Analyzer",
    desc: "A dark-mode learning dashboard built with Next.js 14 (App Router), Supabase, Tailwind CSS, and Framer Motion.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "User & restaurant auth with JWT",
      "Dynamic menu & cart management",
      "Real-time order status updates",
      "Admin dashboard with analytics",
      "Secure payment flow",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      "The hardest part was the dynamic icon rendering. The icon_name field in the database is a string like code-2, but Lucide exports components as PascalCase (Code2). I wrote a small normalizer in DynamicIcon.tsx that converts kebab-case to PascalCase and looks up the icon from the Lucide exports object. Added a fallback to BookOpen for any unrecognized names.",
    solution:
      "The other thing that bit me: overflow: hidden on the bento tiles was clipping the hover scale(1.015) — you'd see tiles getting slightly cut by their neighbors. Fixed by using overflow: hidden only on the inner content container, not the motion wrapper. Actually had to rethink the component structure a bit for this.",
    github: "https://github.com/MdSohail0786/Dashboard-Project",
    demo: "#",
  },
  {
    image: "/public/weather.png",
    name: "weather-app",
    desc: "A production-grade weather application built with React + Vite + Tailwind CSS. Designed to showcase modern frontend development skills.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      "🔍 City Search with debounced autocomplete suggestions",
      "🌡️ Real-time Weather — temperature, humidity, wind, pressure, visibility",
      "📅 5-Day Forecast — daily high/low with weather icons",
      "🌡️ °C / °F Toggle — persistent across sessions",
      "🌙 Dark / Light Mode — toggleable and persisted",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      "Handling concurrent orders and syncing state across multiple clients in real time.",
    solution:
      "Optimistic UI updates in React with server-side validation and rollback on failure.",
    github: "https://github.com/MdSohail0786/weather-app",
    demo: "weather-app-virid-psi-29.vercel.app",
  },
  {
    image: "/projects/project-10.png",
    name: "BookStore",
    desc: "A simple MERN stack application where users can sign up / login and view a list of books (courses). The frontend is built with React (Vite) + Tailwind/DaisyUI, and the backend is built with Node.js/Express + MongoDB (Mongoose).",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    features: [
      " ✅ MongoDB connection (Mongoose)",
      "✅ User Signup",
      "✅ User Login (bcrypt hashing)",
      "✅ Books listing (GET)",
      "✅ Frontend protected route: /course (only after login)",
      "✅ Auth stored in localStorage under key: Users,",
    ],
    arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
    challenge:
      "Handling concurrent orders and syncing state across multiple clients in real time.",
    solution:
      "Optimistic UI updates in React with server-side validation and rollback on failure.",
    github: "https://github.com/MdSohail0786/BookStore",
    demo: "#",
  },
  {
    image: "/public/crud.png",
    name: "CRUD Management System",
    desc: "Enterprise-grade data management system with role-based access control, advanced filtering, and audit logging.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose"],
    features: [
      "RBAC with admin/editor/viewer roles",
      "Advanced search, filter & pagination",
      "Bulk operations & CSV export",
      "Audit trail for all mutations",
      "Field-level access policies",
    ],
    arch: "React + Context API → Express router → Mongoose with middleware hooks → MongoDB",
    challenge:
      "Designing a flexible permission system that scales across multiple resource types.",
    solution:
      "Middleware-based RBAC with MongoDB-level field projection to enforce data access policies.",
    github: "https://github.com/sohailsayed",
    demo: "#",
  },

  // {
  //   image: "/projects/project-12.png",
  //   name: "Social Media",
  //   desc: "Full stack food ordering platform with real-time order tracking, restaurant management, and secure payments.",
  //   tags: [
  //     "React.js",
  //     "Node.js",
  //     "Express.js",
  //     "MongoDB",
  //     "JWT",
  //     "Tailwind CSS",
  //   ],
  //   features: [
  //     "User & restaurant auth with JWT",
  //     "Dynamic menu & cart management",
  //     "Real-time order status updates",
  //     "Admin dashboard with analytics",
  //     "Secure payment flow",
  //   ],
  //   arch: "React SPA → Axios → Express REST API → Mongoose → MongoDB Atlas",
  //   challenge:
  //     "Handling concurrent orders and syncing state across multiple clients in real time.",
  //   solution:
  //     "Optimistic UI updates in React with server-side validation and rollback on failure.",
  //   github: "https://github.com/MdSohail0786/Social-Media",
  //   demo: "social-media-teal-xi.vercel.app",
  // },
];

function Modal({ project, onClose }) {
  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem",
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(10px)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          style={{
            width: "100%",
            maxWidth: 680,
            maxHeight: "88vh",
            overflowY: "auto",
            borderRadius: 12,
            padding: "2rem",
            background: "var(--deep-blue)",
            border: "1px solid rgba(0,212,255,0.2)",
          }}
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "1.5rem",
            }}
          >
            <h2
              style={{
                fontFamily: "Orbitron,monospace",
                fontSize: "1.3rem",
                fontWeight: 700,
                paddingRight: "1rem",
                background:
                  "linear-gradient(135deg,var(--cyan),var(--purple2))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {project.name}
            </h2>
            <button
              onClick={onClose}
              style={{
                width: 32,
                height: 32,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(0,212,255,0.3)",
                borderRadius: 4,
                background: "rgba(0,212,255,0.06)",
                color: "var(--cyan)",
                fontFamily: "JetBrains Mono,monospace",
                fontSize: "0.85rem",
                cursor: "none",
              }}
            >
              ✕
            </button>
          </div>

          {[
            {
              label: "Description",
              content: (
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.88rem",
                    lineHeight: 1.7,
                  }}
                >
                  {project.desc}
                </p>
              ),
            },
            {
              label: "Tech Stack",
              content: (
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}
                >
                  {project.tags.map((t) => (
                    <span key={t} className="proj-tag">
                      {t}
                    </span>
                  ))}
                </div>
              ),
            },
            {
              label: "Key Features",
              content: (
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                  }}
                >
                  {project.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                      }}
                    >
                      <span style={{ color: "var(--cyan)" }}>›</span>
                      {f}
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              label: "Architecture",
              content: (
                <p
                  style={{
                    fontFamily: "JetBrains Mono,monospace",
                    fontSize: "0.75rem",
                    color: "var(--muted)",
                    padding: "0.9rem 1rem",
                    border: "1px solid rgba(0,212,255,0.12)",
                    borderRadius: 4,
                    background: "rgba(0,212,255,0.02)",
                  }}
                >
                  {project.arch}
                </p>
              ),
            },
            {
              label: "Challenge",
              content: (
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                  }}
                >
                  {project.challenge}
                </p>
              ),
            },
            {
              label: "Solution",
              content: (
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                  }}
                >
                  {project.solution}
                </p>
              ),
            },
          ].map(({ label, content }) => (
            <div key={label} style={{ marginBottom: "1.25rem" }}>
              <div
                style={{
                  fontFamily: "JetBrains Mono,monospace",
                  fontSize: "0.65rem",
                  color: "var(--cyan)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.6rem",
                }}
              >
                {label}
              </div>
              {content}
            </div>
          ))}

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
              style={{ fontSize: "0.75rem", padding: "0.6rem 1.2rem" }}
            >
              GitHub →
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              style={{ fontSize: "0.75rem", padding: "0.6rem 1.2rem" }}
            >
              Live Demo →
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, index, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="sp-card"
      style={{
        overflow: "hidden",
        cursor: "none",
        display: "flex",
        flexDirection: "column",
      }}
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
    >
      <div
        style={{
          height: 170,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#0a1628,#1a0a28)",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <img
          src={project.image}
          alt={project.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(1.05) contrast(1.05)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg,transparent 50%,rgba(5,13,26,0.95) 100%)",
          }}
        />
      </div>

      <div
        style={{
          padding: "1.4rem",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontFamily: "Orbitron,monospace",
            fontSize: "0.88rem",
            fontWeight: 700,
            color: "var(--white)",
            marginBottom: "0.6rem",
          }}
        >
          {project.name}
        </h3>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "0.8rem",
            lineHeight: 1.65,
            marginBottom: "1rem",
            flex: 1,
          }}
        >
          {project.desc}
        </p>

        {/* Compact summary — full Tech Stack is shown inside the Details modal */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.4rem",
            marginBottom: "1rem",
          }}
        >
          <span className="proj-tag">{project.features.length} Features</span>
          <span className="proj-tag">{project.tags.length} Technologies</span>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="proj-link"
          >
            GitHub ↗
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="proj-link"
          >
            Live ↗
          </a>
          <button
            className="proj-link"
            onClick={() => onClick(project)}
            style={{ cursor: "none" }}
          >
            Details →
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [modal, setModal] = useState(null);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        minHeight: "100vh",
        padding: "7rem 2.5rem 5rem",
        background:
          "linear-gradient(180deg,#020408 0%,#050d1a 50%,#020408 100%)",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3rem" }}
        >
          <div className="section-label">Research Laboratory</div>
          <h2
            style={{
              fontFamily: "Orbitron,monospace",
              fontSize: "clamp(1.8rem,4vw,3rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard
              key={`${p.name}-${i}`}
              project={p}
              index={i}
              onClick={setModal}
            />
          ))}
        </div>
      </div>

      <Modal project={modal} onClose={() => setModal(null)} />
    </section>
  );
}
