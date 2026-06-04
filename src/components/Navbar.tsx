import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav className="fixed left-1/2 top-5 z-50 -translate-x-1/2">
      <div
        className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background/70 px-2 py-2 backdrop-blur-xl"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === l.id
                ? "bg-foreground text-background"
                : "text-foreground/70 hover:text-foreground"
            )}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
