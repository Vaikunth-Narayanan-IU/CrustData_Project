import { motion } from "framer-motion";
import { Braces, Database, Orbit, Radar } from "lucide-react";
import { ARCHITECTURE_STAGES } from "@/data/intelligence";
import { SectionBlock } from "@/components/ui/SectionBlock";

export function ArchitectureSection() {
  return (
    <SectionBlock
      id="architecture"
      eyebrow="How Crustdata Works"
      title="A moving intelligence pipeline for autonomous workflows"
      subtitle="Source signals are collected, resolved, freshness-scored, and transformed into APIs that agents can consume without brittle glue code."
    >
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-indigo-500/10" />
        <div className="relative grid gap-4 lg:grid-cols-5">
          {ARCHITECTURE_STAGES.map((stage, index) => (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="relative rounded-2xl border border-white/15 bg-white/[0.04] p-4"
            >
              <div className={`mb-3 inline-flex rounded-lg bg-gradient-to-r p-2 ${stage.accent}`}>
                <StageIcon index={index} />
              </div>
              <h3 className="text-lg font-semibold text-white">{stage.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{stage.body}</p>
              {index < ARCHITECTURE_STAGES.length - 1 ? (
                <div className="absolute -right-2 top-1/2 hidden h-px w-4 bg-sky-300/60 lg:block" />
              ) : null}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="mt-6 rounded-2xl border border-sky-300/30 bg-sky-400/10 p-4 text-sm text-sky-100"
        >
          Every stage emits provenance, confidence, and freshness metadata so AI agents can rank actions with explainable trust.
        </motion.div>
      </div>
    </SectionBlock>
  );
}

function StageIcon({ index }: { index: number }) {
  if (index === 0) {
    return <Radar className="h-4 w-4 text-slate-950" />;
  }

  if (index === 1) {
    return <Orbit className="h-4 w-4 text-slate-950" />;
  }

  if (index === 2) {
    return <Database className="h-4 w-4 text-slate-950" />;
  }

  return <Braces className="h-4 w-4 text-slate-950" />;
}
