import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DroneCard from "../components/DroneCard";
import DroneProductImage from "../components/DroneProductImage";
import { getCountryByCode } from "../data/countries";
import { getDroneAffiliateLink } from "../data/drones";
import { recommendDrone } from "../utils/droneRecommender";

const questions = [
  {
    key: "farmSize",
    title: "How big is your farm?",
    options: [
      { value: "small", label: "Small", description: "under 10 acres" },
      { value: "medium", label: "Medium", description: "10 to 50 acres" },
      { value: "large", label: "Large", description: "50 to 200 acres" },
      { value: "veryLarge", label: "Very large", description: "200+ acres" },
    ],
  },
  {
    key: "budget",
    title: "What is your budget?",
    options: [],
  },
  {
    key: "crop",
    title: "What crop do you grow?",
    options: [
      { value: "rice", label: "Rice / Paddy" },
      { value: "wheat", label: "Wheat / Corn" },
      { value: "sugarcane", label: "Sugarcane" },
      { value: "vegetables", label: "Vegetables" },
      { value: "cotton", label: "Cotton" },
      { value: "other", label: "Other" },
    ],
  },
];

const budgetOptions = {
  in: [
    { value: "low", label: "Under ₹8 lakh" },
    { value: "mid", label: "₹8 to ₹14 lakh" },
    { value: "high", label: "Above ₹14 lakh" },
  ],
  us: [
    { value: "low", label: "Under $10,000" },
    { value: "mid", label: "$10,000 to $15,000" },
    { value: "high", label: "Above $15,000" },
  ],
  au: [
    { value: "low", label: "Under A$12,000" },
    { value: "mid", label: "A$12,000 to A$18,000" },
    { value: "high", label: "Above A$18,000" },
  ],
  uk: [
    { value: "low", label: "Under £8,000" },
    { value: "mid", label: "£8,000 to £12,000" },
    { value: "high", label: "Above £12,000" },
  ],
  br: [
    { value: "low", label: "Under R$45,000" },
    { value: "mid", label: "R$45,000 to R$65,000" },
    { value: "high", label: "Above R$65,000" },
  ],
};

const loadingMessages = [
  "Analysing your farm size...",
  "Checking available drones...",
  "Calculating best coverage...",
  "Finding best value for budget...",
];

export default function FindMyDrone({ selectedCountryCode }) {
  const [mode, setMode] = useState("landing");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ country: selectedCountryCode });
  const [messageIndex, setMessageIndex] = useState(0);
  const selectedCountry = getCountryByCode(selectedCountryCode);

  const result = useMemo(() => {
    if (!answers.country || !answers.farmSize || !answers.budget || !answers.crop) return null;
    return recommendDrone(answers);
  }, [answers]);

  useEffect(() => {
    setAnswers((current) => ({ ...current, country: selectedCountryCode, budget: undefined }));
  }, [selectedCountryCode]);

  useEffect(() => {
    if (mode !== "loading") return undefined;

    const interval = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % loadingMessages.length);
    }, 650);
    const timeout = window.setTimeout(() => {
      setMode("result");
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [mode]);

  const currentQuestion = questions[step];
  const options = currentQuestion?.key === "budget" ? budgetOptions[selectedCountryCode] : currentQuestion?.options;
  const progress = ((step + 1) / questions.length) * 100;

  const restart = () => {
    setMode("landing");
    setStep(0);
    setAnswers({ country: selectedCountryCode });
    setMessageIndex(0);
  };

  const selectAnswer = (value) => {
    const nextAnswers = { ...answers, [currentQuestion.key]: value };
    setAnswers(nextAnswers);

    if (step === questions.length - 1) {
      setMode("loading");
      setMessageIndex(0);
      return;
    }

    setStep((current) => current + 1);
  };

  if (mode === "landing") {
    return (
      <section className="page-band-muted">
        <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Smart drone finder</p>
          <h1 className="hero-title mt-4 text-gray-950">Find your best-fit agriculture drone</h1>
          <p className="body-copy mt-5 max-w-xl">
            Answer 3 quick questions for {selectedCountry.name} and get a practical recommendation based on farm size, budget, and crop.
          </p>
          <button
            type="button"
            onClick={() => setMode("questions")}
            className="btn-primary mt-8 px-8 py-4 text-base"
          >
            Start
          </button>
          <p className="mt-4 text-sm text-gray-400">Takes less than 1 minute</p>
        </div>
      </section>
    );
  }

  if (mode === "loading") {
    return (
      <section className="page-band-muted">
        <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />
          <h1 className="mt-8 text-2xl font-semibold text-gray-950">Finding your best match</h1>
          <p className="mt-3 text-sm text-gray-500">{loadingMessages[messageIndex]}</p>
        </div>
      </section>
    );
  }

  if (mode === "result" && result) {
    const { recommendation, alternatives, reasons } = result;
    const country = getCountryByCode(answers.country);
    const buyLink = getDroneAffiliateLink(recommendation, answers.country);
    const hasBuyLink = buyLink !== "#";

    return (
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="panel-strong p-5 sm:p-6">
            <span className="status-pill bg-green-50 text-green-800">
              Recommended match
            </span>
            <p className="mt-5 text-sm text-gray-500">Based on your answers, we recommend:</p>
            <div className="mt-5 grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <DroneProductImage drone={recommendation} className="h-52" rounded="rounded-lg" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-green-600">{recommendation.brand}</p>
                <h1 className="mt-2 text-3xl font-semibold text-gray-950">{recommendation.name}</h1>
                <p className="mt-3 text-xl font-semibold text-green-700">{recommendation.price}</p>
                <p className="mt-2 text-sm text-gray-500">{country.flag} Recommended for {country.name}</p>
              </div>
            </div>

            <div className="mt-7">
              <h2 className="text-base font-medium text-gray-900">Why this drone fits</h2>
              <ul className="mt-4 space-y-3">
                {reasons.map((reason) => (
                  <li key={reason} className="flex gap-3 text-sm leading-6 text-gray-600">
                    <span className="text-green-600">✓</span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {hasBuyLink ? (
                <a
                  href={buyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Buy now
                </a>
              ) : (
                <span className="rounded-lg bg-gray-100 px-5 py-3 text-center text-sm font-semibold text-gray-400">
                  Dealer link pending
                </span>
              )}
              <Link
                to={`/review/${recommendation.id}`}
                className="btn-secondary"
              >
                Read full review
              </Link>
            </div>
            <button type="button" onClick={restart} className="mt-5 text-sm font-medium text-green-600 hover:text-green-700">
              Not what you expected? Start over
            </button>
          </div>

          {alternatives.length > 0 && (
            <div className="mt-10">
              <h2 className="section-title">Also consider</h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {alternatives.map((drone) => (
                  <DroneCard key={drone.id} drone={drone} countryCode={answers.country} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="page-band">
      <div className="mx-auto max-w-[600px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-900">Question {step + 1} of {questions.length}</span>
            <span className="text-gray-400">{Math.round(progress)}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-green-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="transition-all duration-200">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((current) => current - 1)}
              className="mb-6 text-sm font-medium text-gray-500 transition-all duration-200 hover:text-green-600"
            >
              ← Back
            </button>
          )}
          <h1 className="text-3xl font-semibold leading-tight text-gray-950">{currentQuestion.title}</h1>
          <div className="mt-8 grid gap-3">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectAnswer(option.value)}
                className="panel card-hover px-5 py-4 text-left"
              >
                <span className="block text-base font-medium text-gray-900">{option.label}</span>
                {option.description && <span className="mt-1 block text-sm text-gray-500">{option.description}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
