import { motion } from "framer-motion";
import { WHY_NOW_POINTS } from "@/data/intelligence";
import { SectionBlock } from "@/components/ui/SectionBlock";

export function WhyNowSection() {
  return (
    <SectionBlock
      id="why-now"
      eyebrow="Why This Matters Now"
      title="Agentic workflows changed the data requirement"
      subtitle="This transition is not about more records. It is about trusted, fresh, structured intelligence that agents can act on without human cleanup loops."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {WHY_NOW_POINTS.map((point, index) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.07, duration: 0.35 }}
            className="glass-panel rounded-3xl p-6"
          >
            <h3 className="text-xl font-semibold text-white">{point.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{point.body}</p>
          </motion.div>
        ))}
      </div>
    </SectionBlock>
  );
}
