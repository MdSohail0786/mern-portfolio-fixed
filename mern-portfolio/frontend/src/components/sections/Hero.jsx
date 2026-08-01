import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const STACK = [
  { emoji: "⚛️", label: "React.js" },
  { emoji: "🟢", label: "Node.js" },
  { emoji: "🚀", label: "Express.js" },
  { emoji: "🍃", label: "MongoDB" },
];

const ctr = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const itm = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div className="grid-bg" />

      <motion.div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.8rem",
          maxWidth: 680,
          margin: "0 auto",
        }}
        variants={ctr}
        initial="hidden"
        animate="show"
      >
        {/* Avatar with rings */}
        <motion.div
          variants={itm}
          style={{
            position: "relative",
            width: 200,
            height: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[
            {
              size: 240,
              dur: "8s",
              color: "rgba(0,212,255,0.22)",
              cls: "animate-spin-slow",
            },
            {
              size: 280,
              dur: "12s",
              color: "rgba(124,58,237,0.18)",
              cls: "animate-spin-reverse",
            },
            {
              size: 320,
              dur: "18s",
              color: "rgba(0,212,255,0.1)",
              cls: "animate-spin-slow3",
            },
          ].map((r, i) => (
            <span
              key={i}
              className={r.cls}
              style={{
                position: "absolute",
                borderRadius: "50%",
                width: r.size,
                height: r.size,
                top: `calc(50% - ${r.size / 2}px)`,
                left: `calc(50% - ${r.size / 2}px)`,
                border: `1px solid ${r.color}`,
                display: "block",
              }}
            />
          ))}
          <div
            className="animate-float"
            style={{
              position: "relative",
              zIndex: 2,
              width: 160,
              height: 160,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#0a1628,#1a0a28)",
              border: "2px solid var(--cyan)",
              boxShadow:
                "0 0 20px rgba(0,212,255,0.4),0 0 60px rgba(0,212,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Orbitron,monospace",
              fontSize: "2.8rem",
              fontWeight: 900,
              color: "var(--cyan)",
              textShadow: "0 0 20px rgba(0,212,255,0.6)",
            }}
          >
            MD
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={itm}>
          <div
            className="section-label"
            style={{ justifyContent: "center", marginBottom: "0.5rem" }}
          >
            MERN Stack Developer
          </div>
          <h1
            style={{
              fontFamily: "Orbitron,monospace",
              fontWeight: 900,
              fontSize: "clamp(2.2rem,7vw,4.5rem)",
              lineHeight: 1,
              background: "linear-gradient(135deg,var(--cyan),var(--purple2))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.04em",
            }}
          >
            MD
            <br />
            SOHAIL
          </h1>
        </motion.div>

        {/* Role typewriter */}
        <motion.div variants={itm}>
          <div
            style={{
              fontFamily: "JetBrains Mono,monospace",
              color: "var(--cyan)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "0.5rem 1.5rem",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: 2,
              fontSize: "clamp(0.7rem,2vw,1rem)",
            }}
          >
            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                2000,
                "React.js Engineer",
                2000,
                "Node.js Backend Dev",
                2000,
                "Full Stack Builder",
                2000,
              ]}
              repeat={Infinity}
              speed={50}
            />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itm}
          style={{
            color: "var(--muted)",
            lineHeight: 1.8,
            maxWidth: 480,
            fontSize: "0.95rem",
          }}
        >
          Building modern, scalable full stack applications with React, Node.js,
          Express &amp; MongoDB. Clean code. Real architecture. Production
          ready.
        </motion.p>

        {/* Stack icons */}
        <motion.div
          variants={itm}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.85rem",
            justifyContent: "center",
          }}
        >
          {STACK.map(({ emoji, label }) => (
            <motion.div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.85rem 1.2rem",
                minWidth: 85,
                border: "1px solid rgba(0,212,255,0.12)",
                borderRadius: 8,
                background: "rgba(0,212,255,0.03)",
                cursor: "none",
              }}
              whileHover={{
                y: -5,
                borderColor: "rgba(0,212,255,0.5)",
                background: "rgba(0,212,255,0.08)",
                boxShadow: "0 0 20px rgba(0,212,255,0.2)",
              }}
              transition={{ duration: 0.2 }}
            >
              <span style={{ fontSize: "1.5rem" }}>{emoji}</span>
              <span
                style={{
                  fontFamily: "JetBrains Mono,monospace",
                  fontSize: "0.62rem",
                  color: "var(--muted)",
                  letterSpacing: "0.04em",
                }}
              >
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={itm}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.85rem",
            justifyContent: "center",
          }}
        >
          <a
            href="#projects"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact Me
          </a>
          <a href="/resume.pdf" download className="btn-outline">
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.25rem",
        }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(180deg,transparent,var(--cyan))",
          }}
        />
        <span
          style={{
            fontFamily: "JetBrains Mono,monospace",
            fontSize: "0.58rem",
            color: "var(--muted)",
            letterSpacing: "0.2em",
          }}
        >
          SCROLL
        </span>
      </motion.div>
    </section>
  );
}
