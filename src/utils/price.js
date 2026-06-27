const currencyThresholds = {
  INR: 1000000,
  USD: 10000,
  AUD: 12000,
  GBP: 8000,
  BRL: 45000,
};

const countryCurrencies = {
  in: "INR",
  us: "USD",
  au: "AUD",
  uk: "GBP",
  br: "BRL",
};

export function getCurrencyCode(value, countryCode) {
  const price = String(value || "");

  if (price.includes("₹")) return "INR";
  if (price.includes("A$")) return "AUD";
  if (price.includes("£")) return "GBP";
  if (price.includes("R$")) return "BRL";
  if (price.includes("$")) return "USD";
  return countryCurrencies[countryCode];
}

export function parsePriceRange(value, countryCode) {
  const price = String(value || "");
  const multiplier = price.toLowerCase().includes("lakh") ? 100000 : 1;
  const numbers = [...price.matchAll(/\d[\d,]*(?:\.\d+)?/g)]
    .map((match) => Number(match[0].replace(/,/g, "")) * multiplier)
    .filter((number) => Number.isFinite(number) && number > 0);

  if (!numbers.length) {
    return {
      currency: getCurrencyCode(price, countryCode),
      min: 0,
      max: 0,
    };
  }

  return {
    currency: getCurrencyCode(price, countryCode),
    min: Math.min(...numbers),
    max: Math.max(...numbers),
  };
}

export function getPriceBucket(value, countryCode) {
  const range = parsePriceRange(value, countryCode);
  const threshold = currencyThresholds[range.currency];

  if (!threshold || !range.min) return "premium";
  return range.min <= threshold ? "budget" : "premium";
}

export function priceOverlapsBudget(value, countryCode, [min, max]) {
  const range = parsePriceRange(value, countryCode);

  if (!range.min && !range.max) return false;
  return range.min <= max && min <= range.max;
}

export function getPriceIntent(query, countryCode) {
  const normalized = String(query || "").toLowerCase();
  const match = normalized.match(/(?:under|below|less than|upto|up to|within)\s*(?:₹|rs\.?|inr|\$|a\$|£|r\$)?\s*(\d[\d,]*(?:\.\d+)?)\s*(lakh|lakhs|k)?/);

  if (!match) return null;

  const rawNumber = Number(match[1].replace(/,/g, ""));
  const unit = match[2];
  const multiplier = unit?.startsWith("lakh") ? 100000 : unit === "k" ? 1000 : 1;
  const amount = rawNumber * multiplier;

  if (!Number.isFinite(amount) || amount <= 0) return null;

  return {
    countryCode,
    max: amount,
  };
}
