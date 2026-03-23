import { motion } from "framer-motion";

const PARTICLES = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  size: 2 + ((index * 7) % 6),
  left: (index * 13) % 100,
  top: (index * 17) % 100,
  duration: 8 + (index % 7),
  delay: (index % 5) * 0.7,
}));

export function SignalBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 soft-grid opacity-40" />

      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="graphLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#73d0ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#73d0ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8a7dff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 460 C160 420 220 300 350 320 C470 340 560 230 690 250 C780 260 860 190 1000 140" fill="none" stroke="url(#graphLine)" strokeWidth="2.2" />
        <path d="M0 320 C120 280 210 190 320 210 C450 240 510 120 620 150 C770 190 830 70 1000 100" fill="none" stroke="url(#graphLine)" strokeWidth="1.6" />
      </svg>

      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-sky-300/60"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            opacity: [0.2, 0.9, 0.2],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: particle.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-300/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />
    </div>
  );
}
