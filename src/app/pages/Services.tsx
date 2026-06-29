import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "react-router";
import {
  Globe, Code2, Layers, Palette, Smartphone,
  CheckCircle, ArrowRight, MessageCircle,
  Zap, BarChart2, Lock
} from "lucide-react";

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

const services = [
  {
    icon: Globe,
    title: "Business Websites",
    tagline: "Your brand online, done right.",
    desc: "A professional, conversion-focused website that positions your business as the obvious choice. We build sites that load fast, look sharp, and turn visitors into inquiries.",
    deliverables: [
      "Custom design (no templates)",
      "Mobile-first responsive layout",
      "Fast load time optimized",
      "Contact forms & lead capture",
      "On-page SEO foundation",
      "30-day post-launch support",
    ],
    cta: "Get a Business Site",
  },
  {
    icon: Layers,
    title: "Landing Pages",
    tagline: "One page. One goal. Maximum conversions.",
    desc: "High-converting landing pages engineered around your offer. Whether you're running ads, launching a product, or capturing leads — we build pages that work.",
    deliverables: [
      "Conversion-focused copywriting guidance",
      "A/B test–ready layout",
      "Fast delivery (3–5 days)",
      "Pixel & analytics integration",
      "Custom illustrations or visuals",
      "Continuous optimization available",
    ],
    cta: "Build My Landing Page",
  },
  {
    icon: Code2,
    title: "Web Applications",
    tagline: "Custom tools built for your business.",
    desc: "Need more than a website? We build full-stack web applications — dashboards, portals, booking systems, CRMs — tailored to how your business operates.",
    deliverables: [
      "Full-stack development (React + Node)",
      "Database design & integration",
      "Authentication & user roles",
      "Admin dashboard",
      "API integrations (Stripe, CRMs, etc.)",
      "Ongoing maintenance available",
    ],
    cta: "Discuss My App Idea",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    tagline: "Interfaces people love to use.",
    desc: "Beautiful doesn't cut it anymore. We design interfaces that are intuitive, smooth, and strategically laid out to guide users toward action.",
    deliverables: [
      "User flow & wireframes",
      "High-fidelity Figma designs",
      "Interactive prototype",
      "Design system / component library",
      "Mobile & desktop breakpoints",
      "Handoff-ready assets",
    ],
    cta: "Start Design Project",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    tagline: "Flawless on every screen.",
    desc: "Over 60% of web traffic is mobile. We make sure your site delivers a seamless, pixel-perfect experience regardless of device — or we rebuild it until it does.",
    deliverables: [
      "Mobile-first design approach",
      "Tablet & desktop breakpoints",
      "Cross-browser compatibility",
      "Touch-friendly UI patterns",
      "Performance audit & optimization",
      "Google Core Web Vitals compliance",
    ],
    cta: "Fix My Mobile Experience",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery Call",
    desc: "We learn your business, goals, and what success looks like for you.",
  },
  {
    step: "02",
    title: "Strategy & Scope",
    desc: "We define the exact scope, timeline, and deliverables — no surprises.",
  },
  {
    step: "03",
    title: "Design & Build",
    desc: "We get to work. You stay in the loop with regular updates and previews.",
  },
  {
    step: "04",
    title: "Launch & Support",
    desc: "We deploy, monitor, and support your project post-launch.",
  },
];

