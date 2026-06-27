import { Link } from "react-router-dom";

const steps = [
  ["Choose the right tank size", "Pick 10-16 L for small farms and first-time operators, 20 L for mixed farms, and 40 L only when your crew can support heavy daily spraying."],
  ["Check DGCA/FAA/CASA certification", "Certification and operating permission matter more than the lowest quote. Confirm the drone, pilot, and spraying operation are legal in your country."],
  ["Compare coverage per day", "Daily coverage depends on tank size, battery sets, refill speed, spray rate, field shape, wind, and transport time between plots."],
  ["Check local dealer support", "Ask who handles training, spare parts, batteries, nozzles, warranty work, and emergency repairs during spraying season."],
  ["Claim government subsidies", "Many schemes require approval before purchase, so collect quotes and documents before paying the dealer."],
];

const faqs = [
  ["What tank size should a small farmer choose?", "Most small farms should start with a 10-16 L drone because it is easier to transport, refill, and learn."],
  ["Do agriculture drones need a licence?", "Usually yes for commercial work. The exact licence depends on your country, aircraft weight, payload, and mission type."],
  ["Are drone subsidies guaranteed?", "No. Subsidies depend on budget windows, applicant type, state rules, and whether the drone or dealer is approved."],
  ["Should I buy the biggest drone available?", "Only when your acreage and crew can keep it productive. Bigger drones need more batteries, transport, and compliance planning."],
  ["What should I ask a dealer before buying?", "Ask for a field demo, written warranty terms, parts availability, training plan, battery cost, and compliance documentation."],
];

export default function BuyingGuide() {
  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Field-ready checklist</p>
          <h1 className="hero-title mt-3 text-gray-950">Agriculture drone buying guide</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            A practical five-step checklist for choosing a drone that fits your farm, laws, budget, and service network.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-5">
            {steps.map(([title, desc], index) => (
              <article key={title} data-reveal className="panel card-hover flex gap-5 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-700 text-sm font-semibold text-white">{index + 1}</div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="section-title">FAQ</h2>
          <div className="panel mt-6 divide-y divide-gray-200 overflow-hidden">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-gray-900">
                  {question}
                  <span className="text-green-600 group-open:hidden">+</span>
                  <span className="hidden text-green-600 group-open:inline">-</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-gray-500">{answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/reviews" className="btn-primary">
              Ready to choose? View our reviews <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
