"use client";

import { useState, type FormEvent } from "react";
import {
  Phone,
  MapPin,
  Building2,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues | "service", string>>;

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    details: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const digitsPhone = form.phone.replace(/\D/g, "");
    const trimmedDetails = form.details.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (digitsPhone.length < 10 || digitsPhone.length > 15) {
      nextErrors.phone = "Please enter a valid phone number (10 to 15 digits).";
    }
    if (!selectedService) {
      nextErrors.service = "Please select a service.";
    }
    if (trimmedDetails.length < 10) {
      nextErrors.details =
        "Please share a brief overview of your project (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappInquiryUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${COMPANY_INFO.name},\n\nName: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\nPhone: ${values.phone.trim()}\nService: ${selectedService}\nProject Details: ${values.details.trim()}`
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <span>Get In Touch</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something{" "}
            <span className="text-gradient-brand">Amazing Together!</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Tell us about your vision. Reach out via our inquiry form, WhatsApp,
            or give us a call directly.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Info & Quick Actions */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Connect directly with our team in Ongole for consultations,
                  custom quotes, or project discussions.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-slate-950/60 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 border border-blue-400/20">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Company
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-white">
                        {COMPANY_INFO.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-slate-950/60 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-400/20">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="mt-0.5 text-base font-medium text-slate-100">
                        {COMPANY_INFO.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-slate-950/60 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-400/20">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="mt-0.5 inline-block font-mono text-base font-semibold text-white transition-colors hover:text-cyan-300"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-all duration-300 hover:border-emerald-400/60 hover:bg-emerald-500/25 hover:text-white"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-cyan-400/30 bg-cyan-500/15 px-5 py-3.5 text-sm font-semibold text-cyan-200 transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-500/25 hover:text-white"
                >
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-7 sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    Inquiry Ready to Send!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                    Thank you,{" "}
                    <span className="font-semibold text-white">
                      {values.fullName}
                    </span>
                    . Your inquiry for{" "}
                    <span className="font-semibold text-cyan-300">
                      {selectedService}
                    </span>{" "}
                    has been validated. Send it directly to our WhatsApp desk or
                    call us for an immediate response.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition-transform hover:scale-[1.02]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Inquiry on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        onServiceChange(SERVICES[0].shortLabel);
                        setValues({
                          fullName: "",
                          email: "",
                          phone: "",
                          details: "",
                        });
                      }}
                      className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Full Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={values.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Phone Number <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Select Service <span className="text-cyan-400">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={selectedService}
                        onChange={(e) => {
                          onServiceChange(e.target.value);
                          if (errors.service) {
                            setErrors((prev) => ({ ...prev, service: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      >
                        {SERVICES.map((svc) => (
                          <option
                            key={svc.id}
                            value={svc.shortLabel}
                            className="bg-slate-900 text-white"
                          >
                            {svc.shortLabel}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="details"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Project Details <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder="Describe your idea, timeline, or business goals..."
                      value={values.details}
                      onChange={(e) => handleChange("details", e.target.value)}
                      aria-invalid={Boolean(errors.details)}
                      className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    />
                    {errors.details && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-8 py-4 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.35)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_36px_rgba(34,211,238,0.5)] sm:text-base cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
