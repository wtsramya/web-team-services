"use client";

import { useState } from "react";
import {
  Code2,
  Smartphone,
  Globe,
  Megaphone,
  SearchCheck,
  Clapperboard,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  Code2,
  Smartphone,
  Globe,
  Megaphone,
  SearchCheck,
  Clapperboard,
};

const ACCENT_STYLES: Record<
  ServiceItem["accent"],
  {
    iconBg: string;
    iconColor: string;
    badgeBorder: string;
    glow: string;
  }
> = {
  blue: {
    iconBg: "from-blue-500/25 via-blue-600/15 to-cyan-500/10",
    iconColor: "text-blue-400",
    badgeBorder: "group-hover:border-blue-400/40",
    glow: "group-hover:shadow-[0_0_24px_rgba(59,130,246,0.28)]",
  },
  purple: {
    iconBg: "from-purple-500/25 via-purple-600/15 to-blue-500/10",
    iconColor: "text-purple-400",
    badgeBorder: "group-hover:border-purple-400/40",
    glow: "group-hover:shadow-[0_0_24px_rgba(139,92,246,0.28)]",
  },
  cyan: {
    iconBg: "from-cyan-500/25 via-cyan-600/15 to-blue-500/10",
    iconColor: "text-cyan-400",
    badgeBorder: "group-hover:border-cyan-400/40",
    glow: "group-hover:shadow-[0_0_24px_rgba(6,182,212,0.28)]",
  },
};

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceLabel: string) => void;
}

export function ServicesSection({
  onSelectServiceForQuote,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const handleRequestQuote = (service: ServiceItem) => {
    setActiveService(null);
    onSelectServiceForQuote(service.shortLabel);
  };

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
            <span>Our Services</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Digital Capabilities Built for{" "}
            <span className="text-gradient-brand">Modern Growth</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            From custom software engineering to AI cinematic advertising, we
            deliver cohesive solutions tailored to your business goals.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const accent = ACCENT_STYLES[service.accent];

            return (
              <Reveal key={service.id} delayMs={index * 70}>
                <article className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7">
                  {/* Subtle top-right gradient aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-purple-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${accent.iconBg} ${accent.badgeBorder} ${accent.glow} transition-all duration-300 group-hover:scale-110`}
                    >
                      <Icon className={`h-7 w-7 ${accent.iconColor}`} />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors duration-200 hover:text-white cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={() => setActiveService(null)}
        >
          <div
            className="glass-panel relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute top-5 right-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              Service Overview
            </div>

            <h3
              id="service-modal-title"
              className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {activeService.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeService.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                What We Deliver
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Deliverables
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeService.deliverables.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => handleRequestQuote(activeService)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-transform hover:scale-[1.02] cursor-pointer"
              >
                Request a Quote for {activeService.title}
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
