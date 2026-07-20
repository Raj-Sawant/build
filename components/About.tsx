"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, stats } from "@/lib/data";
import { fadeUpCond } from "@/lib/motion";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = (delay = 0) => fadeUpCond(inView, delay);

  return (
    <section id="about" style={{ padding: "8rem 0 5rem" }} ref={ref}>
      <div className="section-container">

        {/* Top label row */}
        <motion.div {...fadeUp(0)} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}>
          <p className="label-mono">001 — About</p>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </motion.div>

        {/* Main grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "6rem", alignItems: "start" }}
          className="about-grid"
        >
          {/* Left */}
          <div>
            <motion.h2 {...fadeUp(0.08)} className="display-lg" style={{ marginBottom: "2rem" }}>
              Engineer.
              <br />
              Thinker.
              <br />
              <span style={{ color: "transparent", WebkitTextStroke: "1px var(--accent)" }}>
                Builder.
              </span>
            </motion.h2>

            <motion.div {...fadeUp(0.16)}>
              <div className="accent-stripe" style={{ marginBottom: "2rem" }} />
            </motion.div>

            {/* Quick links */}
            <motion.div {...fadeUp(0.22)} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                { icon: <PinSVG />, text: personalInfo.location },
                { icon: <UsersSVG />, text: `${personalInfo.connections} LinkedIn connections` },
                { icon: <GithubSVG />, text: "Raj-Sawant", href: personalInfo.github },
                { icon: <LinkedinSVG />, text: "raj-sawant-06489a358", href: personalInfo.linkedin },
                { icon: <CodeSVG />, text: "LeetCode · Raj0saw", href: personalInfo.leetcode },
              ].map((l, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <span style={{ color: "var(--indigo)", flexShrink: 0, display: "flex" }}>{l.icon}</span>
                  {"href" in l ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        color: "var(--text-sec)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--indigo)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--text-sec)")}
                    >
                      {l.text}
                    </a>
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-sec)", letterSpacing: "0.04em" }}>
                      {l.text}
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right */}
          <div>
            <motion.p {...fadeUp(0.1)} className="body-lg" style={{ marginBottom: "1.5rem" }}>
              {personalInfo.about}
            </motion.p>
            <motion.p {...fadeUp(0.18)} className="body-lg" style={{ marginBottom: "1.5rem" }}>
              I am a first-year <span style={{ color: "var(--text)", fontWeight: 600 }}>BE Computer Engineering</span> student
              at Pillai HOC, passionate about AI-powered applications and building at hackathons.
              My win at <span style={{ color: "var(--indigo)", fontWeight: 600 }}>Hawkthon</span> (3rd Place + Most Creative)
              and four national-level placements drive me to keep learning and shipping.
            </motion.p>
            <motion.p {...fadeUp(0.24)} className="body-lg" style={{ marginBottom: "2.5rem" }}>
              Currently a{" "}
              <span style={{ color: "var(--text)", fontWeight: 600 }}>Full Stack Development Intern at Cognifyz Technologies</span>,
              with AI certifications from Oracle, Microsoft, AWS, and Anthropic.
            </motion.p>

            {/* Tag cloud */}
            <motion.div {...fadeUp(0.3)} style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {["Python", "React.js", "Node.js", "AI / ML", "LLMs", "MongoDB", "Gen AI",
                "Prompt Engineering", "Oracle Cloud", "Full Stack"].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          {...fadeUp(0.36)}
          style={{
            marginTop: "5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            borderTop: "1px solid var(--border)",
            borderLeft: "1px solid var(--border)",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ background: "var(--surface-2)" }}
              style={{
                padding: "2rem 1.5rem",
                borderRight: "1px solid var(--border)",
                borderBottom: "1px solid var(--border)",
                transition: "background 0.25s",
              }}
            >
              <div style={{ marginBottom: "0.4rem" }}>
                <StatIcon name={s.icon} />
              </div>
              <div style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "2rem",
                color: "var(--text)",
                letterSpacing: "-0.02em",
                lineHeight: 1,
                marginBottom: "0.3rem",
              }}>
                {s.value}
              </div>
              <div className="label-mono" style={{ letterSpacing: "0.14em" }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

/* ── SVG icons (no emoji) ── */
function PinSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function UsersSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}
function GithubSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
function LinkedinSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function CodeSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function StatIcon({ name }: { name: string }) {
  const map: Record<string, React.ReactNode> = {
    "🏆": <TrophySVG />, "🎯": <TargetSVG />, "📜": <ScrollSVG />,
    "💻": <MonitorSVG />, "🤝": <HandshakeSVG />, "⚡": <BoltSVG />,
  };
  return <span style={{ color: "var(--indigo)", display: "flex" }}>{map[name] || <BoltSVG />}</span>;
}
function TrophySVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8M12 17v4M7 4H5a2 2 0 00-2 2v3a4 4 0 004 4h.16M17 4h2a2 2 0 012 2v3a4 4 0 01-4 4h-.16M17 4H7v6a5 5 0 0010 0V4z" />
    </svg>
  );
}
function TargetSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}
function ScrollSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="15" y2="17" />
    </svg>
  );
}
function MonitorSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}
function HandshakeSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
    </svg>
  );
}
function BoltSVG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
