import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAccessoryLink, getSearchResultCount, searchTabs, smartSearch } from "../utils/search";
import { getCountryByCode } from "../data/countries";

const RECENT_KEY = "recentSearches";

const trendingSearches = [
  { label: "Best agri drone under ₹10 lakh", badge: "Hot" },
  { label: "DJI Agras T40 review", badge: "New" },
  { label: "Govt subsidy Tamil Nadu 2026", badge: "Hot" },
  { label: "Drone battery India price" },
  { label: "IoTechWorld vs Garuda drone", badge: "New" },
];

const popularCategories = [
  "India drones",
  "Batteries",
  "Subsidies",
  "DGCA guide",
  "Budget drones",
];

function SearchIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" />
    </svg>
  );
}

function MicrophoneIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 0 1-14 0M12 18v3M8 21h8" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 5v5l3 2M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 13l1 2.8L9 17l-3 1.2L5 21l-1-2.8L1 17l3-1.2L5 13Z" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M5 3a2 2 0 0 0-2 2v3h5V3H5ZM10 3v5h7V5a2 2 0 0 0-2-2h-5ZM3 10v5a2 2 0 0 0 2 2h3v-7H3ZM10 17h5a2 2 0 0 0 2-2v-5h-7v7Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

function loadRecentSearches() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter(Boolean).slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentSearches(searches) {
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(searches.slice(0, 5)));
  } catch {
    return null;
  }
}

function SectionLabel({ children }) {
  return <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{children}</p>;
}

function Badge({ children, tone = "gray" }) {
  const tones = {
    green: "bg-green-50 text-green-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    pink: "bg-pink-50 text-pink-700",
    red: "bg-red-50 text-red-700",
    gray: "bg-gray-100 text-gray-600",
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
    <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
      <SearchIcon className="h-4 w-4" />
    </span>
  );
}

function ResultRow({ to, iconTone, title, meta, price, badge, badgeTone, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-3 transition-all duration-200 hover:border-gray-200 hover:bg-gray-50"
    >
      <ResultIcon tone={iconTone} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-gray-900">{title}</span>
        <span className="mt-0.5 block truncate text-xs text-gray-500">{meta}</span>
      </span>
      {price && <span className="hidden shrink-0 text-sm font-medium text-green-600 sm:inline">{price}</span>}
      <Badge tone={badgeTone}>{badge}</Badge>
    </Link>
  );
}

