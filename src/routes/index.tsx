import { createFileRoute } from "@tanstack/react-router";
import { PortfolioProvider } from "@/lib/portfolio-context";
import { Navbar } from "@/components/portfolio/Navbar";
import { Loader } from "@/components/portfolio/Loader";
import {
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Resume,
  Contact,
  Footer,
} from "@/components/portfolio/Sections";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chirag Kumar — Computer Science Student & Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Chirag Kumar — BSc Computer Science student at Aloysius College, focused on full-stack web development, clean UI and modern web technologies.",
      },
      { property: "og:title", content: "Chirag Kumar — Portfolio" },
      {
        property: "og:description",
        content: "Computer Science student & aspiring Full Stack Developer.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PortfolioProvider>
      <Content />
    </PortfolioProvider>
  );
}

function Content() {
  useReveal();
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
