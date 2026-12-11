import { Code2, Sparkles, TrendingUp, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    icon: Code2,
    title: "Engineering Precision",
    detail:
      "Clean, scalable software, mobile apps, and web platforms built with modern architectures.",
    gradient: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Sparkles,
    title: "AI Creative Studio",
    detail:
      "Next-generation AI cinematic ads and high-impact brand visuals crafted to capture attention.",
    gradient: "from-purple-500/20 to-blue-500/10",
    iconColor: "text-purple-400",
  },
  {
    icon: TrendingUp,
    title: "Measurable Growth",
    detail:
      "Data-backed SEO and digital marketing campaigns designed to turn traffic into real leads.",
    gradient: "from-cyan-500/20 to-purple-500/10",
    iconColor: "text-cyan-400",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-14">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-purple-300">
                <span>About Us</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Who We <span className="text-gradient-brand">Are</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                WEB TEAM SERVICES is a technology and digital solutions company
                based in Ongole. We help businesses establish a strong digital
                presence through innovative software development, website design,
                mobile applications, digital marketing and AI-powered creative
                solutions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  <span>Based in Ongole, Andhra Pradesh</span>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Partner with our team &rarr;
                </a>
              </div>
            </Reveal>

            {/* Right Pillars */}
            <div className="grid gap-4 sm:gap-5 lg:col-span-6">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delayMs={index * 90}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-slate-950/60 p-5 transition-all duration-300 hover:border-cyan-400/30 hover:bg-slate-900/80">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.gradient} border border-white/10 transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className={`h-6 w-6 ${pillar.iconColor}`} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
