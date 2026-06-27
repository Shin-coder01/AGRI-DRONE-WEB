import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { countries, getCountryByCode } from "../data/countries";
import {
  filterResultsByCountry,
  filterResultsByType,
  getAccessoryLink,
  getSearchResultCount,
  searchTabs,
  smartSearch,
} from "../utils/search";
import { getPriceBucket } from "../utils/price";

const RECENT_KEY = "recentSearches";

function recordRecentSearch(value) {
  const trimmed = value.trim();
  if (!trimmed) return;

  try {
    const recent = JSON.parse(window.localStorage.getItem(RECENT_KEY) || "[]");
    const current = Array.isArray(recent) ? recent : [];
    const next = [trimmed, ...current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    return null;
  }
}

function SearchIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" />
    </svg>
  );
}

function SectionLabel({ children }) {
  return <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{children}</p>;
}

function Badge({ children, tone }) {
  const tones = {
    green: "bg-green-50 text-green-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    pink: "bg-pink-50 text-pink-700",
  };

  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

function ResultIcon({ tone }) {
  const tones = {
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    pink: "bg-pink-50 text-pink-600",
  };

  return (
    <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
      <SearchIcon />
    </span>
  );
}

function ResultRow({ to, iconTone, title, meta, price, badge, badgeTone, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="panel card-hover flex items-center gap-4 p-4"
    >
      <ResultIcon tone={iconTone} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-gray-900">{title}</span>
        <span className="mt-1 block truncate text-sm text-gray-500">{meta}</span>
      </span>
      {price && <span className="hidden shrink-0 text-sm font-medium text-green-600 sm:inline">{price}</span>}
      <Badge tone={badgeTone}>{badge}</Badge>
    </Link>
  );
}

function filterByPrice(results, priceRange, countryCode) {
  if (priceRange === "all") return results;

  return {
    drones: results.drones.filter((drone) => getPriceBucket(drone.price, countryCode) === priceRange),
    accessories: results.accessories.filter((accessory) => getPriceBucket(accessory.countries[countryCode]?.price, countryCode) === priceRange),
    articles: [],
    guides: [],
  };
}

function ResultsSection({ title, children }) {
  return (
    <section>
      <SectionLabel>{title}</SectionLabel>
      <div className="mt-3 grid gap-3">{children}</div>
    </section>
  );
}

function SearchTabs({ activeTab, onChange }) {
  return (
    <div className="flex gap-5 overflow-x-auto border-b border-gray-200">
      {searchTabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          className={`shrink-0 border-b-2 px-1 pb-3 text-sm font-medium transition-all duration-200 ${
            activeTab === tab.value
              ? "border-green-600 text-green-600"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

function SearchResults({ results, activeTab, countryCode, onResultClick }) {
  const groups = activeTab === "all" ? ["drones", "reviews", "accessories", "guides"] : [activeTab];
  const count = getSearchResultCount(results);

  if (count === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
        No results found.
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      {groups.includes("drones") && results.drones.length > 0 && (
        <ResultsSection title="Drones">
          {results.drones.map((drone) => (
            <ResultRow
              key={drone.id}
              to={`/review/${drone.id}`}
              iconTone="green"
              title={`${drone.brand} ${drone.name}`}
              meta={`${drone.tank} · ${drone.bestFor} · ${drone.cert}`}
              price={drone.price}
              badge="Drone"
              badgeTone="green"
              onClick={onResultClick}
            />
          ))}
        </ResultsSection>
      )}

      {groups.includes("reviews") && results.articles.length > 0 && (
        <ResultsSection title="Reviews">
          {results.articles.map((article) => (
            <ResultRow
              key={article.id}
              to={article.link}
              iconTone="blue"
              title={article.title}
              meta={`${article.tag} · ${article.readTime}`}
              badge="Review"
              badgeTone="blue"
              onClick={onResultClick}
            />
          ))}
        </ResultsSection>
      )}

      {groups.includes("accessories") && results.accessories.length > 0 && (
        <ResultsSection title="Accessories">
          {results.accessories.map((accessory) => (
            <ResultRow
              key={accessory.id}
              to={getAccessoryLink(accessory)}
              iconTone="amber"
              title={accessory.name}
              meta={accessory.category}
              price={accessory.countries[countryCode]?.price}
              badge="Accessory"
              badgeTone="amber"
              onClick={onResultClick}
            />
          ))}
        </ResultsSection>
      )}

      {groups.includes("guides") && results.guides.length > 0 && (
        <ResultsSection title="Guides">
          {results.guides.map((guide) => (
            <ResultRow
              key={guide.id}
              to={guide.link}
              iconTone="pink"
              title={guide.title}
              meta={guide.tag}
              badge="Guide"
              badgeTone="pink"
              onClick={onResultClick}
            />
          ))}
        </ResultsSection>
      )}
    </div>
  );
}

export default function SearchPage({ selectedCountryCode }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeTab, setActiveTab] = useState("all");
  const [countryFilter, setCountryFilter] = useState(selectedCountryCode);
  const [priceRange, setPriceRange] = useState("all");
  const selectedCountry = getCountryByCode(selectedCountryCode);
  const listingCountryCode = countryFilter === "all" ? selectedCountryCode : countryFilter;

  useEffect(() => {
    setCountryFilter(selectedCountryCode);
  }, [selectedCountryCode]);

  const filteredResults = useMemo(() => {
    const baseResults = smartSearch(query, selectedCountryCode);
    const byCountry = filterResultsByCountry(baseResults, countryFilter);
    const byType = filterResultsByType(byCountry, activeTab);
    return filterByPrice(byType, priceRange, listingCountryCode);
  }, [activeTab, countryFilter, listingCountryCode, priceRange, query, selectedCountryCode]);

  const resultCount = getSearchResultCount(filteredResults);
  const handleResultClick = () => recordRecentSearch(query);

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Search</p>
          <h1 className="hero-title mt-3 text-gray-950">Search results</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            {resultCount} results for {query || "your search"} in {selectedCountry.name}
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container grid gap-8 py-10 lg:grid-cols-[280px_1fr]">
          <aside className="panel h-fit p-5 lg:sticky lg:top-24">
            <h2 className="eyebrow text-gray-500">Filters</h2>
            <div className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Type
                <select
                  value={activeTab}
                  onChange={(event) => setActiveTab(event.target.value)}
                  className="input-surface py-2"
                >
                  {searchTabs.map((tab) => (
                    <option key={tab.value} value={tab.value}>{tab.label}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Country
                <select
                  value={countryFilter}
                  onChange={(event) => setCountryFilter(event.target.value)}
                  className="input-surface py-2"
                >
                  <option value="all">All countries</option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Price range
                <select
                  value={priceRange}
                  onChange={(event) => setPriceRange(event.target.value)}
                  className="input-surface py-2"
                >
                  <option value="all">All prices</option>
                  <option value="budget">Budget</option>
                  <option value="premium">Premium</option>
                </select>
              </label>
            </div>
          </aside>

          <div>
            <SearchTabs activeTab={activeTab} onChange={setActiveTab} />
            <div className="mt-8">
              <SearchResults
                results={filteredResults}
                activeTab={activeTab}
                countryCode={listingCountryCode}
                onResultClick={handleResultClick}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
