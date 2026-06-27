import { Link, useParams } from "react-router-dom";
import AccessoryCard from "../components/AccessoryCard";
import DroneCard from "../components/DroneCard";
import DroneProductImage from "../components/DroneProductImage";
import { getAccessoriesForDrone } from "../data/accessories";
import { getCountryByCode } from "../data/countries";
import { drones, getDroneAffiliateLink, getDroneById } from "../data/drones";
import { LAST_UPDATED_LABEL } from "../utils/seo";

export default function ReviewPage({ selectedCountryCode }) {
  const { id } = useParams();
  const drone = getDroneById(id);

  if (!drone) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-medium text-gray-900">Review not found</h1>
          <p className="mt-4 text-gray-500">This drone review is not available.</p>
          <Link to="/reviews" className="btn-primary mt-8">
            Back to reviews
          </Link>
        </div>
      </section>
    );
  }

  const primaryCountry = getCountryByCode(drone.countries[0]);
  const certificationCountry = drone.countries.includes(selectedCountryCode)
    ? getCountryByCode(selectedCountryCode)
    : primaryCountry;
  const buyLink = getDroneAffiliateLink(drone, selectedCountryCode);
  const hasBuyLink = buyLink !== "#";
  const sourceLinks = [
    { label: "Price source", href: drone.priceSource || drone.imageSource },
    { label: "Certification source", href: certificationCountry.lawsUrl },
    { label: "Laws source", href: certificationCountry.lawsUrl },
  ].filter((item) => item.href);
  const specs = [
    ["Brand", drone.brand],
    ["Model", drone.name],
    ["Tank", drone.tank],
    ["Coverage per day", drone.coverage],
    ["Certification", drone.cert],
    ["Best for", drone.bestFor],
    ["Countries", drone.countries.map((code) => getCountryByCode(code).name).join(", ")],
    ["Estimated price", drone.price],
  ];
  const related = drones
    .filter((item) => item.id !== drone.id && item.countries.some((code) => drone.countries.includes(code)))
    .slice(0, 3);
  const comparisonDrones = [drone, ...related.slice(0, 2)];
  const relatedAccessories = getAccessoriesForDrone(drone.id, selectedCountryCode).slice(0, 4);

  return (
    <>
      <section className="page-band-muted">
        <div className="page-container grid gap-8 py-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Link to="/reviews" className="btn-ghost -ml-3">
              <span aria-hidden="true">←</span> Back to reviews
            </Link>
            <p className="eyebrow mt-8">{drone.brand}</p>
            <h1 className="hero-title mt-3 text-gray-950">{drone.name}</h1>
            <p className="body-copy mt-5 max-w-2xl">
              Best for {drone.bestFor.toLowerCase()} in {primaryCountry.name}. Review the price, certification, strengths, and trade-offs before speaking with a dealer.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(drone.tags || []).slice(0, 5).map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
          </div>
          <aside className="panel-strong overflow-hidden p-4">
            <DroneProductImage drone={drone} className="h-64" rounded="rounded-lg" />
            <div className="p-2 pt-5">
            <p className="text-sm text-gray-500">Estimated price</p>
            <p className="mt-2 text-3xl font-semibold text-green-700">{drone.price}</p>
            <span className="status-pill mt-4 bg-green-50 text-green-800">{drone.cert}</span>
            {hasBuyLink ? (
              <a href={buyLink} target="_blank" rel="noreferrer" className="btn-primary mt-6 w-full">
                Buy now
              </a>
            ) : (
              <Link to="/contact" className="btn-primary mt-6 w-full">
                Request quote
              </Link>
            )}
            <p className="mt-3 text-xs leading-5 text-gray-400">
              {hasBuyLink
                ? "Affiliate link - we may earn commission when you buy through this link."
                : "We will help you find a verified dealer or quote source."}
            </p>
            <div className="mt-5 border-t border-gray-100 pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Trust signals</p>
              <dl className="mt-3 grid gap-2 text-xs leading-5 text-gray-500">
                <div className="flex justify-between gap-3">
                  <dt>Last updated</dt>
                  <dd className="text-right font-medium text-gray-700">{LAST_UPDATED_LABEL}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Price</dt>
                  <dd className="text-right font-medium text-gray-700">Estimated dealer range</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>Certification</dt>
                  <dd className="text-right font-medium text-gray-700">{certificationCountry.authority}</dd>
                </div>
              </dl>
              <div className="mt-3 flex flex-wrap gap-2">
                {sourceLinks.map((source) => (
                  <a
                    key={source.label}
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-600 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900"
                  >
                    {source.label}
                  </a>
                ))}
              </div>
            </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container py-14">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="panel p-6">
              <h2 className="section-title">Full specs</h2>
              <dl className="mt-5">
                {specs.map(([label, value]) => (
                  <div key={label} className="grid gap-2 border-b border-gray-100 py-3 text-sm sm:grid-cols-2">
                    <dt className="text-gray-400">{label}</dt>
                    <dd className="font-medium text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid gap-5">
              <div className="panel p-6">
                <h2 className="section-title">Pros</h2>
                <ul className="mt-5 space-y-3">
                  {drone.pros.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-gray-600">
                      <span className="text-green-600">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel p-6">
                <h2 className="section-title">Cons</h2>
                <ul className="mt-5 space-y-3">
                  {drone.cons.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-gray-600">
                      <span className="text-red-500">×</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="section-title">Quick comparison</h2>
            <div className="mt-5 overflow-hidden rounded-lg border border-gray-200 bg-white">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                  <thead className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-widest text-gray-400">
                    <tr>
                      <th className="px-4 py-3">Drone</th>
                      <th className="px-4 py-3">Tank</th>
                      <th className="px-4 py-3">Coverage</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">Certification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {comparisonDrones.map((item) => (
                      <tr key={item.id} className={item.id === drone.id ? "bg-green-50/60" : "bg-white"}>
                        <td className="px-4 py-3 font-semibold text-gray-950">{item.brand} {item.name}</td>
                        <td className="px-4 py-3 text-gray-600">{item.tank}</td>
                        <td className="px-4 py-3 text-gray-600">{item.coverage}</td>
                        <td className="px-4 py-3 text-gray-600">{item.price}</td>
                        <td className="px-4 py-3 text-gray-600">{item.cert}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <article className="mt-10 max-w-3xl">
            <h2 className="section-title">Full review</h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-gray-600">
              {drone.review.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          {relatedAccessories.length > 0 && (
            <div className="mt-12">
              <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="section-title">Accessories for {drone.name}</h2>
                <Link to="/accessories" className="btn-secondary">
                  View all accessories <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedAccessories.map((accessory) => (
                  <AccessoryCard key={accessory.id} accessory={accessory} countryCode={selectedCountryCode} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="page-band-muted">
        <div className="page-container py-14">
          <h2 className="section-title">Related drones</h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <DroneCard key={item.id} drone={item} countryCode={selectedCountryCode} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
