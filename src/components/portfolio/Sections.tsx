import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download, Linkedin, Mail, ArrowRight, MapPin, Github } from "lucide-react";
import { usePortfolio } from "@/lib/portfolio-context";
import portrait from "@/assets/chirag.jpg";

export function Hero() {
  const { t } = usePortfolio();
  return (
    <section id="top" className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="container-tight">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center">
          <div>
            <p className="reveal text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
              {t.hero.eyebrow} — 2026
            </p>
            <h1 className="reveal text-5xl md:text-7xl font-semibold tracking-tight">
              Chirag Kumar<span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="reveal mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl">
              {t.hero.tagline}
            </p>
            <p className="reveal mt-4 text-base text-muted-foreground max-w-2xl">
              {t.hero.intro}
            </p>
            <p className="reveal mt-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5" /> Karnataka, India
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-all hover:-translate-y-0.5 accent-glow"
              >
                {t.hero.viewWork}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-border text-sm font-medium hover:bg-muted transition-all hover:-translate-y-0.5"
              >
                {t.hero.contact}
              </a>
            </div>
          </div>
          <div className="reveal order-first md:order-last">
            <div className="relative size-40 md:size-56 rounded-3xl overflow-hidden border border-border bg-card">
              <img
                src={portrait}
                alt="Chirag Kumar"
                className="size-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="reveal mb-12">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{label}</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
    </div>
  );
}

export function About() {
  const { t } = usePortfolio();
  return (
    <section id="about" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="01" title={t.about.title} />
        <p className="reveal text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
          {t.about.body}
        </p>
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = usePortfolio();
  const groups = [
    { title: t.skills.programming, items: ["C++", "Python", "Java"] },
    { title: t.skills.web, items: ["HTML", "CSS", "JavaScript"] },
    { title: t.skills.tools, items: ["Git", "Responsive Design", "REST APIs", "Database Management"] },
  ];
  return (
    <section id="skills" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="02" title={t.skills.title} />
        <div className="space-y-5">
          {groups.map((g, gi) => (
            <div
              key={g.title}
              className="reveal group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-5 sm:px-7 sm:py-5 rounded-2xl bg-card border border-border transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-[0_12px_40px_-16px_var(--accent)]"
              style={{ transitionDelay: `${gi * 90}ms` }}
            >
              <h3 className="text-sm font-semibold text-muted-foreground sm:w-44 shrink-0 transition-colors group-hover:text-foreground">
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((i, ii) => (
                  <span
                    key={i}
                    className="reveal inline-flex items-center h-8 px-3 rounded-full bg-muted text-sm text-foreground/90 border border-border transition-all duration-200 hover:border-[var(--accent)]/60 hover:text-foreground hover:-translate-y-0.5"
                    style={{ transitionDelay: `${gi * 90 + ii * 60 + 120}ms` }}
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const { t } = usePortfolio();
  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="03" title={t.projects.title} />
        <div className="grid sm:grid-cols-2 gap-4">
          {t.projects.items.map((p, i) => (
            <article
              key={p.name}
              className="reveal group p-6 rounded-2xl bg-card border border-border transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
            >
              <div className="flex items-start justify-between gap-4 mb-12">
                <span className="text-xs text-muted-foreground">0{i + 1}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:text-[var(--accent)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2">{p.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = usePortfolio();
  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="04" title={t.experience.title} />
        <div className="reveal p-6 md:p-8 rounded-2xl bg-card border border-border">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg font-semibold">{t.experience.role}</h3>
              <p className="text-sm text-muted-foreground">{t.experience.company}</p>
            </div>
            <span className="text-xs text-muted-foreground">Internship</span>
          </div>
          <ul className="space-y-2">
            {t.experience.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-foreground/85">
                <span className="mt-2 size-1 rounded-full bg-[var(--accent)] shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Resume() {
  const { t } = usePortfolio();
  return (
    <section id="resume" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="05" title={t.resume.title} />
        <div className="reveal flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-2xl bg-card border border-border">
          <p className="text-base text-muted-foreground max-w-md">{t.resume.desc}</p>
          <a
            href="/chirag-kumar-resume.pdf"
            download="Chirag-Kumar-Resume.pdf"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-all hover:-translate-y-0.5 accent-glow self-start"
          >
            <Download className="size-4" />
            {t.resume.download}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = usePortfolio();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 border-t border-border">
      <div className="container-tight">
        <SectionHeader label="06" title={t.contact.title} />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="reveal space-y-6">
            <p className="text-lg text-foreground/80">{t.contact.desc}</p>
            <div className="space-y-3">
              <a
                href="https://www.linkedin.com/in/chirag-kumar-5b832a409"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="size-4" />
                linkedin.com/in/chirag-kumar
              </a>
              <a
                href="https://github.com/chiragkumar"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="size-4" />
                github.com/chiragkumar
              </a>
              <a
                href="mailto:hello@chiragkumar.dev"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="size-4" />
                hello@chiragkumar.dev
              </a>
            </div>
          </div>
          <form onSubmit={onSubmit} className="reveal space-y-4">
            <Field label={t.contact.name} name="name" />
            <Field label={t.contact.email} name="email" type="email" />
            <Field label={t.contact.message} name="message" textarea />
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-all hover:-translate-y-0.5"
            >
              {sent ? t.contact.sent : t.contact.send}
              {!sent && <ArrowRight className="size-4" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
}: { label: string; name: string; type?: string; textarea?: boolean }) {
  const cls =
    "w-full bg-transparent border-b border-border focus:border-[var(--accent)] outline-none py-3 text-sm transition-colors placeholder:text-muted-foreground";
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {textarea ? (
        <textarea id={name} name={name} rows={3} className={cls} required />
      ) : (
        <input id={name} name={name} type={type} className={cls} required />
      )}
    </div>
  );
}

export function Footer() {
  const { t } = usePortfolio();
  return (
    <footer className="py-10 border-t border-border">
      <div className="container-tight flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Chirag Kumar. {t.footer.rights}</p>
        <a
          href="https://www.linkedin.com/in/chirag-kumar-5b832a409"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
        >
          <Linkedin className="size-3.5" /> LinkedIn
        </a>
      </div>
    </footer>
  );
}
