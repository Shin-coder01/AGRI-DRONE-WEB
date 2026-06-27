import { useEffect, useState } from "react";

const activeCountryCodes = new Set(["in", "au", "uk", "us", "br"]);

const regionGroups = [
  {
    name: "Asia Pacific",
    countries: [
      { code: "in", name: "India", language: "English" },
      { code: "id", name: "Indonesia", language: "English" },
      { code: "jp", name: "Japan", language: "日本語" },
      { code: "sg", name: "Singapore", language: "English" },
      { code: "kr", name: "South Korea", language: "한국어" },
      { code: "au", name: "Australia", language: "English" },
      { code: "nz", name: "New Zealand", language: "English" },
      { code: "th", name: "Thailand", language: "English" },
    ],
  },
  {
    name: "Europe",
    countries: [
      { code: "uk", name: "United Kingdom", language: "English" },
      { code: "de", name: "Germany", language: "Deutsch" },
      { code: "fr", name: "France", language: "Français" },
      { code: "it", name: "Italy", language: "Italiano" },
      { code: "es", name: "Spain", language: "Español" },
      { code: "nl", name: "Netherlands", language: "English" },
      { code: "se", name: "Sweden", language: "English" },
      { code: "no", name: "Norway", language: "English" },
      { code: "pl", name: "Poland", language: "English" },
      { code: "be", name: "Belgium", language: "English" },
      { code: "ch", name: "Switzerland", language: "Deutsch" },
      { code: "pt", name: "Portugal", language: "English" },
    ],
  },
  {
    name: "North America",
    countries: [
      { code: "us", name: "United States", language: "English" },
      { code: "ca-en", name: "Canada", language: "English" },
      { code: "ca-fr", name: "Canada", language: "Français" },
      { code: "mx", name: "Mexico", language: "Español" },
    ],
  },
  {
    name: "South America",
    countries: [
      { code: "br", name: "Brazil", language: "English" },
      { code: "ar", name: "Argentina", language: "Español" },
      { code: "co", name: "Colombia", language: "Español" },
    ],
  },
  {
    name: "Middle East",
    countries: [
      { code: "ae", name: "UAE", language: "English" },
      { code: "sa", name: "Saudi Arabia", language: "English" },
    ],
  },
  {
    name: "Africa",
    countries: [
      { code: "za", name: "South Africa", language: "English" },
      { code: "ng", name: "Nigeria", language: "English" },
      { code: "ke", name: "Kenya", language: "English" },
    ],
  },
  {
    name: "Other Countries and Regions",
    countries: [{ code: "other", name: "Other Regions", language: "English" }],
  },
];

export default function CountryRegionModal({ selectedCountryCode, detectedCountryCode, isClosing, onSelect, onClose, required = false }) {
  const [entered, setEntered] = useState(false);
  const availableCountries = regionGroups
    .flatMap((region) => region.countries)
    .filter((country) => activeCountryCodes.has(country.code));
  const selectedCountry = availableCountries.find((country) => country.code === selectedCountryCode);
  const detectedCountry = availableCountries.find((country) => country.code === detectedCountryCode) || selectedCountry;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const visible = entered && !isClosing;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6 transition-opacity duration-200 ease-in-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`max-h-[84vh] w-full max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg bg-white shadow-2xl transition-all duration-200 ease-in-out sm:max-w-4xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <div className="border-b border-gray-200 px-4 py-5 sm:px-6">
          <div className="flex items-start gap-3">
            {!required && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-all duration-200 hover:bg-gray-200 hover:text-gray-950 sm:hidden"
              aria-label="Close country selector"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}
            <span className="hidden h-9 w-9 shrink-0 sm:block" aria-hidden="true" />
            <div className="min-w-0 flex-1 text-center">
              <p className="eyebrow">Regional pricing and compliance</p>
              <h2 className="mt-2 text-xl font-semibold text-gray-950 sm:text-2xl">Select your country or region</h2>
            </div>
          {!required && (
            <button
              type="button"
              onClick={onClose}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-all duration-200 hover:bg-gray-200 hover:text-gray-950 sm:inline-flex"
              aria-label="Close country selector"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          </div>
        </div>

        <div className="max-h-[calc(84vh-105px)] overflow-y-auto px-6 pb-6 pt-1">
          {detectedCountry && (
            <div className="mt-5 flex flex-col gap-3 rounded-lg border border-green-100 bg-green-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-green-900">
                Looks like you're in {detectedCountry.name}. Continue with this region or choose another.
              </p>
              <button
                type="button"
                onClick={() => onSelect(detectedCountry.code)}
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-green-700"
              >
                Continue
              </button>
            </div>
          )}
          <section>
            <h3 className="mb-3 mt-6 text-sm font-semibold text-gray-900">Available now</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {availableCountries.map((country) => {
                const active = selectedCountryCode === country.code;

                return (
                  <button
                    key={`available-${country.code}`}
                    type="button"
                    onClick={() => onSelect(country.code)}
                    className={`rounded-lg border px-4 py-3 text-left transition-all duration-200 ${
                      active
                        ? "border-green-600 bg-green-50 ring-2 ring-green-100"
                        : "border-gray-200 bg-white hover:border-green-200 hover:bg-green-50"
                    }`}
                  >
                    <span className="block text-sm font-semibold text-gray-950">{country.name}</span>
                    <span className="mt-1 block text-xs text-gray-500">{country.language}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {regionGroups.map((region) => (
            <section key={region.name}>
              <h3 className="mb-3 mt-7 text-sm font-semibold text-gray-500">{region.name}</h3>
              <div className="grid gap-3 md:grid-cols-3">
                {region.countries.map((country) => {
                  const selectable = activeCountryCodes.has(country.code);
                  const active = selectedCountryCode === country.code;

                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => selectable && onSelect(country.code)}
                      disabled={!selectable}
                      className={`flex min-h-[76px] flex-col items-start justify-between gap-2 rounded-lg border px-4 py-3 text-left transition-colors duration-200 ${
                        selectable
                          ? active
                            ? "cursor-pointer border-green-600 bg-green-50 ring-2 ring-green-100 hover:bg-green-50"
                            : "cursor-pointer border-gray-200 bg-white hover:border-green-200 hover:bg-green-50"
                          : "cursor-not-allowed border-gray-100 bg-gray-50"
                      }`}
                    >
                      <span className={`text-sm font-semibold ${selectable ? "text-gray-950" : "text-gray-400"}`}>{country.name}</span>
                      <span className="flex w-full items-center justify-between gap-2">
                        <span className={`text-xs ${selectable ? "text-gray-400" : "text-gray-300"}`}>{country.language}</span>
                        {!selectable && (
                          <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[11px] font-medium text-gray-500">
                            Coming soon
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
