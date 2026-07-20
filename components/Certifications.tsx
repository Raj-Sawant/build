"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications, achievements } from "@/lib/data";
import { fadeUpCond } from "@/lib/motion";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = (delay = 0) => fadeUpCond(inView, delay);

  return (
    <section id="certifications" style={{ padding: "8rem 0 5rem" }} ref={ref}>
      <div className="section-container">

        <motion.div {...fadeUp(0)} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "5rem" }}>
          <p className="label-mono">005 — Credentials</p>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </motion.div>

        <motion.h2 {...fadeUp(0.06)} className="display-lg" style={{ marginBottom: "5rem" }}>
          Verified{" "}
          <span style={{ color: "transparent", WebkitTextStroke: "1px var(--text-sec)" }}>
            credentials.
          </span>
        </motion.h2>

        {/* ── Certifications ── */}
        <motion.div {...fadeUp(0.1)} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "2rem" }}>
          <BadgeSVG />
          <span className="label-mono" style={{ color: "var(--indigo)", letterSpacing: "0.2em" }}>Licenses & Certifications</span>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1px", background: "var(--border)", border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden", marginBottom: "5rem" }}>
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              {...fadeUp(0.14 + i * 0.06)}
              whileHover={{ background: "var(--surface-2)" }}
              style={{
                background: "var(--surface)",
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                transition: "background 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Color bar top */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, ${cert.color}99, transparent)` }} />

              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
                {/* Logo square */}
                <div style={{
                  width: "42px", height: "42px", borderRadius: "10px", flexShrink: 0,
                  border: `1px solid ${cert.color}33`,
                  background: `${cert.color}0f`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-mono)", fontSize: "1rem", fontWeight: 700,
                  color: cert.color,
                }}>
                  {cert.logo}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text)", lineHeight: 1.3, marginBottom: "0.25rem" }}>
                    {cert.name}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--text-sec)" }}>
                    {cert.issuer}
                  </p>
                  {cert.issuedDate && (
                    <p className="label-mono" style={{ marginTop: "0.2rem", fontSize: "0.6rem" }}>
                      Issued {cert.issuedDate}
                    </p>
                  )}
                </div>

                {cert.verified && (
                  <div style={{
                    flexShrink: 0, display: "flex", alignItems: "center", gap: "0.3rem",
                    padding: "0.18rem 0.5rem",
                    background: "rgba(74,222,128,0.08)",
                    border: "1px solid rgba(74,222,128,0.22)",
                    borderRadius: "999px",
                    fontFamily: "var(--font-mono)", fontSize: "0.58rem",
                    letterSpacing: "0.1em", textTransform: "uppercase", color: "#4ade80",
                  }}>
                    <VerifiedSVG />
                    Verified
                  </div>
                )}
              </div>

              {cert.skills.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {cert.skills.map(s => (
                    <span key={s} className="tag" style={{ fontSize: "0.65rem", padding: "0.16rem 0.5rem" }}>{s}</span>
                  ))}
                </div>
              )}

              {cert.credentialId && (
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", wordBreak: "break-all", lineHeight: 1.5 }}>
                  {cert.credentialId.slice(0, 36)}...
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* ── Hackathons ── */}
        <motion.div {...fadeUp(0.1)} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "2rem" }}>
          <TrophySVG />
          <span className="label-mono" style={{ color: "var(--accent)", letterSpacing: "0.2em" }}>Hackathons & Competitions</span>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1px", background: "var(--border)", border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden" }}>
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.name}
              {...fadeUp(0.14 + i * 0.08)}
              whileHover={{ background: "var(--surface-2)" }}
              style={{
                background: "var(--surface)",
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                transition: "background 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, rgba(200,184,122,0.6), transparent)" }} />

              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                <div style={{
                  width: "38px", height: "38px", borderRadius: "10px", flexShrink: 0,
                  border: "1px solid rgba(200,184,122,0.25)",
                  background: "rgba(200,184,122,0.06)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <TrophySmSVG />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text)", lineHeight: 1.3 }}>
                    {ach.name}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--text-sec)", marginTop: "0.15rem" }}>
                    {ach.org}
                  </p>
                </div>
              </div>

              <div style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.3rem 0.75rem",
                border: "1px solid rgba(200,184,122,0.25)",
                borderRadius: "6px",
                background: "rgba(200,184,122,0.06)",
                fontFamily: "var(--font-mono)", fontSize: "0.72rem",
                color: "var(--accent)", fontWeight: 600, letterSpacing: "0.04em",
                alignSelf: "flex-start",
              }}>
                {ach.result}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                <span className="tag" style={{ fontSize: "0.65rem", padding: "0.16rem 0.5rem" }}>{ach.type}</span>
                {ach.skills.map(s => (
                  <span key={s} className="tag" style={{ fontSize: "0.65rem", padding: "0.16rem 0.5rem" }}>{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BadgeSVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--indigo)" }}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
function VerifiedSVG() {
  return (
    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function TrophySVG() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)" }}>
      <path d="M8 21h8M12 17v4M7 4H5a2 2 0 00-2 2v3a4 4 0 004 4h.16M17 4h2a2 2 0 012 2v3a4 4 0 01-4 4h-.16M17 4H7v6a5 5 0 0010 0V4z" />
    </svg>
  );
}
function TrophySmSVG() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)" }}>
      <path d="M8 21h8M12 17v4M7 4H5a2 2 0 00-2 2v3a4 4 0 004 4h.16M17 4h2a2 2 0 012 2v3a4 4 0 01-4 4h-.16M17 4H7v6a5 5 0 0010 0V4z" />
    </svg>
  );
}
