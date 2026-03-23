import { ArrowUpRight, Compass, Layers3, Send } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="mx-auto mb-10 w-full max-w-6xl px-4 pb-16 sm:px-8">
      <div className="glass-panel rounded-3xl p-7 sm:p-10">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Crustdata Demo Close</p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Intelligence infrastructure is becoming the control plane for AI agents.
        </h3>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          This product story was built to show how Crustdata can be framed as the trusted runtime that powers action-ready decisions across sales, recruiting, and investing.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#architecture"
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/45 bg-sky-400/15 px-5 py-2.5 text-sm font-semibold text-sky-50 transition hover:border-sky-200/70"
          >
            <Layers3 className="h-4 w-4" />
            View Architecture
          </a>
          <a
            href="#use-cases"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/40"
          >
            <Compass className="h-4 w-4" />
            Explore Use Cases
          </a>
          <a
            href="mailto:vaikunthnarayananofficial@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-indigo-300/45 bg-indigo-400/15 px-5 py-2.5 text-sm font-semibold text-indigo-100 transition hover:border-indigo-200/70"
          >
            <Send className="h-4 w-4" />
            Contact / Connect
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
