import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { HeroBio } from "@/components/features/HeroBio";
import { WireframeBento } from "@/components/features/WireframeBento";
import { AboutSection } from "@/components/features/AboutSection";
import { ProjectsSection } from "@/components/features/ProjectsSection";
import { ContactSection } from "@/components/features/ContactSection";
import { AdminDashboard } from "@/components/features/AdminDashboard";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { apiClient } from "@/lib/apiClient";
import type { Portfolio } from "@/types/api";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function PortfolioHome() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [portfolioLoading, setPortfolioLoading] = useState(true);
  const [activeHref, setActiveHref] = useState(
    () => window.location.hash || "#home",
  );
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const syncHash = () => setActiveHref(window.location.hash || "#home");
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const portfolioRequest = import.meta.env.VITE_STATIC_MODE === "true"
      ? fetch("/portfolio.json").then(async (response) => {
          if (!response.ok) throw new Error("Could not load the static portfolio snapshot");
          return response.json() as Promise<Portfolio>;
        })
      : apiClient.get<Portfolio>("/api/portfolio").then(({ data }) => data);

    portfolioRequest
      .then((data) => setPortfolio(data))
      .catch(() => undefined)
      .finally(() => setPortfolioLoading(false));
  }, []);

  const handleViewProjects = () => {
    window.location.hash = "#projects";
    setActiveHref("#projects");
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="home"
      className="min-h-screen bg-[#FAFAFA] text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100"
    >
      <Navbar
        domain="ravishan.dev"
        temperature="29°C"
        location="Colombo, LK"
        links={NAV_LINKS}
        activeHref={activeHref}
        isDark={isDark}
        onNavigate={setActiveHref}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14">
        <div className="lg:col-span-6">
          <HeroBio
            headline={portfolio?.home.headline ?? "Backend & Full-Stack Engineer."}
            name={portfolio?.home.displayName ?? "Ravishan Liyanage"}
            bioLine1={portfolio?.home.bioLine1 ?? "Second-year CS undergraduate at University of Sri Jayewardenepura building APIs and web apps with Java, Spring Boot, SQL, and React."}
            bioLine2={portfolio?.home.bioLine2 ?? "Currently exploring Python, Generative AI, and RAG pipelines—creator of ContractLens and SkillProof."}
            roleText={portfolio?.home.roleText ?? "software engineer."}
            ctaLabel={portfolio?.home.ctaText ?? "View Projects"}
            githubUrl={portfolio?.home.githubUrl ?? "https://github.com/Raviee21"}
            linkedinUrl={portfolio?.home.linkedinUrl ?? "https://www.linkedin.com/in/ravishan-liyanage"}
            resumeUrl={portfolio?.home.cvUrl ?? "/Ravishan_Liyanage_ATS_CV.pdf"}
            avatarUrl={portfolio?.home.avatarUrl}
            avatarLoading={portfolioLoading}
            onCtaClick={handleViewProjects}
          />
        </div>

        <div className="lg:col-span-6">
          <WireframeBento home={portfolio?.home} skills={portfolio?.skills} certifications={portfolio?.certifications} />
        </div>
      </main>

      <RevealOnScroll>
        <AboutSection summary={portfolio?.summary} experiences={portfolio?.experiences} certifications={portfolio?.certifications} />
      </RevealOnScroll>

      <RevealOnScroll delay={0.05}>
        <ProjectsSection projects={portfolio?.projects} />
      </RevealOnScroll>

      <RevealOnScroll delay={0.05}>
        <ContactSection
          contact={portfolio?.contact}
          home={portfolio?.home}
          showAdmin={import.meta.env.VITE_STATIC_MODE !== "true"}
        />
      </RevealOnScroll>
    </div>
  );
}

export function App() {
  if (import.meta.env.VITE_STATIC_MODE === "true") {
    return <Routes><Route path="*" element={<PortfolioHome />} /></Routes>;
  }

  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
