import { useEffect, useMemo, useState } from "react";
import DroneProductImage from "../components/DroneProductImage";
import { getCountryByCode } from "../data/countries";
import { drones, getDroneAffiliateLink } from "../data/drones";

function getCoverageNumber(drone) {
  const numbers = [...drone.coverage.matchAll(/\d+/g)].map((match) => Number(match[0]));
  return numbers.length ? Math.max(...numbers) : 0;
}

function getWinner(selectedDrones) {
  if (selectedDrones.length === 0) return null;

  return [...selectedDrones].sort((a, b) => {
    const aScore = a.pros.length * 10 + getCoverageNumber(a);
    const bScore = b.pros.length * 10 + getCoverageNumber(b);
    return bScore - aScore;
  })[0];
}

function DroneSelect({ label, value, onChange, options, optional = false }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-gray-900">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input-surface font-normal"
      >
        <option value="">{optional ? "Select third drone (optional)" : label}</option>
        {options.map((drone) => (
          <option key={drone.id} value={drone.id}>
            {drone.brand} {drone.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function ListItems({ items, type }) {
  const symbol = type === "pro" ? "✓" : "×";
  const color = type === "pro" ? "text-green-600" : "text-red-500";

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-5 text-gray-600">
          <span className={color}>{symbol}</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ComparePage({ selectedCountryCode }) {
  const [selectedIds, setSelectedIds] = useState(["", "", ""]);
  const [submittedIds, setSubmittedIds] = useState([]);
  const country = getCountryByCode(selectedCountryCode);
  const countryDrones = useMemo(
    () => drones.filter((drone) => drone.countries.includes(selectedCountryCode)),
    [selectedCountryCode]
  );

  const selectedDrones = useMemo(
    () => submittedIds.map((id) => countryDrones.find((drone) => drone.id === id)).filter(Boolean),
    [countryDrones, submittedIds]
  );
  const winner = getWinner(selectedDrones);
  const bestCoverage = selectedDrones.length ? Math.max(...selectedDrones.map(getCoverageNumber)) : 0;

  useEffect(() => {
    setSelectedIds(["", "", ""]);
    setSubmittedIds([]);
  }, [selectedCountryCode]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const uniqueIds = [...new Set(selectedIds.filter(Boolean))].slice(0, 3);
    setSubmittedIds(uniqueIds);
  };

  const updateSelection = (index, value) => {
    setSelectedIds((current) => current.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };

  const rows = [
    {
      label: "Drone image",
      render: (drone) => (
        <div className="relative">
          {winner?.id === drone.id && (
            <span className="absolute left-2 top-2 z-10 rounded-lg bg-green-700 px-2 py-1 text-xs font-semibold text-white">
              Best value
            </span>
          )}
          <DroneProductImage drone={drone} className="h-44" rounded="rounded-lg" compact />
        </div>
      ),
    },
    { label: "Brand name", render: (drone) => drone.brand },
    { label: "Drone name", render: (drone) => drone.name },
    { label: "Price", render: (drone) => drone.price },
    { label: "Tank capacity", render: (drone) => drone.tank },
    {
      label: "Coverage per day",
      render: (drone) => drone.coverage,
      isBest: (drone) => getCoverageNumber(drone) === bestCoverage,
    },
    { label: "Certification", render: (drone) => drone.cert },
    { label: "Best for", render: (drone) => drone.bestFor },
    { label: "Pros", render: (drone) => <ListItems items={drone.pros} type="pro" /> },
    { label: "Cons", render: (drone) => <ListItems items={drone.cons} type="con" /> },
    {
      label: "Buy now",
      render: (drone) => (
        getDroneAffiliateLink(drone, selectedCountryCode) !== "#" ? (
          <a
            href={getDroneAffiliateLink(drone, selectedCountryCode)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary min-h-10 px-4 py-2"
          >
            Buy now
          </a>
        ) : (
          <span className="block rounded-lg bg-gray-100 px-4 py-2 text-center text-sm font-semibold text-gray-400">
            Link pending
          </span>
        )
      ),
    },
  ];

  return (
    <>
      <section className="page-band-muted">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="eyebrow">Side-by-side analysis</p>
          <h1 className="hero-title mt-3 text-gray-950">Compare agriculture drones</h1>
          <p className="body-copy mx-auto mt-4 max-w-2xl">
            Select up to 3 drones available in {country.name} to compare side by side.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="page-container py-10">
          <form onSubmit={handleSubmit} className="panel-strong p-5">
            <div className="grid gap-4 md:grid-cols-3">
              <DroneSelect label="Select first drone" value={selectedIds[0]} onChange={(value) => updateSelection(0, value)} options={countryDrones} />
              <DroneSelect label="Select second drone" value={selectedIds[1]} onChange={(value) => updateSelection(1, value)} options={countryDrones} />
              <DroneSelect label="Select third drone" value={selectedIds[2]} onChange={(value) => updateSelection(2, value)} options={countryDrones} optional />
            </div>
            <button
              type="submit"
              className="btn-primary mt-5 px-6"
            >
              Compare
            </button>
          </form>

          {selectedDrones.length > 0 && (
            <>
              <div className="panel mt-8 hidden overflow-x-auto md:block">
                <table className="w-full min-w-[840px] border-collapse text-sm">
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={row.label} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <th className="sticky left-0 z-10 w-44 border-r border-gray-200 bg-inherit px-4 py-4 text-left font-medium text-gray-500">
                          {row.label}
                        </th>
                        {selectedDrones.map((drone) => (
                          <td
                            key={`${row.label}-${drone.id}`}
                            className={`min-w-56 px-4 py-4 align-top ${
                              row.isBest?.(drone) ? "font-semibold text-green-600" : "text-gray-800"
                            }`}
                          >
                            {row.render(drone)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 grid gap-5 md:hidden">
                {selectedDrones.map((drone) => (
                    <article key={drone.id} className="panel card-hover p-4">
                    <div className="relative">
                      {winner?.id === drone.id && (
                        <span className="absolute left-2 top-2 z-10 rounded-lg bg-green-700 px-2 py-1 text-xs font-semibold text-white">
                          Best value
                        </span>
                      )}
                      <DroneProductImage drone={drone} className="h-44" rounded="rounded-lg" compact />
                    </div>
                    <div className="mt-4 space-y-3 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-widest text-green-600">{drone.brand}</p>
                      <h2 className="text-xl font-medium text-gray-900">{drone.name}</h2>
                      {rows.slice(3).map((row) => (
                        <div key={row.label} className="border-t border-gray-100 pt-3">
                          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{row.label}</p>
                          <div className={`mt-2 ${row.isBest?.(drone) ? "font-semibold text-green-600" : "text-gray-700"}`}>
                            {row.render(drone)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
