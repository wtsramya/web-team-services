import {
  Sparkles,
  Cpu,
  Layout,
  BadgeIndianRupee,
  Clock,
  HeartHandshake,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/siteData";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  Sparkles,
  Cpu,
  Layout,
  BadgeIndianRupee,
  Clock,
  HeartHandshake,
};

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-500/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <span>Why Choose Us</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Built Around Quality,{" "}
            <span className="text-gradient-brand">Speed &amp; Trust</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            We combine modern engineering discipline with creative clarity so
            every solution performs reliably and looks extraordinary.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delayMs={index * 65}>
                <div className="glass-card group flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6 text-cyan-300" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
