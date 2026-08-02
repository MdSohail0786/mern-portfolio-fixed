import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TIMELINE = [
  { year: "2020", label: "Started Web Development" },
  { year: "2021", label: "Mastered JavaScript & DOM APIs" },
  { year: "2022", label: "Built React.js UIs & SPAs" },
  { year: "2023", label: "Node.js + Express REST APIs" },
  { year: "2024", label: "Delivered Production MERN Projects" },
  { year: "NOW", label: "Expanding into AWS & System Design" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3rem" }}
        >
          <div className="section-label">Crew Profile</div>
          <h2
            style={{
              fontFamily: "Orbitron, monospace",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3.5rem",
            alignItems: "start",
          }}
        >
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 340,
                aspectRatio: "3/4",
                maxHeight: 420,
                background: "linear-gradient(135deg,#0a1628,#1a0a28)",
                border: "1px solid rgba(0,212,255,0.2)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Orbitron, monospace",
                fontSize: "5rem",
                fontWeight: 900,
                color: "var(--cyan)",
                textShadow: "0 0 30px rgba(0,212,255,0.6)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img src="sohail.profile.png" alt="" />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg,transparent 60%,rgba(0,212,255,0.04) 100%)",
                }}
              />
            </div>
          </motion.div>

          {/* Text + Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.8,
                marginBottom: "1rem",
                fontSize: "0.92rem",
              }}
            >
              I'm <strong style={{ color: "var(--cyan)" }}> Md Sohail</strong>,
              a passionate MERN Stack Developer with a drive to build
              high-performance, full stack web applications. I thrive on turning
              complex problems into elegant digital solutions.
            </p>
            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.8,
                marginBottom: "1rem",
                fontSize: "0.92rem",
              }}
            >
              My focus is on clean architecture, scalable REST APIs, and
              seamless user experiences — from MongoDB schema design to
              pixel-perfect React interfaces.
            </p>
            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
                fontSize: "0.92rem",
              }}
            >
              <span style={{ color: "var(--cyan)", fontWeight: 600 }}>
                Currently learning:
              </span>{" "}
              AWS, DevOps practices, and System Design to level up my
              engineering foundations.
            </p>

            {/* Timeline */}
            <div style={{ position: "relative", paddingLeft: "1.5rem" }}>
              <div className="timeline-line" />
              {TIMELINE.map((t, i) => (
                <motion.div
                  key={t.year}
                  style={{ paddingBottom: "1.5rem", position: "relative" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.3 + i * 0.08 }}
                >
                  <div className="timeline-dot" />
                  <div
                    style={{
                      fontFamily: "JetBrains Mono,monospace",
                      fontSize: "0.68rem",
                      color: "var(--cyan)",
                      letterSpacing: "0.1em",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {t.year}
                  </div>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--white)",
                      fontWeight: 500,
                    }}
                  >
                    {t.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
