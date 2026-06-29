import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "react-router";
import { Target, Eye, Users, ArrowRight, CheckCircle, MessageCircle } from "lucide-react";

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

const values = [
  "We work with outcome-focused clients who want more than a pretty site.",
  "We build systems, not just pages — every element serves a conversion goal.",
  "We communicate clearly and deliver on time, every time.",
  "We stay in your corner long after launch.",
];

const whoWeHelp = [
  {
    icon: "🚀",
    title: "Startups & Founders",
    desc: "Ready to launch fast, look credible, and convert early visitors into customers.",
  },
  {
    icon: "🏢",
    title: "Growing Businesses",
    desc: "Outgrowing outdated websites and needing a system that matches their ambition.",
  },
  {
    icon: "🛍️",
    title: "E-commerce Brands",
    desc: "Looking to boost store conversions and reduce cart abandonment with better UX.",
  },
  {
    icon: "💼",
    title: "Service Providers",
    desc: "Professionals who need a site that positions them as the premium choice in their market.",
  },
];

const milestones = [
  { year: "2021", title: "KALTRIX Founded", desc: "Started as a lean, remote-first web agency." },
  { year: "2022", title: "First 10 Clients", desc: "Delivered our first batch of high-converting websites." },
  { year: "2023", title: "Automation Systems", desc: "Expanded into full-stack automation and web apps." },
  { year: "2024", title: "50+ Projects", desc: "Crossed 50 delivered projects with a 100% satisfaction rate." },
  { year: "2026", title: "KALTRIX 2.0", desc: "Doubling down on conversion systems for serious businesses." },
];

