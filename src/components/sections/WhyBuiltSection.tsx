import { motion } from "framer-motion";
import { Code2, Lightbulb, LineChart } from "lucide-react";
import { SectionBlock } from "@/components/ui/SectionBlock";

const BUILD_POINTS = [
  {
    icon: Code2,
    title: "AI-native product thinking",
    body: "Designed around autonomous workflows and trigger-driven actions, not static dashboard browsing.",
  },
  {
    icon: LineChart,
    title: "Data + UX + systems perspective",
    body: "Balanced data pipeline credibility, agent utility, and polished front-end storytelling in one coherent prototype.",
  },
  {
    icon: Lightbulb,
    title: "Execution mindset",
    body: "Built as a deployable, modular app with realistic mocks, production scripts, and deployment artifacts.",
  },
];

export function WhyBuiltSection() {
  return (
    <SectionBlock
      id="why-built"
      eyebrow="Why I Built This For Crustdata"
      title="I wanted to demonstrate product-level understanding, not just UI execution"
      subtitle="This prototype reflects how I approach AI engineering: model the workflow, structure the intelligence, and design for actionability with high trust."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {BUILD_POINTS.map((point, index) => {
          const Icon = point.icon;

          return (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="inline-flex rounded-lg border border-sky-300/35 bg-sky-400/15 p-2 text-sky-200">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{point.body}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionBlock>
  );
}
