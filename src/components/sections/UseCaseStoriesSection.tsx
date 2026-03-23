import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { PERSONA_STORIES } from "@/data/intelligence";
import { PillButton } from "@/components/ui/PillButton";
import { SectionBlock } from "@/components/ui/SectionBlock";
import { type PersonaKey } from "@/types/intelligence";

export function UseCaseStoriesSection() {
  const [activePersona, setActivePersona] = useState<PersonaKey>("sdr");

  const currentStory = useMemo(
    () => PERSONA_STORIES.find((story) => story.id === activePersona) ?? PERSONA_STORIES[0],
    [activePersona],
  );

  const score = currentStory.intelligenceSignals.reduce((sum, signal) => sum + signal.weight, 0);

  return (
    <SectionBlock
      id="use-cases"
      eyebrow="Interactive Paths"
      title="Three agent workflows, one intelligence backbone"
      subtitle="AI SDR, AI recruiter, and AI investor flows each consume different signals, but they all depend on the same freshness and trust architecture."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        {PERSONA_STORIES.map((story) => (
          <PillButton key={story.id} active={story.id === activePersona} onClick={() => setActivePersona(story.id)}>
            {story.label}
          </PillButton>
        ))}
      </div>

      <motion.div
        key={currentStory.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{currentStory.tagline}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{currentStory.label} Story Path</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{currentStory.intro}</p>

          <div className="mt-6 space-y-3">
            {currentStory.intelligenceSignals.map((signal) => (
              <div key={signal.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-100">{signal.title}</p>
                  <span className="rounded-full border border-sky-300/35 bg-sky-400/15 px-2 py-0.5 text-xs text-sky-100">
                    {signal.confidence}% confidence
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{signal.detail}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>{signal.timestamp}</span>
                  <span>•</span>
                  <span>{signal.freshness}</span>
                  <span>•</span>
                  <span>{signal.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{currentStory.scoreLabel}</p>
            <p className="mt-2 text-4xl font-semibold text-white">{score}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-300"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(score, 100)}%` }}
                transition={{ duration: 0.55 }}
              />
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-300">
              <Sparkles className="h-3.5 w-3.5" />
              Agent Actions
            </p>
            <div className="space-y-3">
              {currentStory.actions.map((action) => (
                <div key={action.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-100">{action.title}</p>
                    <span className="rounded-full border border-indigo-300/35 bg-indigo-400/15 px-2 py-0.5 text-xs text-indigo-100">
                      {action.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{action.description}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-400">{action.owner}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </SectionBlock>
  );
}