function EmptySearchContent({ recentSearches, onRunSearch, onRemoveRecent }) {
  return (
    <div className="grid gap-6">
      <section>
        <SectionLabel>Recent searches</SectionLabel>
        <div className="mt-3 flex flex-wrap gap-2">
          {recentSearches.length > 0 ? (
            recentSearches.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-gray-200 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50"
              >
                <button
                  type="button"
                  onClick={() => onRunSearch(item)}
                  className="inline-flex items-center gap-2 py-2 pl-3 pr-2"
                >
                  <ClockIcon />
                  {item}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  onClick={() => onRemoveRecent(item)}
                  className="py-2 pl-1 pr-3 text-gray-400 hover:text-gray-900"
                >
                  ×
                </button>
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-400">No recent searches yet.</p>
          )}
        </div>
      </section>

      <section>
        <SectionLabel>Trending now</SectionLabel>
        <div className="mt-3 grid gap-1">
          {trendingSearches.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onRunSearch(item.label)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-left transition-all duration-200 hover:bg-gray-50"
            >
              <span className="w-5 text-sm font-semibold text-gray-400">{index + 1}</span>
              <span className="flex-1 text-sm font-medium text-gray-900">{item.label}</span>
              {item.badge && <Badge tone={item.badge === "Hot" ? "red" : "green"}>{item.badge}</Badge>}
            </button>
          ))}
        </div>
      </section>

      <section>
        <SectionLabel>Popular categories</SectionLabel>
        <div className="mt-3 flex flex-wrap gap-2">
          {popularCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onRunSearch(category)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50"
            >
              <CategoryIcon />
              {category}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function ResultSections({ results, activeTab, countryCode, query, onResultClick, limit = 4 }) {
  const country = getCountryByCode(countryCode);
  const visibleGroups = activeTab === "all" ? ["drones", "reviews", "accessories", "guides"] : [activeTab];
  const totalCount = getSearchResultCount(results);

  return (
    <div className="grid gap-5">
      <div className="rounded-lg border border-green-100 bg-green-50 p-4 text-green-950">
        <div className="flex gap-3">
          <SparklesIcon />
          <div>
            <p className="text-sm font-semibold">Best matches for {query}</p>
            <p className="mt-1 text-sm text-green-700">
              Showing drones, reviews, accessories and guides that match {query}, prioritizing results available in {country.name}.
            </p>
          </div>
        </div>
      </div>

      {totalCount === 0 && (
      <div className="rounded-lg border border-dashed border-gray-200 p-6 text-center text-sm text-gray-500">
          No results found.
        </div>
      )}

      {visibleGroups.includes("drones") && results.drones.length > 0 && (
        <section>
          <SectionLabel>Drones</SectionLabel>
          <div className="mt-2 grid gap-1">
            {results.drones.slice(0, limit).map((drone) => (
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
          </div>
        </section>
      )}

      {visibleGroups.includes("reviews") && results.articles.length > 0 && (
        <section>
          <SectionLabel>Reviews</SectionLabel>
          <div className="mt-2 grid gap-1">
            {results.articles.slice(0, limit).map((article) => (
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
          </div>
        </section>
      )}

      {visibleGroups.includes("accessories") && results.accessories.length > 0 && (
        <section>
          <SectionLabel>Accessories</SectionLabel>
          <div className="mt-2 grid gap-1">
            {results.accessories.slice(0, limit).map((accessory) => (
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
          </div>
        </section>
      )}

      {visibleGroups.includes("guides") && results.guides.length > 0 && (
        <section>
          <SectionLabel>Guides</SectionLabel>
          <div className="mt-2 grid gap-1">
            {results.guides.slice(0, limit).map((guide) => (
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
          </div>
        </section>
      )}
    </div>
  );
}

function SearchTabs({ activeTab, onChange }) {
  return (
    <div className="flex gap-4 overflow-x-auto border-b border-gray-200">
      {searchTabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          className={`shrink-0 border-b-2 px-1 pb-2 text-sm font-medium transition-all duration-200 ${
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

function SearchContent({ query, activeTab, setActiveTab, selectedCountryCode, recentSearches, onRunSearch, onRemoveRecent, onResultClick }) {
  const trimmedQuery = query.trim();
  const results = useMemo(
    () => smartSearch(trimmedQuery, selectedCountryCode),
    [selectedCountryCode, trimmedQuery]
  );

  if (!trimmedQuery) {
    return (
      <EmptySearchContent
        recentSearches={recentSearches}
        onRunSearch={onRunSearch}
        onRemoveRecent={onRemoveRecent}
      />
    );
  }

  return (
    <div className="grid gap-5">
      <SearchTabs activeTab={activeTab} onChange={setActiveTab} />
      <ResultSections
        results={results}
        activeTab={activeTab}
        countryCode={selectedCountryCode}
        query={trimmedQuery}
        onResultClick={onResultClick}
      />
      <Link
        to={`/search?q=${encodeURIComponent(trimmedQuery)}`}
        onClick={onResultClick}
        className="rounded-lg border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-50"
      >
        View all results for {trimmedQuery} →
      </Link>
    </div>
  );
}

export default function SearchBar({ selectedCountryCode, mobile = false, compact = false }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [recentSearches, setRecentSearches] = useState([]);
  const [voiceMessage, setVoiceMessage] = useState("");
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setRecentSearches(loadRecentSearches());
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
        inputRef.current?.blur();
        return;
      }

      if (!mobile && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobile]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [mobileOpen]);

  const recordRecentSearch = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    setRecentSearches((current) => {
      const next = [trimmed, ...current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
      saveRecentSearches(next);
      return next;
    });
  };

  const runSearch = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    setQuery(trimmed);
    recordRecentSearch(trimmed);
    setOpen(false);
    setMobileOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const removeRecent = (value) => {
    setRecentSearches((current) => {
      const next = current.filter((item) => item !== value);
      saveRecentSearches(next);
      return next;
    });
  };

  const handleResultClick = () => {
    recordRecentSearch(query);
    setOpen(false);
    setMobileOpen(false);
  };

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage("Voice search not supported in this browser");
      window.setTimeout(() => setVoiceMessage(""), 2200);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setOpen(true);
      if (mobile) {
        setMobileOpen(true);
      }
    };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runSearch(query);
  };

  const input = (
    <form
      onSubmit={handleSubmit}
      onMouseDown={(event) => {
        if (event.target.closest("button")) return;
        setOpen(true);
        inputRef.current?.focus();
      }}
      className="relative w-full"
    >
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <input
        ref={inputRef}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        placeholder="Search drones, reviews, accessories..."
        className="h-10 w-full rounded-lg border border-gray-200 bg-white/90 pl-10 pr-20 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-gray-300 focus:bg-white focus:ring-4 focus:ring-gray-100"
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
        <button
          type="button"
          onClick={startVoiceSearch}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
          aria-label="Start voice search"
        >
          <MicrophoneIcon />
        </button>
        {!mobile && (
          <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-semibold text-gray-400">Ctrl K</span>
        )}
      </div>
      {voiceMessage && (
        <div className="absolute right-0 top-full z-10 mt-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600 shadow-sm">
          {voiceMessage}
        </div>
      )}
    </form>
  );

  if (compact) {
    return (
      <div ref={rootRef}>
        {input}
        <div className="mt-4 max-h-[min(620px,calc(100vh-7rem))] overflow-y-auto">
          <SearchContent
            query={query}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedCountryCode={selectedCountryCode}
            recentSearches={recentSearches}
            onRunSearch={runSearch}
            onRemoveRecent={removeRecent}
            onResultClick={handleResultClick}
          />
        </div>
      </div>
    );
  }

  if (mobile) {
    return (
      <div ref={rootRef}>
        <button
          type="button"
          onClick={() => {
            setMobileOpen(true);
            setOpen(true);
          }}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm"
          aria-label="Open search"
        >
          <SearchIcon />
        </button>

        {mobileOpen && (
          <div className="fixed inset-0 z-[90] bg-white">
            <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-4">
              {input}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-50"
                aria-label="Close search"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="h-[calc(100vh-4rem)] overflow-y-auto px-4 py-5">
              <SearchContent
                query={query}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                selectedCountryCode={selectedCountryCode}
                recentSearches={recentSearches}
                onRunSearch={runSearch}
                onRemoveRecent={removeRecent}
                onResultClick={handleResultClick}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative w-[250px] xl:w-[330px]">
      {input}
      {open && (
        <div className="absolute right-0 top-full z-50 mt-3 max-h-[min(680px,calc(100vh-6rem))] w-[min(720px,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-gray-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
          <SearchContent
            query={query}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedCountryCode={selectedCountryCode}
            recentSearches={recentSearches}
            onRunSearch={runSearch}
            onRemoveRecent={removeRecent}
            onResultClick={handleResultClick}
          />
        </div>
      )}
    </div>
  );
}
