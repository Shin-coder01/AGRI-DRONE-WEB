import { Link } from "react-router-dom";

function LogoMark({ compact = false }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-gray-950 text-white shadow-[0_10px_24px_rgba(15,23,42,0.18)] ${
        compact ? "h-9 w-9" : "h-10 w-10"
      }`}
      aria-hidden="true"
    >
      <svg className={compact ? "h-6 w-6" : "h-7 w-7"} viewBox="0 0 32 32" fill="none">
        <path
          d="M16 10.2v11.6M10.2 16h11.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="2.8" fill="#22c55e" />
        <circle cx="8.6" cy="8.6" r="3.1" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="23.4" cy="8.6" r="3.1" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="8.6" cy="23.4" r="3.1" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="23.4" cy="23.4" r="3.1" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M18.7 18.4c3.4.2 5.3 1.2 6.7 3.5-3.7.5-6.2-.5-7.7-2.8"
          fill="#22c55e"
        />
      </svg>
    </span>
  );
}

export default function BrandLogo({ compact = false, className = "" }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 font-bold text-gray-950 ${className}`}
      aria-label="AgriDroneWorld home"
    >
      <LogoMark compact={compact} />
      <span className="leading-none">
        <span className="block text-[1.05rem] tracking-normal sm:text-xl">AgriDrone</span>
        <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-green-700">World</span>
      </span>
    </Link>
  );
}
