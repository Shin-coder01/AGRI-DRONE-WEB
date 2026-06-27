import { Link } from "react-router-dom";
import NewsletterSection from "../components/NewsletterSection";
import DroneProductImage from "../components/DroneProductImage";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";
import { LAST_UPDATED_LABEL } from "../utils/seo";

const features = [
  ["Honest reviews", "Real specs, real prices, no sponsored bias"],
  ["Country specific", "Only drones legal in your country"],
  ["Local prices", "Prices shown in your local currency"],
  ["Subsidy guides", "Get govt subsidies up to 40% off"],
  ["Legal help", "Registration and licence made simple"],
  ["Mobile friendly", "Works perfectly on any device"],
];

const articles = [
  ["India", "Best agriculture drone in India 2026", "6 min read"],
  ["USA", "DJI Agras T40 review - worth $15,000?", "8 min read"],
  ["Subsidy", "How to get 40% subsidy on your drone", "5 min read"],
];

const decisionChecks = [
  "Country availability checked",
  "Certification source linked",
  "Dealer range clearly labelled",
];

const showcaseMetrics = [
  ["40 L", "Spray tank class"],
  ["50 acres", "Daily coverage range"],
  ["RTK", "Precision guidance"],
];

const storySections = [
  {
    eyebrow: "Planning before purchase",
    title: "Know the field workload before you choose the aircraft.",
    copy: "Large tanks look impressive, but the right drone depends on refill rhythm, battery sets, crop spacing, transport, and the team operating it.",
    image: "/assets/drones/dji-agras-t100.jpg",
    stats: [["Tank", "Up to 100 L class"], ["Use case", "Large farms"], ["Decision", "Crew readiness"]],
  },
  {
    eyebrow: "Compliance and support",
    title: "A premium drone is only useful when it can legally fly and be serviced.",
    copy: "Every recommendation is grounded in certification, authority guidance, source links, local pricing, and realistic dealer-readiness.",
    image: "/assets/drones/dji-agras-t25p.jpg",
    stats: [["Rules", "Country-specific"], ["Support", "Dealer check"], ["Price", "Range labelled"]],
  },
];

function GreenIcon() {
  return (
    <svg className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 2a8 8 0 1 0 8 8 8 8 0 0 0-8-8Zm3.9 6.4-4.5 4.5a.8.8 0 0 1-1.1 0l-2.2-2.2a.8.8 0 1 1 1.1-1.1l1.6 1.6 3.9-3.9a.8.8 0 0 1 1.2 1.1Z" />
    </svg>
  );
}

