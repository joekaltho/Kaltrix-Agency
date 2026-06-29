import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";

function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#050505",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Space Grotesk', sans-serif",
      color: "#fff",
      flexDirection: "column",
      gap: 16,
    }}>
      <h1 style={{ fontSize: 80, fontWeight: 700, color: "rgba(255,255,255,0.1)", lineHeight: 1 }}>404</h1>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 18 }}>Page not found</p>
      <a
        href="/"
        style={{
          padding: "12px 28px",
          background: "linear-gradient(135deg, #00c060, #007a3d)",
          color: "#fff",
          borderRadius: 10,
          fontWeight: 600,
          textDecoration: "none",
          marginTop: 8,
        }}
      >
        Go Home
      </a>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "projects", Component: Projects },
      { path: "*", Component: NotFound },
    ],
  },
]);
