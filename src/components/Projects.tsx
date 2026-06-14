import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

const projects = [
  {
    img: p1,
    title: "Pulse Analytics",
    desc: "A real-time analytics dashboard for indie SaaS founders with live charts and cohort insights.",
    tags: ["React", "Tailwind", "Supabase", "Recharts"],
    github_link: "https://github.com/Atharv012",
    demo_link: "https://github.com/Atharv012",
  },
  {
    img: p2,
    title: "Drift Commerce",
    desc: "A mobile-first headless commerce experience with playful micro-interactions.",
    tags: ["Next.js", "Stripe", "Framer Motion"],
    github_link: "https://github.com/Atharv012",
    demo_link: "https://github.com/Atharv012",
  },
  {
    img: p3,
    title: "Studio Folio",
    desc: "An editorial portfolio template for design studios — bold typography meets motion.",
    tags: ["TanStack", "Tailwind", "GSAP"],
    github_link: "https://github.com/Atharv012",
    demo_link: "https://github.com/Atharv012",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold md:text-6xl"
          >
            Featured <span className="italic font-light">work</span>
          </motion.h2>
          <p className="max-w-md text-muted-foreground">
            A curated selection — each project built end-to-end with a focus on craft.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-card transition hover:-translate-y-1 hover:border-foreground/30"
            >
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <a
                    href={p.github_link}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium transition hover:bg-foreground hover:text-background"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href={p.demo_link}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