export default function Home({ selectedCountryCode }) {
  const country = getCountryByCode(selectedCountryCode);
  const countryDroneCount = drones.filter((drone) => drone.countries.includes(selectedCountryCode)).length;
  const stats = [
    [`${countryDroneCount}`, `${country.name} picks`],
    [`${drones.length}`, "Catalog drones"],
    ["5", "Regions covered"],
    ["May 2026", "Last updated"],
  ];
  const flagshipDrone = drones.find((drone) => drone.id === "dji-agras-t50") || drones.find((drone) => drone.featured) || drones[0];

  return (
    <>
<section className="relative min-h-screen overflow-hidden">
        <img
          src="/assets/drones/dji-agras-t50.jpg"
          alt="DJI Agras T50 agriculture drone"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12 pb-32 text-center sm:px-6 sm:py-16 lg:px-8">
          <h1 className="text-white text-5xl font-bold max-w-5xl leading-tight">
            Choose the drone that fits the farm.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            A premium comparison experience for agricultural drones in {country.name}. Specs, compliance, price signals, and use cases in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#top-drones" className="btn-primary px-6">Explore drones</a>
            <Link to="/subsidies" className="btn-secondary px-6">Check subsidies</Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {[
            ['50+', 'Drones reviewed'],
            ['5', 'Countries covered'],
            ['10K+', 'Farmers helped'],
            ['Free', 'Always free'],
          ].map(([value, label]) => (
            <div key={label} className="py-5 px-6 text-center">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-white/60 mt-1">{label}</p>
            </div>
          ))} 
          </div> 
        </div> 
      </section> 

      <section className="premium-band text-white">
        <div className="page-container grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-green-300">Flagship capability</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              See the specs that actually change field work.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
              Tank size, refill speed, coverage, support, and compliance matter more than a glossy brochure. We make those details easy to compare before you talk to a dealer.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {showcaseMetrics.map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-2xl font-semibold">{value}</p>
                  <p className="mt-1 text-sm text-white/55">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-12 bottom-6 h-12 rounded-full bg-green-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-8">
              <div className="relative w-full overflow-hidden rounded-lg" style={{ paddingBottom: "56.25%", height: 0 }}>
                <iframe
                  src="https://www.youtube.com/embed/G8gjm2HALEM?autoplay=1&mute=1&loop=1&playlist=G8gjm2HALEM&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&vq=hd720"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
                <div className="absolute inset-0 z-10" />
              </div>
              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-green-300">{flagshipDrone.brand}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{flagshipDrone.name}</h3>
                </div>
                <Link to={`/review/${flagshipDrone.id}`} className="btn-premium">
                  View review
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="top-drones" className="page-band">
        <div className="page-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Top picks</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-gray-950 sm:text-5xl">Built for real purchase decisions.</h2>
            <p className="body-copy mt-4">Shortlisted by availability, certification, farm use case, and estimated dealer pricing.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {drones
              .filter((drone) => drone.countries.includes(selectedCountryCode))
              .sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name))
              .slice(0, 3)
              .map((drone) => (
                <Link
                  key={drone.id}
                  to={`/review/${drone.id}`}
                  className="group overflow-hidden rounded-lg border border-gray-200 bg-[#f6f6f3] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
                >
                  <div className="p-8 pb-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">{drone.brand}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-gray-950">{drone.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{drone.bestFor}</p>
                  </div>
                  <DroneProductImage drone={drone} className="h-72" />
                  <div className="grid grid-cols-3 border-t border-gray-200 bg-white">
                    {[["Tank", drone.tank], ["Coverage", drone.coverage], ["Price", drone.price]].map(([label, value]) => (
                      <div key={label} className="border-r border-gray-100 p-4 last:border-r-0">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">{label}</p>
                        <p className="mt-1 text-sm font-semibold text-gray-950">{value}</p>
                      </div>
                    ))}
                  </div>
                </Link>
              ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/reviews" className="btn-primary px-6">View all drones</Link>
          </div>
        </div>
      </section>

      {storySections.map((section, index) => (
        <section key={section.title} className={index % 2 === 0 ? "bg-white" : "bg-[#f5f5f2]"}>
          <div className={`page-container grid gap-10 py-20 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div>
              <p className="eyebrow">{section.eyebrow}</p>
              <h2 className="mt-3 text-4xl font-semibold leading-tight text-gray-950 sm:text-5xl">{section.title}</h2>
              <p className="body-copy mt-5 max-w-xl">{section.copy}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {section.stats.map(([label, value]) => (
                  <div key={label} className="spec-rail">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-gray-950">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-white p-8">
              <img src={section.image} alt="" className="h-[360px] w-full object-contain drop-shadow-[0_30px_32px_rgba(15,23,42,0.16)]" loading="lazy" />
            </div>
          </div>
        </section>
      ))}

      <section className="page-band-muted">
        <div className="page-container py-16">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Built for purchase decisions</p>
            <h2 className="section-title mt-2">Why farmers trust AgriDroneWorld</h2>
            <p className="body-copy mt-3">Clear comparisons for real buying conversations, service planning, and compliance checks.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, desc]) => (
              <article key={title} data-reveal className="panel card-hover p-6">
                <GreenIcon />
                <h3 className="mt-4 text-base font-semibold text-gray-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Guides and market notes</p>
              <h2 className="section-title mt-2">Latest articles</h2>
            </div>
            <Link to="/buying-guide" className="btn-secondary">
              Buying guide <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {articles.map(([tag, title, readTime]) => (
              <Link key={title} to="/buying-guide" data-reveal className="panel card-hover p-6">
                <span className="status-pill bg-green-50 text-green-800">{tag}</span>
                <h3 className="mt-4 text-base font-semibold leading-6 text-gray-950">{title}</h3>
                <p className="mt-3 text-sm text-gray-500">{readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
