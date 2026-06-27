import { countries } from "../data/countries";
import { LAST_UPDATED_LABEL } from "../utils/seo";

export default function LawsPage() {
  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Compliance starting point</p>
          <h1 className="hero-title mt-3 text-gray-950">Drone laws by country</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            Start here before buying. Always confirm final requirements with the official authority in your country.
          </p>
          <p className="mt-5 text-sm font-semibold text-green-700">
            Last updated {LAST_UPDATED_LABEL}. Sources are linked from each official authority below.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container grid gap-5 py-14 lg:grid-cols-2">
          {countries.map((country) => (
            <article key={country.code} data-reveal className="panel card-hover p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-950">{country.flag} {country.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-green-700">{country.authority}</p>
                </div>
                <a href={country.lawsUrl} target="_blank" rel="noreferrer" className="btn-secondary min-h-10 px-3 py-2">
                  Official site
                </a>
              </div>
              <ul className="mt-6 space-y-3">
                {country.keyRules.map((rule) => (
                  <li key={rule} className="flex gap-3 text-sm leading-6 text-gray-500">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                    {rule}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Registration</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{country.registration}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Pilot licence</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{country.licence}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
                <span>Last updated {LAST_UPDATED_LABEL}</span>
                <a href={country.lawsUrl} target="_blank" rel="noreferrer" className="font-medium text-green-600 hover:text-green-700">
                  Source: {country.authority}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
