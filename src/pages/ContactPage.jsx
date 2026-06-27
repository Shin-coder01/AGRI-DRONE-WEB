import { Link } from "react-router-dom";
import { getCountryByCode } from "../data/countries";

const occupations = ["Farmer", "Dealer", "Service provider", "Researcher", "Other"];
const regions = ["Asia", "North America", "Europe", "Australia", "South America", "Africa"];
const countries = ["India", "United States", "Australia", "United Kingdom", "Brazil"];

export default function ContactPage({ selectedCountryCode }) {
  const selectedCountry = getCountryByCode(selectedCountryCode);

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Support and questions</p>
          <h1 className="hero-title mt-3 text-gray-950">Contact Us</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            If you wish to purchase products, become a dealer, or need help choosing an agriculture drone,
            please leave your contact information below. We will be in contact with you shortly.
          </p>
          <p className="body-copy mx-auto mt-2 max-w-2xl text-gray-500">
            Product availability, dealer support, subsidies, and legal requirements may vary by country and region.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container py-14 sm:py-16">
          <form action="https://formspree.io/f/mwkgyqyr" method="POST" className="mx-auto max-w-5xl">
            <div className="grid gap-6 md:grid-cols-2">
              <input name="name" required autoComplete="name" placeholder="Name *" className="input-surface h-12" />
              <input name="phone" required type="tel" autoComplete="tel" placeholder="Tel *" className="input-surface h-12" />
              <input name="email" required type="email" autoComplete="email" placeholder="Email *" className="input-surface h-12" />
              <input name="company" required autoComplete="organization" placeholder="Company *" className="input-surface h-12" />

              <select name="occupation" required defaultValue="" className="input-surface h-12 text-gray-500">
                <option value="" disabled>
                  Occupation *
                </option>
                {occupations.map((occupation) => (
                  <option key={occupation} value={occupation}>
                    {occupation}
                  </option>
                ))}
              </select>

              <select name="region" required defaultValue="" className="input-surface h-12 text-gray-500">
                <option value="" disabled>
                  Region *
                </option>
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>

              <select name="country" required defaultValue={selectedCountry.name} className="input-surface h-12 text-gray-500">
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>

              <input name="state" required autoComplete="address-level1" placeholder="State *" className="input-surface h-12" />
            </div>

            <textarea
              name="remark"
              rows="4"
              placeholder="Remark"
              className="input-surface mt-6 w-full resize-y"
            />

            <label className="mx-auto mt-9 flex max-w-xl items-start justify-center gap-3 text-sm leading-6 text-gray-600">
              <input
                type="checkbox"
                name="agreement"
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 text-green-700 focus:ring-green-600"
              />
              <span>
                I agree to the{" "}
                <Link to="/privacy" className="font-medium text-green-700 hover:text-green-800">
                  Privacy Policy
                </Link>{" "}
                and the{" "}
                <Link to="/terms" className="font-medium text-green-700 hover:text-green-800">
                  Terms of Use
                </Link>
                .
              </span>
            </label>

            <div className="mt-8 flex justify-center">
              <button type="submit" className="btn-primary min-w-40">
                Submit
              </button>
            </div>
          </form>

          <aside className="mx-auto mt-12 grid max-w-5xl gap-4 text-sm text-gray-600 sm:grid-cols-3">
            <p>
              <span className="font-medium text-gray-900">Email:</span> hello@agridroneworld.com
            </p>
            <p>
              <span className="font-medium text-gray-900">Response time:</span> within 24 hours
            </p>
            <p>
              <span className="font-medium text-gray-900">Social:</span> YouTube / LinkedIn / X
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