export default function About() {
  return (
    <div style={{ background: "#050505", minHeight: "100vh", fontFamily: FONT, color: "#fff" }}>

      {/* ─── PAGE HEADER ─── */}
      <section style={{
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(0,192,96,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
            Our Story
          </span>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 16,
            marginBottom: 20,
            letterSpacing: -1,
          }}>
            Built to Make{" "}
            <span style={{ color: GREEN, textShadow: `0 0 30px ${GREEN_GLOW}` }}>
              Serious Businesses
            </span>{" "}
            Win
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 18,
            maxWidth: 580,
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            We're not a generic dev shop. We're a precision team that builds digital systems engineered to convert.
          </p>
        </motion.div>
      </section>

      {/* ─── STORY ─── */}
      <section style={{ padding: "60px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }} className="grid-cols-1 lg:grid-cols-2">
          <FadeIn>
            <div>
              <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                Who We Are
              </span>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, marginTop: 12, marginBottom: 20, color: "#fff" }}>
                A Team Obsessed With One Thing: Results
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
                KALTRIX was founded on a simple belief: most websites are liabilities, not assets. They look okay, but they don't work.
              </p>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
                We set out to change that. Every project we take on is built with one goal: turning your website into a revenue engine. Not just a digital business card.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {values.map((v, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <CheckCircle size={18} color={GREEN} style={{ marginTop: 2, flexShrink: 0 }} />
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, lineHeight: 1.5 }}>{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            {/* Visual: Abstract card grid */}
            <div style={{ position: "relative" }}>
              <div style={{
                background: CARD_BG,
                border: `1px solid ${GREEN_BORDER}`,
                borderRadius: 20,
                padding: 32,
                boxShadow: `0 0 60px rgba(0,192,96,0.08)`,
              }}>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginBottom: 20, letterSpacing: 1, textTransform: "uppercase" }}>
                  KALTRIX Philosophy
                </p>
                {[
                  { label: "Old approach", value: "\"We build websites\"", bad: true },
                  { label: "KALTRIX approach", value: "\"We turn traffic into paying customers\"", bad: false },
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: "18px 20px",
                    background: item.bad ? "rgba(255,60,60,0.04)" : "rgba(0,192,96,0.06)",
                    border: `1px solid ${item.bad ? "rgba(255,60,60,0.15)" : GREEN_BORDER}`,
                    borderRadius: 12,
                    marginBottom: 12,
                  }}>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginBottom: 6 }}>{item.label}</p>
                    <p style={{
                      color: item.bad ? "rgba(255,100,100,0.7)" : GREEN,
                      fontSize: 15,
                      fontWeight: 600,
                    }}>
                      {item.value}
                    </p>
                  </div>
                ))}

                <div style={{
                  marginTop: 24,
                  padding: "18px 20px",
                  background: "rgba(0,192,96,0.06)",
                  border: `1px solid ${GREEN_BORDER}`,
                  borderRadius: 12,
                }}>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginBottom: 10 }}>Our results speak louder</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {[{ v: "50+", l: "Projects" }, { v: "3×", l: "Avg Lift" }, { v: "100%", l: "Retention" }, { v: "14d", l: "Avg Delivery" }].map(item => (
                      <div key={item.l} style={{ textAlign: "center" }}>
                        <p style={{ color: GREEN, fontWeight: 700, fontSize: 22 }}>{item.v}</p>
                        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>{item.l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── MISSION / VISION ─── */}
      <section style={{
        padding: "80px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                Our Direction
              </span>
              <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
                Mission & Vision
              </h2>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              {
                icon: Target,
                label: "Mission",
                title: "Build Systems. Not Just Sites.",
                desc: "Our mission is to equip every serious business with a digital presence that actively converts visitors into paying customers — using design, automation, and strategy as our weapons.",
              },
              {
                icon: Eye,
                label: "Vision",
                title: "The Agency Clients Never Want to Leave",
                desc: "We're building KALTRIX into the go-to digital partner for ambitious businesses — one that's irreplaceable because of the measurable revenue it generates.",
              },
              {
                icon: Users,
                label: "Culture",
                title: "Remote. Focused. Relentless.",
                desc: "We're a lean, remote-first team. No bloated agencies, no unnecessary layers. Just sharp minds delivering sharp results for clients who demand excellence.",
              },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 0.1}>
                <div style={{
                  padding: 32,
                  background: CARD_BG,
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 20,
                  transition: "all 0.3s",
                }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = GREEN_BORDER;
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = "0 8px 40px rgba(0,192,96,0.06)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    width: 52, height: 52,
                    background: "rgba(0,192,96,0.1)",
                    borderRadius: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 20,
                    border: `1px solid ${GREEN_BORDER}`,
                  }}>
                    <item.icon size={24} color={GREEN} />
                  </div>
                  <span style={{ color: GREEN, fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
                    {item.label}
                  </span>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, margin: "10px 0 12px" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO WE HELP ─── */}
      <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
              Our Clients
            </span>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
              Who We Work With
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, marginTop: 12, maxWidth: 460, margin: "12px auto 0" }}>
              We're selective. We work with businesses that are serious about growth.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {whoWeHelp.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div style={{
                padding: "28px 24px",
                background: CARD_BG,
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 16,
                transition: "all 0.3s",
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = GREEN_BORDER;
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── TIMELINE ─── */}
      <section style={{
        padding: "80px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                Journey
              </span>
              <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
                How We Got Here
              </h2>
            </div>
          </FadeIn>

          <div style={{ position: "relative" }}>
            {/* Vertical line */}
            <div style={{
              position: "absolute",
              left: 0, top: 8, bottom: 8,
              width: 2,
              background: "linear-gradient(to bottom, transparent, rgba(0,192,96,0.4), transparent)",
            }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {milestones.map((m, i) => (
                <FadeIn key={m.year} delay={i * 0.1}>
                  <div style={{ display: "flex", gap: 28, paddingLeft: 24, paddingBottom: 36, position: "relative" }}>
                    {/* Dot */}
                    <div style={{
                      position: "absolute", left: -5, top: 6,
                      width: 12, height: 12,
                      borderRadius: "50%",
                      background: GREEN,
                      boxShadow: `0 0 12px ${GREEN_GLOW}`,
                    }} />
                    <div>
                      <span style={{
                        color: GREEN, fontSize: 13, fontWeight: 700,
                        background: "rgba(0,192,96,0.1)",
                        border: `1px solid ${GREEN_BORDER}`,
                        padding: "2px 10px",
                        borderRadius: 100,
                      }}>
                        {m.year}
                      </span>
                      <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 17, margin: "10px 0 6px" }}>{m.title}</h3>
                      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.6 }}>{m.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <FadeIn>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>
            Ready to Work With a{" "}
            <span style={{ color: GREEN }}>Team That Delivers?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, marginBottom: 36 }}>
            Let's talk about what you need and how we can build it right.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px",
                background: "linear-gradient(135deg, #00c060, #007a3d)",
                color: "#fff",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                boxShadow: "0 0 30px rgba(0,192,96,0.3)",
                fontFamily: FONT,
              }}
            >
              <MessageCircle size={18} />
              Let's Talk
            </a>
            <Link
              to="/services"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "14px 32px",
                background: "transparent",
                color: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 10,
                fontWeight: 500,
                fontSize: 15,
                textDecoration: "none",
                fontFamily: FONT,
              }}
            >
              View Services <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
