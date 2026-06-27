import { drones } from "../data/drones";
import { getCountryByCode } from "../data/countries";
import { priceOverlapsBudget } from "./price";

const farmSizeTargets = {
  small: 10,
  medium: 16,
  large: 20,
  veryLarge: 40,
};

const budgetRanges = {
  in: {
    low: [0, 800000],
    mid: [800000, 1400000],
    high: [1400000, Infinity],
  },
  us: {
    low: [0, 10000],
    mid: [10000, 15000],
    high: [15000, Infinity],
  },
  au: {
    low: [0, 12000],
    mid: [12000, 18000],
    high: [18000, Infinity],
  },
  uk: {
    low: [0, 8000],
    mid: [8000, 12000],
    high: [12000, Infinity],
  },
  br: {
    low: [0, 45000],
    mid: [45000, 65000],
    high: [65000, Infinity],
  },
};

function getTankLiters(drone) {
  return Number(drone.tank.match(/\d+/)?.[0] || 0);
}

function budgetScore(drone, countryCode, budgetTier) {
  const range = budgetRanges[countryCode]?.[budgetTier];
  if (!range) return 0;
  return priceOverlapsBudget(drone.price, countryCode, range) ? 35 : 0;
}

function sizeScore(drone, farmSize) {
  const tank = getTankLiters(drone);
  const target = farmSizeTargets[farmSize] || 16;
  const distance = Math.abs(tank - target);
  return Math.max(0, 35 - distance * 2);
}

function cropScore(drone, crop) {
  const tank = getTankLiters(drone);

  if (["rice", "sugarcane", "cotton"].includes(crop) && tank >= 16) return 12;
  if (["vegetables", "other"].includes(crop) && tank <= 20) return 12;
  if (crop === "wheat" && tank >= 16) return 12;
  return 5;
}

function formatFarmSize(farmSize) {
  return {
    small: "small farms under 10 acres",
    medium: "medium farms from 10-50 acres",
    large: "large farms from 50-200 acres",
    veryLarge: "very large farms above 200 acres",
  }[farmSize];
}

function formatBudget(countryCode, budgetTier) {
  return {
    in: {
      low: "under ₹8 lakh",
      mid: "within your ₹8-14 lakh budget",
      high: "for budgets above ₹14 lakh",
    },
    us: {
      low: "under $10,000",
      mid: "within your $10,000-$15,000 budget",
      high: "for budgets above $15,000",
    },
    au: {
      low: "under A$12,000",
      mid: "within your A$12,000-A$18,000 budget",
      high: "for budgets above A$18,000",
    },
    uk: {
      low: "under £8,000",
      mid: "within your £8,000-£12,000 budget",
      high: "for budgets above £12,000",
    },
    br: {
      low: "under R$45,000",
      mid: "within your R$45,000-R$65,000 budget",
      high: "for budgets above R$65,000",
    },
  }[countryCode]?.[budgetTier];
}

function cropLabel(crop) {
  return {
    rice: "rice and paddy farming",
    wheat: "wheat and corn farming",
    sugarcane: "sugarcane spraying",
    vegetables: "vegetable crop spraying",
    cotton: "cotton farming",
    other: "mixed crop work",
  }[crop];
}

function makeReasons(drone, answers) {
  const country = getCountryByCode(answers.country);
  return [
    `Perfect fit for ${formatFarmSize(answers.farmSize)}`,
    `${formatBudget(answers.country, answers.budget)}`,
    `${drone.cert} for ${country.name}`,
    `Strong coverage for ${cropLabel(answers.crop)}`,
  ];
}

export function recommendDrone(answers) {
  const countryDrones = drones.filter((drone) => drone.countries.includes(answers.country));
  const ranked = countryDrones
    .map((drone) => {
      const score =
        budgetScore(drone, answers.country, answers.budget) +
        sizeScore(drone, answers.farmSize) +
        cropScore(drone, answers.crop) +
        (drone.featured ? 10 : 0) +
        (drone.rating || 0);

      return { drone, score };
    })
    .sort((a, b) => b.score - a.score);

  const recommendation = ranked[0]?.drone || countryDrones[0] || drones[0];
  const alternatives = ranked
    .filter((item) => item.drone.id !== recommendation.id)
    .slice(0, 2)
    .map((item) => item.drone);

  return {
    recommendation,
    alternatives,
    reasons: makeReasons(recommendation, answers),
  };
}
