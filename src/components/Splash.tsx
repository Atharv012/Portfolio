import { motion, AnimatePresence } from "framer-motion";
import { Laptop2, Github, Code2, User } from "lucide-react";
import { useEffect, useState } from "react";

export function Splash({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 700);
    }, 2400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-6 rounded-2xl border border-[var(--neon)]/30 p-5"
            style={{ boxShadow: "var(--shadow-neon)" }}
          >
            <Laptop2 className="h-12 w-12" style={{ color: "var(--neon)" }} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-neon font-display text-5xl md:text-7xl font-bold"
          >
            MY PROFILE
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex items-center gap-5 text-white/70"
          >
            <Github className="h-5 w-5 hover:text-[var(--neon)] transition" />
            <Code2 className="h-5 w-5 hover:text-[var(--neon)] transition" />
            <User className="h-5 w-5 hover:text-[var(--neon)] transition" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40"
          >
            Designed by Alex Rivera
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
