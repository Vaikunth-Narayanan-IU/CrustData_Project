import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Clock3, Play, Sparkles, Target } from "lucide-react";
import { PERSONA_STORIES } from "@/data/intelligence";
import { PillButton } from "@/components/ui/PillButton";
import { SectionBlock } from "@/components/ui/SectionBlock";
import { type PersonaKey, type SignalEvent } from "@/types/intelligence";

export function LiveSimulationSection() {
  const [persona, setPersona] = useState<PersonaKey>("recruiter");
  const [query, setQuery] = useState("Northforge");
  const [runKey, setRunKey] = useState(0);
  const [running, setRunning] = useState(false);
  const [feed, setFeed] = useState<SignalEvent[]>([]);

  const timers = useRef<number[]>([]);

  const selectedStory = useMemo(
    () => PERSONA_STORIES.find((story) => story.id === persona) ?? PERSONA_STORIES[0],
    [persona],
  );

  const score = useMemo(() => {
    const base = feed.reduce((sum, item) => sum + item.weight, 0);
    return Math.min(99, Math.max(24, base));
  }, [feed]);

  useEffect(() => {
    if (!running) {
      return;
    }

    selectedStory.intelligenceSignals.forEach((signal, index) => {
      const timer = window.setTimeout(() => {
        setFeed((current) => [...current, signal]);

        if (index === selectedStory.intelligenceSignals.length - 1) {
          setRunning(false);
        }
      }, 800 + index * 950);

      timers.current.push(timer);
    });

    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    };
  }, [runKey, running, selectedStory]);

  const runSimulation = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    setFeed([]);
    setRunning(true);
    setRunKey((value) => value + 1);
  };

  return (
    <SectionBlock
      id="live-simulation"
      eyebrow="Live Simulation"
      title="Run an AI agent with a real-time intelligence feed"
      subtitle="Select a workflow, enter a target company, and watch signals, confidence, and action recommendations update in sequence."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Simulation Controls</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {PERSONA_STORIES.map((story) => (
              <PillButton key={story.id} active={story.id === persona} onClick={() => setPersona(story.id)}>
                {story.label}
              </PillButton>
            ))}
          </div>

          <label className="mt-5 block text-xs uppercase tracking-[0.16em] text-slate-400">Target Entity</label>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter company or search term"
            className="mt-2 w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300/50"
          />

          <button
            onClick={runSimulation}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-sky-300/45 bg-gradient-to-r from-sky-400/30 to-indigo-400/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-200/70"
          >
            <Play className="h-4 w-4" />
            {running ? "Simulation running" : "Run Agent Simulation"}
          </button>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-400">{selectedStory.scoreLabel}</p>
            <p className="mt-2 text-4xl font-semibold text-white">{score}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-300 to-indigo-300"
                initial={{ width: 0 }}
                animate={{ width: `${score}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">Target: {query || "Untitled entity"}</p>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Live Intelligence Feed</p>
            <span className="rounded-full border border-emerald-300/35 bg-emerald-400/15 px-3 py-1 text-xs text-emerald-100">
              {running ? "Ingesting" : feed.length ? "Ready" : "Idle"}
            </span>
          </div>

          {feed.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-8 text-center text-sm text-slate-400">
              Run the simulation to watch signal events flow into the agent with freshness and confidence metadata.
            </div>
          ) : (
            <div className="space-y-3">
              {feed.map((signal) => (
                <motion.div
                  key={signal.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-100">{signal.title}</p>
                    <span className="rounded-full border border-sky-300/35 bg-sky-400/15 px-2 py-0.5 text-xs text-sky-100">
                      {signal.confidence}% confidence
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{signal.detail}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3.5 w-3.5" />
                      {signal.freshness}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Activity className="h-3.5 w-3.5" />
                      {signal.source}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {feed.length >= 3 ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 space-y-3">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-300">
                <Sparkles className="h-3.5 w-3.5" />
                Generated downstream actions
              </p>
              {selectedStory.actions.map((action) => (
                <div key={action.id} className="rounded-2xl border border-indigo-300/25 bg-indigo-400/10 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{action.title}</p>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[11px] text-slate-200">
                      <Target className="h-3 w-3" />
                      {action.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{action.description}</p>
                </div>
              ))}
            </motion.div>
          ) : null}
        </div>
      </div>
    </SectionBlock>
  );
}
