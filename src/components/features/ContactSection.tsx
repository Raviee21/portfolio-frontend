import { useState } from "react";
import { ArrowUpRight, Lock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { LoginModal } from "@/components/features/LoginModal";
import type { Contact, Home } from "@/types/api";

export function ContactSection({ contact, home, showAdmin = true }: { contact?: Contact; home?: Home; showAdmin?: boolean }) {
  const { isAuthenticated, logout } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-16 border-t border-neutral-200 px-4 py-12 font-mono dark:border-neutral-800 sm:px-6 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-8 border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-7">
          <p className="text-[11px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            03 / Contact
          </p>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
            {contact?.contactHeading || "Let’s build something together."}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {contact?.contactText || "Currently open to software engineering internships, backend/full-stack collaborations, and open-source projects."}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`mailto:${contact?.email || "ravishannov21@gmail.com"}`}
              className="flex h-10 items-center bg-neutral-900 px-5 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              <Mail className="mr-2 h-3.5 w-3.5" /> Email Me
            </a>
            <a
              href={home?.linkedinUrl || "https://www.linkedin.com/in/ravishan-liyanage"}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 items-center gap-1.5 border border-neutral-200 bg-neutral-50 px-4 text-xs text-neutral-800 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-neutral-600"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={home?.githubUrl || "https://github.com/Raviee21"}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 items-center gap-1.5 border border-neutral-200 bg-neutral-50 px-4 text-xs text-neutral-800 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-neutral-600"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="space-y-3 border-t border-neutral-200 pt-6 text-xs text-neutral-700 dark:border-neutral-800 dark:text-neutral-300 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-neutral-400" />
            <a
              href={`mailto:${contact?.email || "ravishannov21@gmail.com"}`}
              className="hover:underline"
            >
              {contact?.email || "ravishannov21@gmail.com"}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-neutral-400" />
            <span>{contact?.phone || "+94 71 949 5222"}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-neutral-400" />
            <span>{contact?.location || "Galle, Sri Lanka"}</span>
          </div>
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-2 text-[11px] text-neutral-500 dark:text-neutral-400 sm:flex-row">
        <span>© {new Date().getFullYear()} Ravishan Liyanage</span>
        <span>Built with React, TypeScript, Tailwind &amp; shadcn/ui</span>

        {showAdmin && isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              Admin
            </Link>
            <button
              type="button"
              onClick={logout}
              className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              Logout
            </button>
          </div>
        ) : showAdmin ? (
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="flex items-center gap-1 opacity-60 transition-opacity hover:opacity-100"
          >
            <Lock className="h-3 w-3" /> Admin
          </button>
        ) : null}
      </footer>

      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
    </section>
  );
}
