import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "sonner";
import { Splash } from "@/components/Splash";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { ScrollToTop } from "@/components/ScrollToTop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quadquor At — Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Atharv Chawra — Software Developer and Industrial engineer crafting fast, accessible digital products.",
      },
      { property: "og:title", content: "Quadquor At — Designer & Developer Portfolio" },
      {
        property: "og:description",
        content: "Crafting fast, accessible, beautifully-typed digital products.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      <Splash onDone={() => setSplashDone(true)} />
      <Toaster position="top-center" richColors />
      <div style={{ visibility: splashDone ? "visible" : "hidden" }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Services />
          <Contact />
        </main>
        <footer className="border-t border-foreground/10 py-10 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Quadquor At — Designed & built with care.
        </footer>
        <ScrollToTop />
      </div>
    </>
  );
}
