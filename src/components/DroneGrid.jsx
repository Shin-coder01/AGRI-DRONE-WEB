import { Link } from "react-router-dom";
import DroneCard from "./DroneCard";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";

export default function DroneGrid({ countryCode, excludeId, limit, showHeader = true, all = false }) {
  const country = getCountryByCode(countryCode);
  const filteredDrones = drones
    .filter((drone) => (all || drone.countries.includes(countryCode)) && drone.id !== excludeId)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name));
  const visibleDrones = typeof limit === "number" ? filteredDrones.slice(0, limit) : filteredDrones;

  return (
    <div>
      {showHeader && (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Top picks</p>
            <h2 className="section-title mt-2">Best drones in {country.name}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Shortlisted by availability, certification, farm use case, and estimated dealer pricing.
            </p>
          </div>
          <Link to="/reviews" className="btn-secondary">
            View all <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}

      {visibleDrones.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDrones.map((drone) => (
            <DroneCard key={drone.id} drone={drone} countryCode={countryCode} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          No drones found.
        </div>
      )}
    </div>
  );
}
