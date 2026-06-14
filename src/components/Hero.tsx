import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Download, ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-character.png";
import hero from "@/assets/Portrait.png";

const titles = ["Software Developer Engineer", "Product Builder", "Industrial Engineer", "Automation & AI enthusiast"];

// 1. Define your social media links here
const socialLinks = [
  {
    Icon: Github,
    href: "https://github.com/Atharv012",
  },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/atharv_chawra?subAction=FOLLOW",
  },
  {
    Icon: Instagram,
    href: "https://instagram.com/at.harv_ra",
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % titles.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 bg-grain">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-card px-4 py-1.5 text-xs font-medium"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for freelance work
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl font-bold leading-[1.05] md:text-7xl"
            >
              Hi, I'm <span className="italic font-light">Atharv Chawra</span>
            </motion.h1>  

            <div className="mt-4 h-12 overflow-hidden text-2xl font-medium md:text-3xl">
              <motion.div
                animate={{ y: -i * 48 }}
                transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
              >
                {titles.map((t) => (
                  <div key={t} className="flex h-12 items-center">
                    <span className="rounded-md bg-foreground px-3 py-1 text-background">{t}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <p className="mt-6 max-w-lg text-base text-muted-foreground md:text-lg">
              I design and build crisp, accessible digital products with a focus on motion, typography
              and the small details that make interfaces feel alive.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Narmadapuram, India</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to collaborations
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:scale-[1.02]"
              >
                Hire Me <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </a>
              <a
                href="https://drive.google.com/file/d/1g5l2qkD_W9FiTPKKGdqUv2OzKtFH0QQQ/view?usp=sharing"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium transition hover:bg-foreground hover:text-background"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Follow me:</span>
              <div className="flex items-center gap-3">
                {/* 2. Map through the new socialLinks array of objects */}
                {socialLinks.map(({ Icon, href }, idx) => (
                  <a
                    key={idx}
                    href={href}
                    target="_blank"             // Opens link in a new tab
                    rel="noopener noreferrer"   // Security best practice for target="_blank"
                    className="grid h-10 w-10 place-items-center rounded-full border border-foreground/10 bg-card transition hover:-translate-y-0.5 hover:border-foreground/40"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[var(--neon)]/30 via-transparent to-[var(--brand-blue)]/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-foreground/10 bg-gradient-to-br from-card to-secondary p-4">
              <div className="rounded-[2rem] bg-foreground/95 p-4">
                <img
                  src={hero}
                  alt="Anime illustration of developer quadquor"
                  width={1024}
                  height={1024}
                  className="mx-auto w-full max-w-sm"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 text-s text-muted-foreground">
                <span>@quadquor</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}