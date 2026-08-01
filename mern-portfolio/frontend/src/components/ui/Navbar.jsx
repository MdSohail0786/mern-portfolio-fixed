import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "MERN", href: "#architecture" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = LINKS.map((l) => l.href.slice(1));
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 2.5rem",
        background: scrolled ? "rgba(2,4,8,0.94)" : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(0,212,255,0.07)"
          : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.4s ease",
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Logo */}
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          go("#home");
        }}
        style={{
          fontFamily: "Orbitron,monospace",
          fontWeight: 700,
          color: "var(--cyan)",
          fontSize: "1rem",
          letterSpacing: "0.15em",
          textDecoration: "none",
          textShadow: "0 0 15px rgba(0,212,255,0.5)",
        }}
      >
        PORTFOLIO
      </a>

      {/* Desktop links */}
      <ul
        style={{
          display: "flex",
          gap: "2rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
        className="hidden-mobile"
      >
        {LINKS.map(({ label, href }) => {
          const id = href.slice(1);
          return (
            <li key={id}>
              <a
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  go(href);
                }}
                style={{
                  fontFamily: "JetBrains Mono,monospace",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  position: "relative",
                  paddingBottom: 4,
                  color: active === id ? "var(--cyan)" : "var(--muted)",
                  transition: "color 0.2s",
                }}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="underline"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "var(--cyan)",
                      boxShadow: "0 0 8px rgba(0,212,255,0.6)",
                      display: "block",
                    }}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Hamburger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="show-mobile"
        style={{
          background: "none",
          border: "none",
          cursor: "none",
          display: "none",
          flexDirection: "column",
          gap: 6,
          padding: 4,
        }}
        aria-label="Menu"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            style={{ display: "block", height: 1, background: "var(--cyan)" }}
            animate={
              open
                ? i === 1
                  ? { opacity: 0, width: 24 }
                  : i === 0
                    ? { rotate: 45, y: 7, width: 24 }
                    : { rotate: -45, y: -7, width: 24 }
                : { rotate: 0, y: 0, opacity: 1, width: i === 1 ? 18 : 24 }
            }
          />
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <motion.div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.2rem",
            padding: "1.5rem",
            background: "rgba(2,4,8,0.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(0,212,255,0.1)",
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                go(href);
              }}
              style={{
                fontFamily: "JetBrains Mono,monospace",
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                textDecoration: "none",
                color:
                  active === href.slice(1) ? "var(--cyan)" : "var(--muted)",
              }}
            >
              {label}
            </a>
          ))}
        </motion.div>
      )}

      <style>{`
        @media(max-width:768px){
          .hidden-mobile { display:none !important; }
          .show-mobile   { display:flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