export default function Services() {
  return (
    <div style={{ background: "#050505", minHeight: "100vh", fontFamily: FONT, color: "#fff" }}>

      {/* ─── PAGE HEADER ─── */}
      <section style={{
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 24,
        paddingRight: 24,
        position: "relative",
        textAlign: "center",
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
            What We Offer
          </span>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginTop: 16,
            marginBottom: 20,
            letterSpacing: -1,
          }}>
            Services Built to{" "}
            <span style={{ color: GREEN, textShadow: `0 0 30px ${GREEN_GLOW}` }}>
              Drive Results
            </span>
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 18,
            maxWidth: 540,
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            Every service we offer is engineered around one goal: making your business more money online.
          </p>
        </motion.div>
      </section>

      {/* ─── SERVICE CARDS ─── */}
      <section style={{ padding: "20px 24px 100px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={0.05}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 1.2fr" : "1.2fr 1fr",
                  gap: 48,
                  padding: "48px",
                  background: CARD_BG,
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 24,
                  alignItems: "center",
                  transition: "border-color 0.3s",
                }}
                className="service-card"
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = GREEN_BORDER}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"}
              >
                {/* Text content */}
                <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                  <div style={{
                    width: 56, height: 56,
                    background: "rgba(0,192,96,0.1)",
                    borderRadius: 14,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 20,
                    border: `1px solid ${GREEN_BORDER}`,
                  }}>
                    <service.icon size={26} color={GREEN} />
                  </div>
                  <span style={{ color: GREEN, fontSize: 13, fontWeight: 500 }}>{service.tagline}</span>
                  <h2 style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(22px, 2.5vw, 32px)", margin: "10px 0 14px", letterSpacing: -0.5 }}>
                    {service.title}
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
                    {service.desc}
                  </p>
                  <a
                    href="https://wa.me/1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 8,
                      padding: "12px 28px",
                      background: "linear-gradient(135deg, #00c060, #007a3d)",
                      color: "#fff",
                      borderRadius: 10,
                      fontWeight: 600,
                      fontSize: 14,
                      textDecoration: "none",
                      boxShadow: "0 0 24px rgba(0,192,96,0.25)",
                      transition: "all 0.2s",
                      fontFamily: FONT,
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,192,96,0.4)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(0,192,96,0.25)";
                    }}
                  >
                    <MessageCircle size={16} />
                    {service.cta}
                  </a>
                </div>

                {/* Deliverables */}
                <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                  <div style={{
                    background: "rgba(0,0,0,0.3)",
                    border: `1px solid ${GREEN_BORDER}`,
                    borderRadius: 16,
                    padding: 28,
                  }}>
                    <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 18 }}>
                      What You Get
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {service.deliverables.map((d, j) => (
                        <div key={j} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <CheckCircle size={16} color={GREEN} style={{ flexShrink: 0 }} />
                          <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 14 }}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section style={{
        padding: "100px 24px",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span style={{ color: GREEN, fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
                How It Works
              </span>
              <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700, marginTop: 12, color: "#fff" }}>
                Our Process
              </h2>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, marginTop: 12 }}>
                Simple, transparent, and designed to keep you informed every step of the way.
              </p>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {process.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.1}>
                <div style={{
                  padding: "32px 28px",
                  background: CARD_BG,
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 18,
                  position: "relative",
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
                  <span style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: "rgba(0,192,96,0.12)",
                    lineHeight: 1,
                    display: "block",
                    marginBottom: 16,
                    letterSpacing: -2,
                  }}>
                    {step.step}
                  </span>
                  <h3 style={{ color: "#fff", fontWeight: 600, fontSize: 18, marginBottom: 10 }}>{step.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUST BADGES ─── */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
              {[
                { icon: Zap, title: "Fast Delivery", desc: "Shipped in 7–14 days" },
                { icon: Lock, title: "No Lock-in", desc: "You own everything we build" },
                { icon: BarChart2, title: "ROI-Focused", desc: "Every decision serves conversions" },
                { icon: MessageCircle, title: "Direct Access", desc: "Talk to us anytime, no middlemen" },
              ].map((item, i) => (
                <div key={item.title} style={{
                  display: "flex", alignItems: "flex-start", gap: 14,
                  padding: "20px 22px",
                  background: CARD_BG,
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 14,
                }}>
                  <item.icon size={20} color={GREEN} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <p style={{ color: "#fff", fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.title}</p>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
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
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, right: -80,
          width: 320, height: 320,
          background: "radial-gradient(circle, rgba(0,192,96,0.1) 0%, transparent 70%)",
        }} />
        <FadeIn>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>
            Not Sure Which Service You Need?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>
            Jump on a free 20-minute call. We'll tell you exactly what you need — no pitch, no pressure.
          </p>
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
            Book a Free Consultation
          </a>
        </FadeIn>
      </section>
    </div>
  );
}