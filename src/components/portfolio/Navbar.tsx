import { useEffect, useState } from "react";
import { Moon, Sun, Languages } from "lucide-react";
import { usePortfolio } from "@/lib/portfolio-context";

const links = [
  { id: "about", key: "about" as const },
  { id: "skills", key: "skills" as const },
  { id: "projects", key: "projects" as const },
  { id: "experience", key: "experience" as const },
  { id: "contact", key: "contact" as const },
];

export function Navbar() {
  const { theme, toggleTheme, lang, setLang, t } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container-tight flex h-16 items-center justify-between">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          Chirag<span className="text-[var(--accent)]">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="hover:text-foreground transition-colors"
              >
                {t.nav[l.key]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="inline-flex items-center gap-1.5 rounded-full px-3 h-9 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Switch language"
          >
            <Languages className="size-3.5" />
            {lang.toUpperCase()}
          </button>
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center size-9 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
