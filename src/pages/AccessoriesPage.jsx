import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import AccessoryCard from "../components/AccessoryCard";
import { accessories, accessoryCategories } from "../data/accessories";
import { getCountryByCode } from "../data/countries";

const categoryAliases = {
  all: "all",
  battery: "battery",
  batteries: "battery",
  nozzle: "nozzle",
  nozzles: "nozzle",
  propeller: "propeller",
  propellers: "propeller",
  controller: "controller",
  controllers: "controller",
  case: "case",
  cases: "case",
  kit: "kit",
  kits: "kit",
};

const categoryQueryValues = {
  battery: "battery",
  nozzle: "nozzles",
  propeller: "propellers",
  controller: "controllers",
  case: "cases",
  kit: "kits",
};

export default function AccessoriesPage({ selectedCountryCode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category")?.toLowerCase();
  const selectedCategory = categoryAliases[categoryParam] || "all";
  const country = getCountryByCode(selectedCountryCode);

  const filteredAccessories = useMemo(
    () =>
      accessories.filter((accessory) => {
        const matchesCountry = Boolean(accessory.countries[selectedCountryCode]);
        const matchesCategory = selectedCategory === "all" || accessory.category === selectedCategory;
        return matchesCountry && matchesCategory;
      }),
    [selectedCategory, selectedCountryCode]
  );

  const selectCategory = (categoryValue) => {
    const nextParams = new URLSearchParams(searchParams);

    if (categoryValue === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", categoryQueryValues[categoryValue] || categoryValue);
    }

    setSearchParams(nextParams);
  };

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Parts and maintenance</p>
          <h1 className="hero-title mt-3 text-gray-950">Agriculture drone accessories</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            Spare parts, batteries, nozzles, cases, and service kits with country-specific price ranges.
          </p>
          <p className="mt-5 text-sm font-semibold text-green-700">
            Showing {country.flag} {country.name} prices
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container pb-14">
          <div className="flex gap-2 overflow-x-auto rounded-lg border border-gray-200 bg-gray-50 p-1">
            {accessoryCategories.map((category) => {
              const selected = selectedCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => selectCategory(category.value)}
                  className={`shrink-0 rounded-md px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    selected
                      ? "bg-white text-green-800 shadow-sm"
                      : "text-gray-600 hover:text-gray-950"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {filteredAccessories.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAccessories.map((accessory) => (
                <AccessoryCard key={accessory.id} accessory={accessory} countryCode={selectedCountryCode} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
              No accessories found for {country.name}.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
