import { motion } from "framer-motion";
import { ArrowRightLeft, CheckCircle2, CircleDashed, XCircle } from "lucide-react";
import { BROKEN_WORKFLOW, CRUSTDATA_WORKFLOW } from "@/data/intelligence";
import { SectionBlock } from "@/components/ui/SectionBlock";

export function ProblemShiftSection() {
  return (
    <SectionBlock
      id="problem"
      eyebrow="The Shift"
      title="From stale lookups to live intelligence loops"
      subtitle="Legacy enrichment stacks were built for manual search. Agentic systems need continuously refreshed, source-verified intelligence streams."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-3xl p-6"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-300/35 bg-rose-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-rose-100">
            <XCircle className="h-3.5 w-3.5" />
            Old World
          </p>
          <ul className="space-y-3">
            {BROKEN_WORKFLOW.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="flex items-center justify-center"
        >
          <div className="rounded-full border border-sky-300/35 bg-sky-400/15 p-4 text-sky-100 shadow-[0_0_30px_-12px_rgba(115,208,255,0.8)]">
            <ArrowRightLeft className="h-6 w-6" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-panel rounded-3xl p-6"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Crustdata Model
          </p>
          <ul className="space-y-3">
            {CRUSTDATA_WORKFLOW.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-100">
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="glass-panel mt-8 rounded-3xl p-5"
      >
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
          <CircleDashed className="h-3.5 w-3.5" />
          Transformation
        </p>
        <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
          Crustdata does not just return records. It continuously maps real-world changes to entities, validates freshness, and emits intelligence payloads that AI agents can trust and execute.
        </p>
      </motion.div>
    </SectionBlock>
  );
}
