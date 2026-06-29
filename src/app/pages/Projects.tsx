import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { ExternalLink, ArrowRight, MessageCircle, X } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const GREEN = "#00c060";
const GREEN_GLOW = "rgba(0,192,96,0.2)";
const GREEN_BORDER = "rgba(0,192,96,0.25)";
const CARD_BG = "rgba(255,255,255,0.03)";
const FONT = "'Space Grotesk', sans-serif";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

const allProjects = [
  {
    id: 1,
    title: "NexaStore",
    category: "Web App",
    desc: "Full ecommerce platform with automated sales funnels, CRM integration, and real-time inventory management.",
    img: "https://images.unsplash.com/photo-1648134859177-66e35b61e106?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkJTIwVUklMjBtb2NrdXAlMjBzY3JlZW58ZW58MXx8fHwxNzc2ODc4MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    result: "↑ 240% in online revenue",
    stack: ["React", "Node.js", "Stripe", "PostgreSQL"],
    details: "NexaStore is a fully custom ecommerce system built for a mid-sized retail brand. We designed the entire purchase flow from product discovery to post-purchase upsells, integrated Stripe payments, and automated email follow-ups — resulting in a 240% increase in online revenue within 60 days of launch.",
  },
  {
    id: 2,
    title: "PulseHR",
    category: "Dashboard",
    desc: "Modern HR dashboard with real-time analytics, employee management, and automated onboarding workflows.",
    img: "https://images.unsplash.com/photo-1720135885007-454165745e21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBjbGVhbiUyMGludGVyZmFjZSUyMGRhcmt8ZW58MXx8fHwxNzc2ODc4MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    result: "Saved 15hrs/week per team",
    stack: ["React", "TypeScript", "Supabase", "Tailwind"],
    details: "PulseHR is an internal HR tool for a 200-person tech company. We replaced their spreadsheet-based system with a clean, role-based dashboard that automates onboarding, tracks performance reviews, and surfaces key HR metrics in real-time.",
  },
  {
    id: 3,
    title: "LaunchPad",
    category: "Landing Page",
    desc: "High-converting SaaS landing page built to maximize free trial signups and reduce bounce rate.",
    img: "https://images.unsplash.com/photo-1634836023845-eddbfe9937da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBhZ2VuY3klMjBkYXJrJTIwd29ya3NwYWNlJTIwbGFwdG9wJTIwY29kZXxlbnwxfHx8fDE3NzY4NzgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    result: "↑ 3× signups in 30 days",
    stack: ["React", "Framer Motion", "Vercel", "Analytics"],
    details: "LaunchPad was a complete redesign of a SaaS company's marketing site. We restructured the information hierarchy, rewrote the copy to be outcome-focused, added social proof sections, and optimized the CTA placement. The result: signup conversions tripled within a month.",
  },
  {
    id: 4,
    title: "Apex Clinic",
    category: "Business Website",
    desc: "Premium clinic website with online booking, SEO optimization, and a patient portal integration.",
    img: "https://images.unsplash.com/photo-1769684328001-dc78599f1518?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGVjaCUyMGFic3RyYWN0JTIwZGlnaXRhbCUyMGdyaWQlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3Njg3ODE3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    result: "↑ 80% in appointment bookings",
    stack: ["Next.js", "Calendly API", "Google SEO", "CMS"],
    details: "Apex Clinic needed a site that projected authority and made booking easy. We built a clean, fast website with integrated appointment booking, location pages for SEO, and a clear service hierarchy. Bookings increased by 80% within the first quarter post-launch.",
  },
];

