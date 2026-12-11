import { Lightbulb, PenTool, Terminal, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "@/data/siteData";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  Lightbulb,
  PenTool,
  Terminal,
  Rocket,
};

export function ProcessSection() {
  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
            <span>Our Work Process</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From Concept to{" "}
            <span className="text-gradient-brand">Launch &amp; Beyond</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            A clear, collaborative 4-step workflow that keeps every project
            transparent, predictable, and built to last.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-12 left-12 hidden h-px bg-gradient-to-r from-blue-500/40 via-cyan-400/50 to-purple-500/40 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <Reveal key={item.step} delayMs={index * 90}>
                  <div className="glass-card group relative flex h-full flex-col rounded-3xl p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-600/25 via-cyan-500/15 to-purple-600/25 shadow-[0_0_24px_rgba(34,211,238,0.18)] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6 text-cyan-300" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-white/15 transition-colors duration-300 group-hover:text-cyan-400/45">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
