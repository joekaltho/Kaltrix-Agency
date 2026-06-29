import { useRef } from "react";
import { Link } from "react-router";
import { motion, useInView } from "motion/react";
import {
  Globe, Layers, Smartphone, Code2, Palette,
  Zap, CheckCircle, MessageCircle, ArrowRight,
  Star, TrendingUp, Shield, Headphones
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const GREEN = "#00c060";
const GREEN_GLOW = "rgba(0,192,96,0.2)";
const GREEN_BORDER = "rgba(0,192,96,0.25)";
const CARD_BG = "rgba(255,255,255,0.03)";
const FONT = "'Space Grotesk', sans-serif";

function FadeIn({ children, delay = 0, direction = "up" }: { children: React.ReactNode; delay?: number; direction?: "up" | "left" | "right" | "none" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 30 : 0,
      x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

const services = [
  { icon: Globe, title: "Business Websites", desc: "Professional sites that convert visitors into clients." },
  { icon: Code2, title: "Web Applications", desc: "Custom apps built for real business problems." },
  { icon: Layers, title: "Landing Pages", desc: "High-converting pages designed to capture leads." },
  { icon: Palette, title: "UI/UX Design", desc: "Interfaces that look stunning and feel intuitive." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Pixel-perfect on every device and screen size." },
];

const projects = [
  {
    title: "NexaStore",
    desc: "Full ecommerce platform with automated sales funnels and CRM integration.",
    tag: "Web App",
    img: "https://images.unsplash.com/photo-1648134859177-66e35b61e106?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkJTIwVUklMjBtb2NrdXAlMjBzY3JlZW58ZW58MXx8fHwxNzc2ODc4MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "PulseHR",
    desc: "Modern HR dashboard with real-time analytics and employee management.",
    tag: "Dashboard",
    img: "https://images.unsplash.com/photo-1720135885007-454165745e21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBjbGVhbiUyMGludGVyZmFjZSUyMGRhcmt8ZW58MXx8fHwxNzc2ODc4MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "LaunchPad",
    desc: "High-converting SaaS landing page that increased signups by 3x.",
    tag: "Landing Page",
    img: "https://images.unsplash.com/photo-1634836023845-eddbfe9937da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBhZ2VuY3klMjBkYXJrJTIwd29ya3NwYWNlJTIwbGFwdG9wJTIwY29kZXxlbnwxfHx8fDE3NzY4NzgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const whyUs = [
  { icon: Zap, title: "Fast Delivery", desc: "Most projects ship within 7–14 days. No delays, no excuses." },
  { icon: CheckCircle, title: "Clean Modern Design", desc: "Every pixel is intentional. We build premium, not generic." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Your site works flawlessly on every device from day one." },
  { icon: Headphones, title: "Reliable Communication", desc: "Direct access to your project lead. Always in the loop." },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "3×", label: "Avg. Conversion Lift" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "14d", label: "Average Delivery" },
];

export default function Home() {
  return (
    <div style={{ background: "#050505", minHeight: "100vh", fontFamily: FONT, color: "#fff" }}>

      {/* ─── HERO ─── */}
      <section style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 80,
      }}>
        {/* BG Grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,192,96,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,192,96,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
        }} />

        {/* Glow Orb */}
        <div style={{
          position: "absolute",
          top: "10%", left: "50%",
          transform: "translateX(-50%)",
          width: 600, height: 400,
          background: "radial-gradient(ellipse, rgba(0,192,96,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="grid-cols-1 lg:grid-cols-2">
            {/* Left */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "rgba(0,192,96,0.08)",
                  border: `1px solid ${GREEN_BORDER}`,
                  borderRadius: 100,
                  padding: "6px 16px",
                  marginBottom: 28,
                }}
              >
                <TrendingUp size={14} color={GREEN} />
                <span style={{ color: GREEN, fontSize: 13, fontWeight: 500 }}>
                  Turn Traffic → Paying Customers
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  fontSize: "clamp(36px, 5vw, 62px)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: -1,
                  marginBottom: 24,
                  color: "#fff",
                }}
              >
                We Build Systems That{" "}
                <span style={{
                  color: GREEN,
                  textShadow: `0 0 30px ${GREEN_GLOW}`,
                }}>
                  Convert
                </span>{" "}
                & Scale
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7,
                  marginBottom: 40,
                  maxWidth: 520,
                }}
              >
                KALTRIX builds premium websites and automated systems that don't just look great — they turn your traffic into revenue, on autopilot.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
              >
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
                    boxShadow: `0 0 30px ${GREEN_GLOW}`,
                    transition: "all 0.2s",
                    fontFamily: FONT,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 0 50px rgba(0,192,96,0.4)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${GREEN_GLOW}`;
                  }}
                >
                  <MessageCircle size={18} />
                  Get a Free Quote
                </a>
                <Link
                  to="/projects"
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
                    transition: "all 0.2s",
                    fontFamily: FONT,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = GREEN_BORDER;
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.8)";
                  }}
                >
                  View Projects
                  <ArrowRight size={16} />
                </Link>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 40 }}
              >
                <div style={{ display: "flex" }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} style={{
                      width: 32, height: 32,
                      borderRadius: "50%",
                      background: `hsl(${i * 60}, 60%, 40%)`,
                      border: "2px solid #050505",
                      marginLeft: i > 1 ? -8 : 0,
                    }} />
                  ))}
                </div>
                <div>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill={GREEN} color={GREEN} />)}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 2 }}>
                    Trusted by 50+ businesses
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right - Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ position: "relative" }}
              className="hidden lg:block"
            >
              <div style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                border: `1px solid ${GREEN_BORDER}`,
                boxShadow: `0 0 80px rgba(0,192,96,0.1), 0 40px 80px rgba(0,0,0,0.6)`,
              }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1769684328001-dc78599f1518?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGVjaCUyMGFic3RyYWN0JTIwZ2lnaXRhbCUyMGdyaWQlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3Njg3ODE3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="KALTRIX Tech Visual"
                  style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 50%, rgba(5,5,5,0.8) 100%)",
                }} />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  bottom: -20, left: -20,
                  background: "rgba(5,5,5,0.95)",
                  border: `1px solid ${GREEN_BORDER}`,
                  borderRadius: 14,
                  padding: "14px 20px",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                }}
              >
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginBottom: 4 }}>LAST PROJECT</p>
                <p style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>LaunchPad SaaS</p>
                <p style={{ color: GREEN, fontSize: 12 }}>↑ 3× More Conversions</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "48px 24px",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 40 }}>
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 40, fontWeight: 700, color: GREEN, letterSpacing: -1 }}>{s.value}</p>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 4 }}>{s.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{
              color: GREEN, fontSize: 13, fontWeight: 600,
              letterSpacing: 2, textTransform: "uppercase",
            }}>
              What We Build
            </span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
              Services Built to Drive Results
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 17, marginTop: 12, maxWidth: 480, margin: "12px auto 0" }}>
              Every service is engineered to move your business forward.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <ServiceCard {...s} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link
              to="/services"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                color: GREEN, textDecoration: "none", fontSize: 15, fontWeight: 500,
                transition: "gap 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.gap = "12px")}
              onMouseLeave={e => (e.currentTarget.style.gap = "8px")}
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ─── PROJECTS ─── */}
      <section style={{
        padding: "100px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 20 }}>
              <div>
                <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                  Our Work
                </span>
                <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
                  Projects That Performed
                </h2>
              </div>
              <Link
                to="/projects"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  color: GREEN, textDecoration: "none", fontSize: 14, fontWeight: 500,
                  padding: "10px 20px",
                  border: `1px solid ${GREEN_BORDER}`,
                  borderRadius: 8,
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(0,192,96,0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                All Projects <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {projects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <ProjectCard {...p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY KALTRIX ─── */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                Why KALTRIX
              </span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
                Serious Clients Choose Seriously Good Teams
              </h2>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {whyUs.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div style={{
                  padding: 28,
                  background: CARD_BG,
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  transition: "all 0.3s",
                  cursor: "default",
                }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = GREEN_BORDER;
                    el.style.background = "rgba(0,192,96,0.04)";
                    el.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.background = CARD_BG;
                    el.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{
                    width: 48, height: 48,
                    background: "rgba(0,192,96,0.1)",
                    borderRadius: 12,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 20,
                    border: `1px solid ${GREEN_BORDER}`,
                  }}>
                    <item.icon size={22} color={GREEN} />
                  </div>
                  <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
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
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -60, right: -60,
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(0,192,96,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -60, left: -60,
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(0,192,96,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <FadeIn>
          <div style={{ textAlign: "center", position: "relative" }}>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 50px)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.15,
              marginBottom: 20,
            }}>
              Let's Build Your Website —{" "}
              <span style={{ color: GREEN }}>And Grow Your Business</span>
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: 18,
              marginBottom: 40,
              maxWidth: 540,
              margin: "0 auto 40px",
            }}>
              Stop losing leads to slow or generic websites. KALTRIX builds systems that work while you sleep.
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
                  transition: "all 0.2s",
                  fontFamily: FONT,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px rgba(0,192,96,0.5)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,192,96,0.3)";
                }}
              >
                <MessageCircle size={20} />
                Start on WhatsApp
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
                  transition: "border-color 0.2s",
                  fontFamily: FONT,
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = GREEN_BORDER}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)"}
              >
                Explore Services
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}

function ServiceCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div
      style={{
        padding: "28px 24px",
        background: CARD_BG,
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 16,
        cursor: "default",
        transition: "all 0.3s",
        fontFamily: FONT,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = GREEN_BORDER;
        el.style.background = "rgba(0,192,96,0.04)";
        el.style.transform = "translateY(-4px)";
        el.style.boxShadow = "0 8px 40px rgba(0,192,96,0.08)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.06)";
        el.style.background = CARD_BG;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      <div style={{
        width: 48, height: 48,
        background: "rgba(0,192,96,0.1)",
        borderRadius: 12,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 18,
        border: `1px solid ${GREEN_BORDER}`,
      }}>
        <Icon size={22} color={GREEN} />
      </div>
      <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{title}</h3>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function ProjectCard({ title, desc, tag, img }: { title: string; desc: string; tag: string; img: string }) {
  return (
    <div
      style={{
        borderRadius: 16,
        overflow: "hidden",
        background: CARD_BG,
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "all 0.3s",
        cursor: "pointer",
        fontFamily: FONT,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = GREEN_BORDER;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.06)";
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      <div style={{ position: "relative", overflow: "hidden", height: 200 }}>
        <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, transparent 40%, rgba(5,5,5,0.9) 100%)",
        }} />
        <span style={{
          position: "absolute", top: 14, right: 14,
          background: "rgba(0,192,96,0.15)",
          border: `1px solid ${GREEN_BORDER}`,
          color: GREEN,
          padding: "4px 12px",
          borderRadius: 100,
          fontSize: 12,
          fontWeight: 600,
        }}>
          {tag}
        </span>
      </div>
      <div style={{ padding: "20px 22px" }}>
        <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{title}</h3>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.6 }}>{desc}</p>
      </div>
    </div>
  );
}