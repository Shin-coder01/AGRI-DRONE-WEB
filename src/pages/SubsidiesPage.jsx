import { useState } from "react";
import { countries } from "../data/countries";
import { LAST_UPDATED_LABEL } from "../utils/seo";

const formspreeEndpoint = "https://formspree.io/f/mwkgyqyr";

const indiaSchemes = [
  {
    name: "Namo Drone Didi",
    what: "Drones for women self help groups",
    who: "Women SHGs and cooperatives",
    amount: "Up to ₹8 lakh subsidy",
    steps: [
      "Contact local Krishi Vigyan Kendra",
      "Submit application with SHG certificate",
      "Get drone through approved supplier",
    ],
    linkLabel: "pmkisan.gov.in",
    link: "https://pmkisan.gov.in",
  },
  {
    name: "SMAM Subsidy",
    what: "Sub Mission on Agricultural Mechanization",
    who: "Individual farmers and FPOs",
    amount: "40% to 50% of drone cost",
    maxSubsidy: "₹4 lakh",
    steps: [
      "Visit agrimachinery.nic.in",
      "Register with Aadhaar",
      "Select drone from approved list",
      "Submit land documents",
    ],
    linkLabel: "agrimachinery.nic.in",
    link: "https://agrimachinery.nic.in",
  },
  {
    name: "Tamil Nadu State Scheme",
    what: "TNAU drone subsidy for farmers",
    who: "Farmers applying through local agriculture channels",
    amount: "Scheme support varies by eligibility and district guidance",
    steps: [
      "Contact local agriculture office",
      "Ask for current TNAU drone subsidy guidance",
      "Submit farm and identity documents as requested",
    ],
    linkLabel: "tnau.ac.in",
    link: "https://tnau.ac.in",
  },
];

const comingSoonCountries = [
  {
    code: "us",
    portalLabel: "usda.gov/eqip",
    portalUrl: "https://www.usda.gov/eqip",
  },
  {
    code: "au",
    portalLabel: "agriculture.gov.au",
    portalUrl: "https://www.agriculture.gov.au",
  },
  {
    code: "uk",
    portalLabel: "gov.uk/farming-grants",
    portalUrl: "https://www.gov.uk/farming-grants",
  },
  {
    code: "br",
    portalLabel: "agricultura.gov.br",
    portalUrl: "https://www.gov.br/agricultura",
  },
];

function DetailItem({ label, children }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</p>
      <div className="mt-2 text-sm leading-6 text-gray-600">{children}</div>
    </div>
  );
}

function SchemeCard({ scheme }) {
  return (
    <article className="rounded-lg border border-green-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-medium text-gray-900">{scheme.name}</h3>
          <p className="mt-2 text-sm font-medium text-green-600">{scheme.what}</p>
        </div>
        <a
          href={scheme.link}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary w-fit border-green-200 text-green-800 hover:bg-green-50"
        >
          {scheme.linkLabel}
        </a>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <DetailItem label="Who">{scheme.who}</DetailItem>
        <DetailItem label="How much">
          <p>{scheme.amount}</p>
          {scheme.maxSubsidy && <p className="mt-1 font-medium text-gray-900">Max subsidy: {scheme.maxSubsidy}</p>}
        </DetailItem>
        <DetailItem label="How to apply">
          <ol className="space-y-2">
            {scheme.steps.map((step, index) => (
              <li key={step}>{index + 1}. {step}</li>
            ))}
          </ol>
        </DetailItem>
      </div>
      <div className="mt-5 flex flex-col gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
        <span>Last updated {LAST_UPDATED_LABEL}. Verify eligibility before purchase.</span>
        <a href={scheme.link} target="_blank" rel="noreferrer" className="font-medium text-green-600 hover:text-green-700">
          Source: official portal
        </a>
      </div>
    </article>
  );
}

function ComingSoonCard({ item }) {
  const country = countries.find((entry) => entry.code === item.code);

  return (
    <article data-reveal className="panel card-hover p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-medium text-gray-500">{country.flag} {country.name}</h3>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            We are researching schemes available in {country.name}.
          </p>
        </div>
        <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-medium text-gray-500">Coming soon</span>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a
          href={item.portalUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          Official link
        </a>
        <a
          href="#share-scheme"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-gray-100 px-4 py-3 text-center text-sm font-semibold text-gray-600 transition-all duration-200 hover:bg-gray-200"
        >
          Notify me when published
        </a>
      </div>
      <p className="mt-3 text-xs text-gray-400">{item.portalLabel}</p>
      <p className="mt-2 text-xs text-gray-400">Last updated {LAST_UPDATED_LABEL}. Source research pending.</p>
    </article>
  );
}

export default function SubsidiesPage() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const india = countries.find((country) => country.code === "in");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Formspree request failed");
      }

      form.reset();
      setStatus("success");
      setMessage("Thank you! We will verify and publish this scheme soon.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  };

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Funding and grants</p>
          <h1 className="hero-title mt-3 text-gray-950">
            Government subsidy schemes for agriculture drones
          </h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            Save up to 40% on your drone with government support
          </p>
          <p className="mt-5 text-sm font-semibold text-green-700">
            Last updated {LAST_UPDATED_LABEL}. Always confirm current scheme rules on the official portal before buying.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <article className="panel-strong border-2 border-green-600 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="rounded-lg bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-green-700">
                  Active country
                </span>
                <h2 className="mt-4 text-3xl font-medium text-gray-900">{india.flag} India</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                  Detailed agriculture drone subsidy routes for Indian farmers, FPOs, cooperatives, and women SHGs.
                </p>
                <p className="mt-3 text-xs font-medium text-gray-400">
                  Last updated {LAST_UPDATED_LABEL}. Amounts and eligibility can change by state and funding window.
                </p>
              </div>
              <a
                href="https://agrimachinery.nic.in"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Official portal
              </a>
            </div>

            <div className="mt-8 grid gap-5">
              {indiaSchemes.map((scheme) => (
                <SchemeCard key={scheme.name} scheme={scheme} />
              ))}
            </div>
          </article>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {comingSoonCountries.map((item) => (
              <ComingSoonCard key={item.code} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="share-scheme" className="page-band-muted">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="eyebrow">Community contribution</p>
            <h2 className="section-title mt-3">Know a drone subsidy in your country?</h2>
            <p className="body-copy mt-4 max-w-xl">
              Help other farmers - share scheme information with our community.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="panel-strong p-6">
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Country
                <select name="country" required className="input-surface font-normal">
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>{country.flag} {country.name}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Scheme name
                <input name="schemeName" required className="input-surface font-normal" />
              </label>

              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Official website link
                <input type="url" name="officialLink" required className="input-surface font-normal" />
              </label>

              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Brief description
                <textarea name="description" required rows="5" className="input-surface resize-none font-normal" />
              </label>

              <label className="grid gap-2 text-sm font-medium text-gray-900">
                Your email <span className="text-gray-400">(optional)</span>
                <input type="email" name="email" className="input-surface font-normal" />
              </label>

              {message && (
                <div className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  status === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                }`}>
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary disabled:cursor-not-allowed disabled:bg-green-300"
              >
                {status === "submitting" ? "Sharing..." : "Share scheme info"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
