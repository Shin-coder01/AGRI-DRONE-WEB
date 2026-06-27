import { Link } from "react-router-dom";
import DroneProductImage from "./DroneProductImage";
import { getDroneAffiliateLink } from "../data/drones";

export default function DroneCard({ drone, countryCode }) {
  const buyLink = getDroneAffiliateLink(drone, countryCode);
  const hasBuyLink = buyLink !== "#";
  const visibleTags = (drone.tags || []).slice(0, 3);
  const specs = [
    ["Tank", drone.tank],
    ["Coverage", drone.coverage],
    ["Certification", drone.cert],
  ];

  return (
    <article
      data-reveal
      className={`panel card-hover group relative flex h-full flex-col overflow-hidden ${
        drone.featured === true ? "ring-1 ring-gray-950/90" : ""
      }`}
    >
      <div className="relative">
        <DroneProductImage drone={drone} className="h-48" withBorder />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {drone.featured === true && (
            <span className="status-pill bg-gray-950 text-white shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Recommended
            </span>
          )}
          <span className="status-pill border border-white/70 bg-white/90 text-gray-700 shadow-sm backdrop-blur">
            {hasBuyLink ? "Dealer link" : "Dealer pending"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-[11px]">{drone.brand}</p>
            <h3 className="mt-1 line-clamp-2 text-base font-semibold leading-6 text-gray-950">{drone.name}</h3>
          </div>
          <p className="shrink-0 rounded-lg bg-gray-950 px-2.5 py-1 text-right text-xs font-semibold text-white">
            {drone.tank}
          </p>
        </div>

        <dl className="mt-4 grid gap-2 text-sm">
          {specs.map(([label, value]) => (
            <div key={label} className="spec-rail grid grid-cols-[86px_1fr] items-start gap-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">{label}</dt>
              <dd className="min-w-0 text-right text-sm font-semibold leading-5 text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>

        {visibleTags.length > 0 && (
          <div className="mt-4 flex min-h-7 flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <span key={tag} className="chip bg-gray-50">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-gray-100 pt-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">Estimated price</p>
              <p className="mt-1 text-lg font-semibold text-gray-950">{drone.price}</p>
            </div>
            <p className="max-w-28 text-right text-xs leading-5 text-gray-400">Dealer range, not final quote</p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              to={`/review/${drone.id}`}
              className="btn-secondary min-h-10 px-3 py-2"
            >
              Review
            </Link>
            {hasBuyLink ? (
              <a
                href={buyLink}
                target="_blank"
                rel="noreferrer"
                className="btn-primary min-h-10 px-3 py-2"
              >
                Buy now
              </a>
            ) : (
              <Link
                to="/contact"
                className="btn-primary min-h-10 px-3 py-2"
              >
                Find dealer
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
