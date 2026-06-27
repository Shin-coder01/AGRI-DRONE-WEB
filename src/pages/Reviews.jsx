import { Link, useSearchParams } from "react-router-dom";
import DroneCard from "../components/DroneCard";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";
import { getPriceBucket } from "../utils/price";

export default function Reviews({ selectedCountryCode }) {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");
  const tier = searchParams.get("tier");
  const featured = searchParams.get("featured") === "true";
  const country = getCountryByCode(selectedCountryCode);
  const quickFilters = [
    { label: "All", to: "/reviews", active: !tier && !featured && !sort },
    { label: "Featured", to: "/reviews?featured=true", active: featured },
    { label: "Budget", to: "/reviews?tier=budget", active: tier === "budget" },
    { label: "Premium", to: "/reviews?tier=premium", active: tier === "premium" },
    { label: "Latest", to: "/reviews?sort=latest", active: sort === "latest" },
    { label: "Top rated", to: "/reviews?sort=rating", active: sort === "rating" },
  ];

  const filteredDrones = drones
    .filter((drone) => drone.countries.includes(selectedCountryCode))
    .filter((drone) => !tier || getPriceBucket(drone.price, selectedCountryCode) === tier)
    .filter((drone) => !featured || drone.featured === true)
    .sort((a, b) => {
      if (sort === "latest") return (b.addedAt || "").localeCompare(a.addedAt || "");
      if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
      return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
    });

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Review catalog</p>
          <h1 className="hero-title mt-3 text-gray-950">All drone reviews</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            Browse agriculture drone reviews available in {country.name} by price tier, certification, tank size, and coverage.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container py-14">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Available in {country.name}</p>
              <h2 className="section-title mt-2">
              {filteredDrones.length} reviews available in {country.name}
              </h2>
            </div>
            <div className="flex gap-2 overflow-x-auto rounded-lg border border-gray-200 bg-gray-50 p-1">
              {quickFilters.map((filter) => (
                <Link
                  key={filter.label}
                  to={filter.to}
                  className={`shrink-0 rounded-md px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                    filter.active ? "bg-white text-green-800 shadow-sm" : "text-gray-600 hover:text-gray-950"
                  }`}
                >
                  {filter.label}
                </Link>
              ))}
            </div>
          </div>
          {filteredDrones.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDrones.map((drone) => (
                <DroneCard key={drone.id} drone={drone} countryCode={selectedCountryCode} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
              No drones found.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
