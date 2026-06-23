import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import meeshoMitraImg from "@/assets/project-meeshomitra.png";
import portfolioOptImg from "@/assets/project-portfolio-optimization.png";
import calibration3dImg from "@/assets/project-calibration-3d.png";

const projects = [
  {
    img: meeshoMitraImg,
    title: "MeeshoMitra",
    desc: "An AI-powered conversational search system featuring a natural-language understanding pipeline and an embedding-based system to handle typos and multi-intent queries, boosting product discovery.",
    tags: ["NLP", "Embeddings", "Express JS", "Node JS", "Python"],
    github_link: "https://github.com/Atharv012/MeeshoMitra",
    // demo_link: "https://github.com/Atharv012",
  },
  {
    img: portfolioOptImg,
    title: "Portfolio Optimization",
    desc: "Risk analysis and decision-making system using Monte Carlo Simulation for efficient frontier analysis and Sharpe Ratio determination, processing thousands of simulations.",
    tags: ["Python", "NumPy", "Pandas", "SciPy", "Monte Carlo"],
    github_link: "https://github.com/Atharv012/Portfolio-Optimization",
    // demo_link: "https://github.com/Atharv012",
  },
  {
    img: calibration3dImg,
    title: "Multi-Camera Calibration & 3D Reconstruction",
    desc: "A high-precision 3D reconstruction system utilizing camera parameter estimation, point cloud generation, and OpenCV/Open3D to model facial features in 3D space.",
    tags: ["C++", "Python", "OpenCV", "Open3D", "Intel RealSense"],
    github_link: "https://github.com/Atharv012",
    // demo_link: "https://github.com/Atharv012",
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
                  {/* <a
                    href={p.demo_link}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a> */}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
