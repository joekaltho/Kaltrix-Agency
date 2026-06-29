import { Link } from "react-router";
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer
      style={{
        background: "#030303",
        borderTop: "1px solid rgba(0,192,96,0.12)",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px 32px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 48,
          marginBottom: 56,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36,
                background: "linear-gradient(135deg, #00c060, #007a3d)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 16px rgba(0,192,96,0.4)",
              }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>K</span>
              </div>
              <span style={{ color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>KALTRIX</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, lineHeight: 1.7, maxWidth: 260, marginBottom: 24 }}>
              We turn traffic into paying customers with automated systems — built for serious businesses.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 36, height: 36,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "rgba(255,255,255,0.5)",
                    transition: "all 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(0,192,96,0.4)";
                    el.style.color = "#00c060";
                    el.style.background = "rgba(0,192,96,0.1)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(255,255,255,0.08)";
                    el.style.color = "rgba(255,255,255,0.5)";
                    el.style.background = "rgba(255,255,255,0.05)";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 20, fontSize: 15 }}>Quick Links</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Projects", path: "/projects" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#00c060")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                >
                  <ArrowRight size={14} />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 20, fontSize: 15 }}>Services</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["Website Development", "Landing Pages", "Web Applications", "UI/UX Design", "Business Websites"].map((s) => (
                <span
                  key={s}
                  style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: 20, fontSize: 15 }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { Icon: Mail, text: "hello@kaltrix.com" },
                { Icon: Phone, text: "+1 (555) 000-0000" },
                { Icon: MapPin, text: "Remote · Worldwide" },
              ].map(({ Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Icon size={15} color="#00c060" />
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
            © 2026 KALTRIX. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
            Built to convert. Designed to impress.
          </p>
        </div>
      </div>
    </footer>
  );
}
