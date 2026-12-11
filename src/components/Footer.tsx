import { Phone, MapPin, MessageCircle, Globe, Sparkles } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO, NAV_LINKS, SERVICES } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950/85 pt-16 pb-10 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              WEB TEAM SERVICES is a technology and digital solutions company
              in Ongole delivering custom software, websites, mobile apps, SEO,
              digital marketing, and AI cinematic ads.
            </p>

            {/* WhatsApp & Direct Action Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 transition-all hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                aria-label="Call WEB TEAM SERVICES"
                title="Call Now"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/20 hover:text-white"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href="#services"
                aria-label="Explore Digital Services"
                title="Digital Services"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-all hover:border-blue-400/50 hover:bg-blue-500/20 hover:text-white"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#work"
                aria-label="AI Creative & Showcase"
                title="Our Work"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300 transition-all hover:border-purple-400/50 hover:bg-purple-500/20 hover:text-white"
              >
                <Sparkles className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#process"
                  className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  Work Process
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {service.shortLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{COMPANY_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-slate-200 transition-colors hover:text-cyan-300"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 transition-colors hover:text-emerald-200"
                >
                  WhatsApp Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500 sm:text-sm">
            Copyright &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}.
            All Rights Reserved.
          </p>
          <p className="text-xs text-slate-500">
            Crafted in Ongole, Andhra Pradesh, India
          </p>
        </div>
      </div>
    </footer>
  );
}
