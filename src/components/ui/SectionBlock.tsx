import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SectionBlockProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionBlock({ id, eyebrow, title, subtitle, className, children }: SectionBlockProps) {
  return (
    <section id={id} className={cn("section-anchor relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-8", className)}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 max-w-3xl"
      >
        {eyebrow ? (
          <p className="mb-3 inline-flex rounded-full border border-sky-300/25 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-3xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
        {subtitle ? <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p> : null}
      </motion.div>
      {children}
    </section>
  );
}
