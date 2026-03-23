import { DatabaseZap, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { label: "Problem", href: "#problem" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Architecture", href: "#architecture" },
  { label: "Simulation", href: "#live-simulation" },
  { label: "Why Now", href: "#why-now" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#040917]/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-sky-300/35 bg-sky-400/15 p-2 text-sky-200">
            <DatabaseZap className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-100">Crustdata</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Intelligence Layer Demo</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-sky-200">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#why-built"
          className="inline-flex items-center gap-2 rounded-full border border-indigo-300/40 bg-indigo-400/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-100 transition hover:border-indigo-200/60"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Built for Crustdata
        </a>
      </div>
    </header>
  );
}
