import { accessories as allAccessories } from "../data/accessories";
import { countries, getCountryByCode } from "../data/countries";
import { drones as allDrones } from "../data/drones";
import { getPriceIntent, parsePriceRange } from "./price";

export const searchTabs = [
  { value: "all", label: "All" },
  { value: "drones", label: "Drones" },
  { value: "reviews", label: "Reviews" },
  { value: "accessories", label: "Accessories" },
  { value: "guides", label: "Guides" },
];

export const allArticles = [
  {
    id: "best-agri-drone-india-2026",
    title: "Best agriculture drone in India 2026",
    tag: "India drones",
    readTime: "6 min read",
    link: "/reviews",
  },
  {
    id: "dji-agras-t40-review",
    title: "DJI Agras T40 review",
    tag: "DJI",
    readTime: "8 min read",
    link: "/review/dji-agras-t40",
  },
  {
    id: "iotechworld-vs-garuda",
    title: "IoTechWorld vs Garuda drone comparison",
    tag: "Comparison",
    readTime: "7 min read",
    link: "/compare",
  },
  {
    id: "budget-agri-drones",
    title: "Best budget agriculture drones under ₹10 lakh",
    tag: "Budget drones",
    readTime: "5 min read",
    link: "/reviews?tier=budget",
  },
  {
    id: "drone-battery-india-price",
    title: "Drone battery India price guide",
    tag: "Batteries",
    readTime: "4 min read",
    link: "/accessories?category=battery",
  },
  {
    id: "tamil-nadu-subsidy-2026",
    title: "Govt subsidy Tamil Nadu 2026",
    tag: "Subsidies",
    readTime: "5 min read",
    link: "/subsidies",
  },
];

export const allGuides = [
  {
    id: "buying-guide",
    title: "Agriculture drone buying guide",
    tag: "Buying guide",
    link: "/buying-guide",
  },
  {
    id: "drone-laws",
    title: "Drone laws by country",
    tag: "Drone laws",
    link: "/laws",
  },
  {
    id: "subsidy-guide",
    title: "Subsidy guide",
    tag: "Subsidies",
    link: "/subsidies",
  },
  {
    id: "dgca-guide",
    title: "DGCA guide for agriculture drones",
    tag: "DGCA",
    link: "/laws",
  },
  {
    id: "accessories-guide",
    title: "Agriculture drone accessories guide",
    tag: "Accessories",
    link: "/accessories",
  },
];

const categoryQueryValues = {
  battery: "battery",
  nozzle: "nozzles",
  propeller: "propellers",
  controller: "controllers",
  case: "cases",
  kit: "kits",
};

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .trim();
}

const stopWords = new Set([
  "a",
  "an",
  "and",
  "agri",
  "agriculture",
  "best",
  "below",
  "buy",
  "drone",
  "drones",
  "for",
  "in",
  "less",
  "of",
  "price",
  "prices",
  "review",
  "reviews",
  "than",
  "the",
  "to",
  "under",
  "up",
  "upto",
  "with",
  "within",
]);

function tokenize(value) {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter((term) => term && !stopWords.has(term) && !/^\d/.test(term));
}

function getQueryTerms(query) {
  const aliases = {
    barley: "wheat",
    batteries: "battery",
    budget: "affordable",
    nozzles: "nozzle",
    paddy: "rice",
    propellers: "propeller",
    rice: "paddy",
    spraying: "sprayer",
    sprayer: "spraying",
    controllers: "controller",
    cases: "case",
    kits: "kit",
    tn: "tamil nadu",
  };

  const terms = tokenize(query).flatMap((term) => [term, ...(aliases[term] ? tokenize(aliases[term]) : [])]);
  return [...new Set(terms)];
}

function getSearchText(fields) {
  return normalize(fields.filter(Boolean).join(" "));
}

function scoreText(fields, query, queryTerms) {
  const text = getSearchText(fields);
  const phraseScore = query.length > 2 && text.includes(query) ? 20 : 0;

  if (!queryTerms.length) return phraseScore;

  const matchedTerms = queryTerms.filter((term) => text.includes(term));
  if (!matchedTerms.length) return 0;

  const allTermsBonus = matchedTerms.length === queryTerms.length ? 12 : 0;
  return phraseScore + matchedTerms.length * 10 + allTermsBonus;
}

