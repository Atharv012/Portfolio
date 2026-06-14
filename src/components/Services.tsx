import { motion } from "framer-motion";
import { Code2, Smartphone, Megaphone, Mail, Workflow, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Production-grade React & TanStack apps engineered for speed and accessibility.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Cross-platform mobile experiences with native-feeling motion and gestures.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Landing pages and brand systems built to convert — without the bloat.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Lifecycle flows, templates and automations that actually get opened.",
  },
  {
    icon: Workflow,
    title: "Business Automation Workflows",
    desc: "Tedious, Repetative work handled smoothly."
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl text-4xl font-bold md:text-6xl"
        >
          Services I <span className="italic font-light">offer</span>.
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-transparent"
              style={{
                ["--brand" as never]: "var(--brand-blue)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
                style={{ background: "var(--brand-blue)" }}
              />
              <div className="relative z-10 flex h-full flex-col text-foreground transition-colors duration-500 group-hover:text-white">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-foreground text-background transition-colors duration-500 group-hover:bg-white group-hover:text-[var(--brand-blue)]">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground transition-colors duration-500 group-hover:text-white/80">
                  {s.desc}
                </p>
                <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
                  Learn more <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
