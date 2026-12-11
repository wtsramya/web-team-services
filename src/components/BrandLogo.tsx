import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="#home"
      aria-label="WEB TEAM SERVICES Home"
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-600/25 border border-white/15 shadow-[0_0_20px_rgba(59,130,246,0.28)] transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="wtsLogoGrad"
              x1="4"
              y1="4"
              x2="32"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path
            d="M5 10L10.5 26L15.5 14L20.5 26L26 10"
            stroke="url(#wtsLogoGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="10.5" r="2.5" fill="#22D3EE" />
          <path
            d="M27.5 17.5C29.7 19.3 30.8 22.3 29.8 25.5"
            stroke="#A78BFA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className="font-display text-sm sm:text-base font-bold tracking-wider text-white leading-none">
          WEB TEAM <span className="text-gradient-brand">SERVICES</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
            Digital &amp; AI Studio
          </span>
        )}
      </div>
    </Link>
  );
}
