import { Moon, Sun } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  domain: string;
  temperature: string;
  location: string;
  links: NavLink[];
  activeHref: string;
  isDark: boolean;
  onNavigate: (href: string) => void;
  onToggleTheme: () => void;
}

export function Navbar({
  domain,
  temperature,
  location,
  links,
  activeHref,
  isDark,
  onNavigate,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-neutral-200 bg-[#FAFAFA]/95 px-4 py-3 font-mono text-[11px] backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/95 sm:px-6 sm:py-4 sm:text-xs">
      <a
        href="#home"
        onClick={() => onNavigate("#home")}
        className="shrink-0 font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
      >
        {domain}
      </a>

      <div className="flex min-w-0 items-center gap-3 sm:gap-6">
        <div className="hidden items-center gap-2 text-neutral-500 dark:text-neutral-400 sm:flex">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span>{temperature}</span>
          <span className="text-neutral-400 dark:text-neutral-500">
            {location}
          </span>
        </div>

        <nav className="flex min-w-0 items-center gap-3 overflow-x-auto whitespace-nowrap text-neutral-500 dark:text-neutral-400 sm:gap-5">
          {links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => onNavigate(link.href)}
                className={
                  isActive
                    ? "font-semibold text-neutral-900 dark:text-neutral-100"
                    : "transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                }
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
          className="flex h-8 w-8 shrink-0 items-center justify-center border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
        >
          {isDark ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </header>
  );
}
