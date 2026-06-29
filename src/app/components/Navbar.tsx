import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(5,5,5,0.95)"
          : "transparent",
        borderBottom: scrolled ? "1px solid rgba(0,192,96,0.1)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32,
                background: "linear-gradient(135deg, #00c060, #007a3d)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 16px rgba(0,192,96,0.4)",
              }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>K</span>
              </div>
              <span style={{ color: "#fff", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
                KALTRIX
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: "flex", gap: 40, alignItems: "center" }} className="hidden md:flex">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    textDecoration: "none",
                    color: isActive ? "#00c060" : "rgba(255,255,255,0.7)",
                    fontSize: 15,
                    fontWeight: 500,
                    transition: "color 0.2s",
                    position: "relative",
                  }}
                  onMouseEnter={e => { if (!isActive) (e.target as HTMLElement).style.color = "#fff"; }}
                  onMouseLeave={e => { if (!isActive) (e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)"; }}
                >
                  {link.label}
                  {isActive && (
                    <span style={{
                      position: "absolute", bottom: -4, left: 0, right: 0,
                      height: 2, background: "#00c060", borderRadius: 2,
                    }} />
                  )}
                </Link>
              );
            })}
            <Link to="/contact" style={{ textDecoration: "none" }}>
              <button
                style={{
                  padding: "10px 24px",
                  background: "linear-gradient(135deg, #00c060, #007a3d)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: "0 0 20px rgba(0,192,96,0.3)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.transform = "translateY(-1px)";
                  (e.target as HTMLElement).style.boxShadow = "0 0 30px rgba(0,192,96,0.5)";
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.transform = "translateY(0)";
                  (e.target as HTMLElement).style.boxShadow = "0 0 20px rgba(0,192,96,0.3)";
                }}
              >
                Get Started
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 4 }}
            className="flex md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "rgba(5,5,5,0.98)",
              borderTop: "1px solid rgba(0,192,96,0.15)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    textDecoration: "none",
                    color: location.pathname === link.path ? "#00c060" : "rgba(255,255,255,0.8)",
                    padding: "12px 0",
                    fontSize: 16,
                    fontWeight: 500,
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: 12,
                  padding: "12px 24px",
                  background: "linear-gradient(135deg, #00c060, #007a3d)",
                  color: "#fff",
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                  textAlign: "center",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
