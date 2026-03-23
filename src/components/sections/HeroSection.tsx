import { motion } from "framer-motion";
import { ArrowRight, Cpu, Radar, Workflow } from "lucide-react";
import { HERO_CTAS } from "@/data/intelligence";

const HERO_SIGNALS = [
  { label: "Hiring intent", value: "Live" },
  { label: "Leadership movement", value: "Verified" },
  { label: "Company momentum", value: "Structured" },
  { label: "Agent actions", value: "Automated" },
];

export function HeroSection() {
  return (
    <section className="section-anchor relative mx-auto min-h-[88vh] w-full max-w-6xl px-4 pb-20 pt-16 sm:px-8 sm:pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-100">
            <Radar className="h-3.5 w-3.5" />
            Crustdata: The Intelligence Layer for AI Agents
          </p>

          <h1 className="text-5xl font-semibold leading-[1.05] text-white sm:text-7xl">
            The Internet,
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent"> Rebuilt for AI Agents</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            AI agents in sales, recruiting, and investing cannot run on stale databases or generic search. They need fresh, structured,
            source-of-truth intelligence to execute decisions in real time. Crustdata is the gateway that powers that shift.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {HERO_CTAS.map((cta) => (
              <a
                key={cta.label}
                href={cta.target}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200/40 bg-gradient-to-r from-sky-400/25 to-indigo-400/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-200/70"
              >
                {cta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-6"
        >
          <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-sky-400/25 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-indigo-400/25 blur-3xl" />

          <div className="relative space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Live Intelligence Runtime</p>
            <h3 className="text-2xl font-semibold text-white">Agent Readiness Panel</h3>
            <p className="text-sm text-slate-300">
              Real-time triggers from trusted surfaces, normalized into confidence-scored intelligence payloads for autonomous workflows.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {HERO_SIGNALS.map((signal, idx) => (
                <motion.div
                  key={signal.label}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 + idx * 0.08 }}
                  className="rounded-2xl border border-white/15 bg-white/[0.04] p-3"
                >
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{signal.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">{signal.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 grid gap-2 rounded-2xl border border-sky-300/30 bg-sky-400/10 p-3 text-sm text-sky-100">
              <span className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4" />
                4 signal channels refreshed in the last 90 seconds
              </span>
              <span className="inline-flex items-center gap-2">
                <Workflow className="h-4 w-4" />
                Downstream action queue generated for active agent persona
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
