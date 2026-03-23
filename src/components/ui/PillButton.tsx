import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function PillButton({ active = false, className, ...props }: PillButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-300",
        active
          ? "border-sky-300/50 bg-gradient-to-r from-sky-400/30 to-indigo-400/25 text-white shadow-[0_0_24px_-12px_rgba(115,208,255,0.8)]"
          : "border-white/20 bg-white/5 text-slate-200 hover:border-sky-300/40 hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}
