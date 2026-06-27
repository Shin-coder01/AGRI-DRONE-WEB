import { useState } from "react";

function DronePlaceholder({ name, compact = false }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[inherit] text-center">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(19,138,68,0.08),rgba(255,255,255,0)_42%),repeating-linear-gradient(135deg,rgba(17,24,39,0.04)_0,rgba(17,24,39,0.04)_1px,transparent_1px,transparent_14px)]" />
      <svg className={`relative ${compact ? "h-14 w-14" : "h-20 w-20"} text-green-700/35`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M28 30h8l5 8H23l5-8Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M32 30V18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 18h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M11 18h14M39 18h14M32 38v8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 46h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="11" cy="18" r="4" stroke="currentColor" strokeWidth="3" />
        <circle cx="53" cy="18" r="4" stroke="currentColor" strokeWidth="3" />
      </svg>
      <span className="relative mt-3 max-w-[80%] truncate text-xs font-medium text-gray-500">{name}</span>
      <span className="relative mt-2 rounded-full border border-gray-200 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-gray-500 shadow-sm">
        Visual unavailable
      </span>
    </div>
  );
}

export default function DroneProductImage({
  drone,
  alt,
  className = "h-52",
  rounded = "",
  withBorder = false,
  compact = false,
}) {
  const [failed, setFailed] = useState(!drone?.image);
  const imageFitClass = "w-full h-full object-cover";

  return (
    <div
      className={`h-52 w-full overflow-hidden ${
        withBorder ? "border-b border-gray-100" : ""
      } ${rounded}`}
    >
      {failed ? (
        <DronePlaceholder name={drone?.name} compact={compact} />
      ) : (
        <img
          src={drone.image}
          alt={alt || `${drone.brand} ${drone.name} agriculture drone`}
          className={imageFitClass}
          loading="lazy"
          style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))" }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
