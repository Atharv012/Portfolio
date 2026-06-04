import { motion } from "framer-motion";
import { Code2, GraduationCap, FolderKanban } from "lucide-react";
import aboutImg from "@/assets/about-character.png";

const drivers = [
  {
    icon: Code2,
    title: "Languages",
    body: "HTML, CSS, JavaScript, TypeScript, React, Node.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    body: "B.Sc. Computer Science — Tech Institute, '23.",
  },
  {
    icon: FolderKanban,
    title: "Projects",
    body: "40+ shipped across SaaS, e-commerce & studios.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl"
        >
          Building <span className="italic font-light">meaningful</span> digital experiences.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div>
            <p className="text-lg text-muted-foreground md:text-xl">
              I've spent the last six years collaborating with founders, design studios and product
              teams to ship interfaces that feel inevitable. My work lives at the intersection of
              typography, motion and engineering rigor.
            </p>
            <p className="mt-4 text-base text-muted-foreground">
              I believe a great product is the sum of a thousand tiny decisions — and I treat each one
              with curiosity. From systems thinking to pixel-pushing, my philosophy is simple:
              opinionated, accessible, and quietly delightful.
            </p>

            <h3 className="mt-12 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              What drives me
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {drivers.map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group rounded-2xl border border-foreground/10 bg-card p-5 transition hover:-translate-y-1 hover:border-foreground/30"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-foreground text-background">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-semibold">{d.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d.body}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[var(--neon)]/20 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-foreground/10 bg-gradient-to-br from-secondary to-card p-4">
              <div className="rounded-[2rem] bg-foreground p-4">
                <img
                  src={aboutImg}
                  alt="Anime illustration of designer working"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="mx-auto w-full max-w-sm"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
