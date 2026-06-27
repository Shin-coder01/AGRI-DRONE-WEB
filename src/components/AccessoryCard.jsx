import { Link } from "react-router-dom";
import { accessoryCategories } from "../data/accessories";
import { countries } from "../data/countries";
import { drones } from "../data/drones";

const categoryLabels = Object.fromEntries(
  accessoryCategories
    .filter((category) => category.value !== "all")
    .map((category) => [category.value, category.label])
);

const droneById = Object.fromEntries(drones.map((drone) => [drone.id, drone]));
const countryByCode = Object.fromEntries(countries.map((country) => [country.code, country]));

function AccessoryPlaceholder({ category }) {
  return (
    <div className="relative flex h-40 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-amber-50 text-center">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(17,24,39,0.04)_0,rgba(17,24,39,0.04)_1px,transparent_1px,transparent_14px)]" />
      <svg className="relative h-12 w-12 text-amber-700/45" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M18 42h28l6-20H12l6 20Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M24 22v-6h16v6M24 42v6h16v-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 30h24M18 36h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="relative mt-2 rounded-full border border-amber-100 bg-white/90 px-2.5 py-1 text-xs font-medium text-amber-800">
        {categoryLabels[category] || "Accessory"}
      </span>
    </div>
  );
}

function AccessoryImage({ src, alt, category }) {
  if (!src) {
    return <AccessoryPlaceholder category={category} />;
  }

  return (
    <div className="h-40 w-full overflow-hidden bg-gray-100">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center"
        loading="lazy"
      />
    </div>
  );
}

export default function AccessoryCard({ accessory, countryCode }) {
  const listing = accessory.countries[countryCode];
  const hasBuyLink = Boolean(listing?.link && listing.link !== "#");
  const compatibleDrones = accessory.compatibleWith
    .map((id) => droneById[id]?.name)
    .filter(Boolean);
  const visibleDrones = compatibleDrones.slice(0, 3);
  const extraDroneCount = compatibleDrones.length - visibleDrones.length;
  const availableCountries = Object.keys(accessory.countries)
    .map((code) => countryByCode[code])
    .filter(Boolean);

  return (
    <article data-reveal className="panel card-hover flex h-full flex-col overflow-hidden">
      <AccessoryImage src={accessory.image} alt={accessory.name} category={accessory.category} />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="status-pill bg-amber-50 text-amber-800">
            {categoryLabels[accessory.category] || "Accessory"}
          </span>
          <span className="shrink-0 rounded-full bg-gray-50 px-2 py-1 text-sm" aria-label={`Available in ${availableCountries.map((country) => country.name).join(", ")}`}>
            {availableCountries.map((country) => country.flag).join(" ")}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold leading-6 text-gray-950">{accessory.name}</h3>

        <div className="mt-4 grid gap-3 text-sm">
          <div className="rounded-lg bg-gray-50 px-3 py-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Compatible drones</p>
            <p className="mt-1 leading-6 text-gray-600">
              {visibleDrones.join(", ")}
              {extraDroneCount > 0 ? ` +${extraDroneCount} more` : ""}
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 px-3 py-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Price range</p>
            <p className="mt-1 text-lg font-semibold text-green-700">{listing?.price || "Not available"}</p>
          </div>
        </div>

        {hasBuyLink ? (
          <a
            href={listing.link}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-auto w-full"
          >
            Buy on Amazon
          </a>
        ) : (
          <Link
            to="/contact"
            className="btn-primary mt-auto w-full"
          >
            Request quote
          </Link>
        )}
      </div>
    </article>
  );
}
