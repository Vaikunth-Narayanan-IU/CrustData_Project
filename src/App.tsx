import { motion } from "framer-motion";
import { TopNav } from "@/components/layout/TopNav";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveSimulationSection } from "@/components/sections/LiveSimulationSection";
import { ProblemShiftSection } from "@/components/sections/ProblemShiftSection";
import { UseCaseStoriesSection } from "@/components/sections/UseCaseStoriesSection";
import { WhyBuiltSection } from "@/components/sections/WhyBuiltSection";
import { WhyNowSection } from "@/components/sections/WhyNowSection";
import { SignalBackground } from "@/components/visuals/SignalBackground";

function App() {
  return (
    <div className="relative overflow-hidden">
      <SignalBackground />
      <TopNav />

      <main className="relative z-10">
        <HeroSection />
        <ProblemShiftSection />
        <UseCaseStoriesSection />
        <ArchitectureSection />
        <LiveSimulationSection />
        <WhyNowSection />
        <WhyBuiltSection />
        <FinalCtaSection />
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10 border-t border-white/10 px-4 py-8 text-center text-xs uppercase tracking-[0.18em] text-slate-500"
      >
        Crustdata: The Intelligence Layer for AI Agents · Interactive Application Prototype
      </motion.footer>
    </div>
  );
}

export default App;