const categories = ["All", "Web App", "Dashboard", "Landing Page", "Business Website"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof allProjects[0] | null>(null);

  const filtered = activeCategory === "All"
    ? allProjects
    : allProjects.filter(p => p.category === activeCategory);

  return (
    <div style={{ background: "#050505", minHeight: "100vh", fontFamily: FONT, color: "#fff" }}>

      {/* ─── PAGE HEADER ─── */}
      <section style={{
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(0,192,96,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
            Our Work
          </span>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 16,
            marginBottom: 20,
            letterSpacing: -1,
          }}>
            Projects That{" "}
            <span style={{ color: GREEN, textShadow: `0 0 30px ${GREEN_GLOW}` }}>
              Performed
            </span>
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 18,
            maxWidth: 520,
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            Each project below is a real result. Not just a pretty screen — a system that moved the needle.
          </p>
        </motion.div>
      </section>

      {/* ─── FILTER ─── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 56px" }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "8px 20px",
                background: activeCategory === cat ? "linear-gradient(135deg, #00c060, #007a3d)" : CARD_BG,
                border: `1px solid ${activeCategory === cat ? "transparent" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 100,
                color: activeCategory === cat ? "#fff" : "rgba(255,255,255,0.5)",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: activeCategory === cat ? "0 0 20px rgba(0,192,96,0.3)" : "none",
                fontFamily: FONT,
              }}
              onMouseEnter={e => {
                if (activeCategory !== cat) {
                  (e.currentTarget).style.borderColor = GREEN_BORDER;
                  (e.currentTarget).style.color = "#fff";
                }
              }}
              onMouseLeave={e => {
                if (activeCategory !== cat) {
                  (e.currentTarget).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget).style.color = "rgba(255,255,255,0.5)";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* ─── PROJECTS GRID ─── */}
      <section style={{ padding: "0 24px 100px", maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 28,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  style={{
                    borderRadius: 20,
                    overflow: "hidden",
                    background: CARD_BG,
                    border: "1px solid rgba(255,255,255,0.07)",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = GREEN_BORDER;
                    el.style.transform = "translateY(-6px)";
                    el.style.boxShadow = "0 24px 60px rgba(0,0,0,0.5)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.07)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {/* Image */}
                  <div style={{ position: "relative", overflow: "hidden", height: 220 }}>
                    <img
                      src={project.img}
                      alt={project.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                    />
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "linear-gradient(to bottom, transparent 30%, rgba(5,5,5,0.85) 100%)",
                    }} />
                    {/* Category tag */}
                    <span style={{
                      position: "absolute", top: 16, left: 16,
                      background: "rgba(0,192,96,0.15)",
                      border: `1px solid ${GREEN_BORDER}`,
                      color: GREEN,
                      padding: "4px 12px",
                      borderRadius: 100,
                      fontSize: 12,
                      fontWeight: 600,
                    }}>
                      {project.category}
                    </span>
                    {/* Result badge */}
                    <div style={{
                      position: "absolute", bottom: 14, right: 14,
                      background: "rgba(0,192,96,0.1)",
                      border: `1px solid ${GREEN_BORDER}`,
                      borderRadius: 8,
                      padding: "4px 12px",
                    }}>
                      <span style={{ color: GREEN, fontSize: 12, fontWeight: 600 }}>{project.result}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: "22px 24px 26px" }}>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>{project.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6, marginBottom: 18 }}>
                      {project.desc}
                    </p>
                    {/* Stack tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {project.stack.map(tech => (
                        <span key={tech} style={{
                          padding: "3px 10px",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: 6,
                          color: "rgba(255,255,255,0.4)",
                          fontSize: 12,
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 6, color: GREEN, fontSize: 13, fontWeight: 500 }}>
                      <span>View Details</span>
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{
        padding: "80px 24px",
        margin: "0 24px 80px",
        background: "linear-gradient(135deg, rgba(0,192,96,0.08) 0%, rgba(0,120,60,0.05) 100%)",
        border: `1px solid ${GREEN_BORDER}`,
        borderRadius: 24,
        maxWidth: 1152,
        marginLeft: "auto",
        marginRight: "auto",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <FadeIn>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>
            Want Results Like These{" "}
            <span style={{ color: GREEN }}>For Your Business?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Every project starts with a conversation. Let's talk about what you're building.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "16px 36px",
                background: "linear-gradient(135deg, #00c060, #007a3d)",
                color: "#fff",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 16,
                textDecoration: "none",
                boxShadow: "0 0 40px rgba(0,192,96,0.3)",
                fontFamily: FONT,
              }}
            >
              <MessageCircle size={20} />
              Start Your Project
            </a>
            <Link
              to="/services"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "16px 36px",
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 10,
                fontWeight: 500,
                fontSize: 16,
                textDecoration: "none",
                fontFamily: FONT,
              }}
            >
              View Services
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ─── MODAL ─── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 100,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: "#0a0a0a",
                border: `1px solid ${GREEN_BORDER}`,
                borderRadius: 24,
                maxWidth: 680,
                width: "100%",
                maxHeight: "90vh",
                overflow: "auto",
                boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
                fontFamily: FONT,
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: 260, overflow: "hidden", borderRadius: "24px 24px 0 0" }}>
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 40%, rgba(10,10,10,0.9) 100%)",
                }} />
                <button
                  onClick={() => setSelectedProject(null)}
                  style={{
                    position: "absolute", top: 16, right: 16,
                    background: "rgba(0,0,0,0.7)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "50%",
                    width: 36, height: 36,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.9)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,0.7)")}
                >
                  <X size={18} />
                </button>
                <div style={{ position: "absolute", bottom: 20, left: 24 }}>
                  <span style={{
                    background: "rgba(0,192,96,0.15)",
                    border: `1px solid ${GREEN_BORDER}`,
                    color: GREEN,
                    padding: "4px 12px",
                    borderRadius: 100,
                    fontSize: 12,
                    fontWeight: 600,
                  }}>
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "28px 32px 36px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <h2 style={{ color: "#fff", fontWeight: 700, fontSize: 28, margin: 0 }}>{selectedProject.title}</h2>
                  <span style={{
                    background: "rgba(0,192,96,0.1)",
                    border: `1px solid ${GREEN_BORDER}`,
                    color: GREEN,
                    padding: "6px 14px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                  }}>
                    {selectedProject.result}
                  </span>
                </div>

                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                  {selectedProject.details}
                </p>

                <div style={{ marginBottom: 28 }}>
                  <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>
                    Tech Stack
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {selectedProject.stack.map(tech => (
                      <span key={tech} style={{
                        padding: "6px 14px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 8,
                        color: "rgba(255,255,255,0.5)",
                        fontSize: 13,
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "13px 28px",
                    background: "linear-gradient(135deg, #00c060, #007a3d)",
                    color: "#fff",
                    borderRadius: 10,
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: "none",
                    boxShadow: "0 0 24px rgba(0,192,96,0.25)",
                    fontFamily: FONT,
                  }}
                >
                  <MessageCircle size={17} />
                  Build Something Like This
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}