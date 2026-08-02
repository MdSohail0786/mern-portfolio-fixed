import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

const LINKS = [
  {
    icon: "📧",
    label: "mdsohail01117@email.com",
    href: "mdsohail01117@email.com",
  },
  {
    icon: "⌥",
    label: "https://github.com/MdSohail0786/",
    href: "https://github.com/MdSohail0786/",
  },
  {
    icon: "💼",
    label: "https://www.linkedin.com/in/md-sohail-389a412a1/",
    href: "https://www.linkedin.com/in/md-sohail-389a412a1/",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);
    try {
      await axios.post("/api/contact", form);
      toast.success("Message transmitted! I'll respond within 24 hours.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(
        err.response?.data?.error ||
          "Transmission failed. Try emailing directly.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (name) => ({
    background: "rgba(0,212,255,0.03)",
    border: `1px solid ${focused === name ? "rgba(0,212,255,0.5)" : "rgba(0,212,255,0.15)"}`,
    boxShadow: focused === name ? "0 0 15px rgba(0,212,255,0.1)" : "none",
    borderRadius: 4,
    padding: "0.82rem 1rem",
    color: "var(--white)",
    fontFamily: "Inter,sans-serif",
    fontSize: "0.88rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s,box-shadow 0.2s",
  });

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        minHeight: "100vh",
        padding: "7rem 2.5rem 5rem",
        background: "linear-gradient(180deg,#020408 0%,#050d1a 100%)",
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
          <div className="section-label">Communication Center</div>
          <h2
            style={{
              fontFamily: "Orbitron,monospace",
              fontSize: "clamp(1.8rem,4vw,3rem)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "3.5rem",
            alignItems: "start",
          }}
        >
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3
              style={{
                fontFamily: "Orbitron,monospace",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--white)",
                marginBottom: "0.85rem",
              }}
            >
              Let's Build Together
            </h3>
            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.8,
                marginBottom: "2rem",
                fontSize: "0.88rem",
              }}
            >
              Open to full-time roles, freelance projects, and interesting
              collaborations. Drop a message and I'll get back within 24 hours.
            </p>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {LINKS.map(({ icon, label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.85rem",
                    fontFamily: "JetBrains Mono,monospace",
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--cyan)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--muted)")
                  }
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(0,212,255,0.18)",
                      borderRadius: 4,
                      fontSize: "1rem",
                    }}
                  >
                    {icon}
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
            initial={{ opacity: 0, x: 25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {[
              {
                label: "Name",
                id: "name",
                type: "text",
                placeholder: "Your name",
              },
              {
                label: "Email",
                id: "email",
                type: "email",
                placeholder: "your@email.com",
              },
            ].map(({ label, id, type, placeholder }) => (
              <div
                key={id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                }}
              >
                <label
                  style={{
                    fontFamily: "JetBrains Mono,monospace",
                    fontSize: "0.65rem",
                    color: "var(--cyan)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  value={form[id]}
                  onChange={onChange}
                  placeholder={placeholder}
                  required
                  style={inputStyle(id)}
                  onFocus={() => setFocused(id)}
                  onBlur={() => setFocused(null)}
                />
              </div>
            ))}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
              }}
            >
              <label
                style={{
                  fontFamily: "JetBrains Mono,monospace",
                  fontSize: "0.65rem",
                  color: "var(--cyan)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about your project..."
                required
                rows={5}
                style={{
                  ...inputStyle("message"),
                  resize: "vertical",
                  minHeight: 130,
                }}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
              />
            </div>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: "100%", opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Transmitting..." : "Transmit Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