function priceMatchesIntent(value, countryCode, priceIntent) {
  if (!priceIntent) return true;

  const range = parsePriceRange(value, countryCode);
  return Boolean(range.min && range.min <= priceIntent.max);
}

function getDroneCountryNames(drone) {
  return drone.countries.map((code) => getCountryByCode(code).name).join(" ");
}

function getCompatibleDroneNames(accessory) {
  return accessory.compatibleWith
    .map((id) => allDrones.find((drone) => drone.id === id)?.name || id)
    .join(" ");
}

export function getAccessoryLink(accessory) {
  return `/accessories?category=${categoryQueryValues[accessory.category] || accessory.category}`;
}

export function getSearchResultCount(results) {
  return results.drones.length + results.articles.length + results.accessories.length + results.guides.length;
}

export function smartSearch(query, country) {
  const q = normalize(query);
  const queryTerms = getQueryTerms(q);
  const priceIntent = getPriceIntent(q, country);

  if (!q) {
    return { drones: [], accessories: [], articles: [], guides: [] };
  }

  const drones = allDrones
    .map((drone) => {
      const textScore = scoreText(
        [
          drone.brand,
          drone.name,
          drone.tank,
          drone.bestFor,
          drone.cert,
          drone.price,
          drone.tags?.join(" "),
          getDroneCountryNames(drone),
        ],
        q,
        queryTerms
      );
      const priceScore = priceIntent && priceMatchesIntent(drone.price, country, priceIntent) ? 12 : 0;
      const countryScore = drone.countries.includes(country) ? 6 : 0;

      return { drone, score: textScore + priceScore + countryScore };
    })
    .filter(({ drone, score }) => {
      if (priceIntent && !priceMatchesIntent(drone.price, country, priceIntent)) return false;
      return score > 0 || Boolean(priceIntent);
    })
    .sort((a, b) => b.score - a.score || a.drone.name.localeCompare(b.drone.name))
    .map(({ drone }) => drone);

  const accessories = allAccessories
    .map((accessory) => {
      const price = accessory.countries[country]?.price || Object.values(accessory.countries)[0]?.price;
      const textScore = scoreText(
        [
          accessory.name,
          accessory.category,
          price,
          getCompatibleDroneNames(accessory),
          accessory.compatibleWith.join(" "),
        ],
        q,
        queryTerms
      );
      const priceScore = priceIntent && priceMatchesIntent(price, country, priceIntent) ? 8 : 0;

      return { accessory, score: textScore + priceScore };
    })
    .filter(({ accessory, score }) => {
      const price = accessory.countries[country]?.price || Object.values(accessory.countries)[0]?.price;
      if (priceIntent && !priceMatchesIntent(price, country, priceIntent)) return false;
      return score > 0;
    })
    .sort((a, b) => b.score - a.score || a.accessory.name.localeCompare(b.accessory.name))
    .map(({ accessory }) => accessory);

  const articles = allArticles
    .map((article) => ({
      article,
      score: scoreText([article.title, article.tag, article.readTime], q, queryTerms),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title))
    .map(({ article }) => article);

  const guides = allGuides
    .map((guide) => ({
      guide,
      score: scoreText([guide.title, guide.tag], q, queryTerms),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.guide.title.localeCompare(b.guide.title))
    .map(({ guide }) => guide);

  return { drones, accessories, articles, guides };
}

export function filterResultsByCountry(results, countryCode) {
  if (!countryCode || countryCode === "all") return results;

  return {
    drones: results.drones.filter((drone) => drone.countries.includes(countryCode)),
    accessories: results.accessories.filter((accessory) => Boolean(accessory.countries[countryCode])),
    articles: results.articles,
    guides: results.guides,
  };
}

export function filterResultsByType(results, type) {
  if (!type || type === "all") return results;

  return {
    drones: type === "drones" ? results.drones : [],
    accessories: type === "accessories" ? results.accessories : [],
    articles: type === "reviews" ? results.articles : [],
    guides: type === "guides" ? results.guides : [],
  };
}

export function getCountriesForSearch() {
  return countries;
}
