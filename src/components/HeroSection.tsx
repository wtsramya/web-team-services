import Image from "next/image";
import { ArrowRight, Sparkles, Cpu, Layers, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Ambient Radial Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/18 blur-[130px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-purple-600/18 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Next-Gen Software, Apps &amp; AI Creative Studio</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Transforming Ideas Into{" "}
              <span className="text-gradient-brand">
                Powerful Digital Experiences.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We build innovative software, stunning websites, mobile
              applications and AI-powered digital solutions that help businesses
              grow.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(34,211,238,0.55)] sm:text-base"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.09] sm:text-base"
              >
                Get a Free Consultation
              </a>
            </div>

            {/* Subtle Capability Strip (No fake metrics) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" />
                Ongole, Andhra Pradesh
              </span>
              <span className="inline-flex items-center gap-2">
                <Cpu className="h-4 w-4 text-blue-400" />
                Custom Software &amp; Apps
              </span>
              <span className="inline-flex items-center gap-2">
                <Layers className="h-4 w-4 text-purple-400" />
                AI Cinematic Ads &amp; SEO
              </span>
            </div>
          </div>

          {/* Right Column: Futuristic 3D Tech Visual Stage */}
          <div className="relative lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Rotating subtle orbital ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-cyan-500/15 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10 blur-xl"
              />

              <div className="glass-panel relative overflow-hidden rounded-3xl p-2.5 sm:p-3.5">
                {/* Subtle animated border accent */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950">
                  <Image
                    src="/images/hero-tech-3d.jpg"
                    alt="Futuristic 3D holographic AI and software engineering visual"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20"
                  />
                </div>

                {/* Floating Glass Badges */}
                <div className="animate-float-slow pointer-events-none absolute top-6 left-6 hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/15 bg-slate-950/75 px-3.5 py-2 backdrop-blur-xl shadow-xl">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                  <span className="font-mono text-xs font-medium text-slate-200">
                    AI &amp; Full-Stack Studio
                  </span>
                </div>

                <div className="animate-float-reverse pointer-events-none absolute right-6 bottom-6 hidden sm:flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-950/80 px-4 py-2.5 backdrop-blur-xl shadow-xl">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-white/10">
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      End-to-End Digital Growth
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Engineering • Design • Marketing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
