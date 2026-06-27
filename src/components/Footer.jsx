import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const footerGroups = [
  {
    title: "Drones",
    links: [
      { to: "/reviews", label: "All reviews" },
      { to: "/compare", label: "Compare" },
      { to: "/find-my-drone", label: "Find mine" },
      { to: "/accessories", label: "Accessories" },
    ],
  },
  {
    title: "Regulations",
    links: [
      { to: "/laws", label: "India (DGCA)" },
      { to: "/laws", label: "US (FAA)" },
      { to: "/laws", label: "Australia (CASA)" },
      { to: "/laws", label: "UK (CAA)" },
      { to: "/laws", label: "Brazil (ANAC)" },
    ],
  },
  {
    title: "Subsidies",
    links: [
      { to: "/subsidies", label: "India schemes" },
      { to: "/buying-guide", label: "Buying guide" },
      { to: "/", label: "Newsletter" },
      { to: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="page-container grid gap-10 py-10 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-md text-sm leading-6 text-gray-500">
            Independent reviews and regulatory guidance for agricultural drone operators across 5 countries. No affiliate fees influence our ratings.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <nav key={group.title}>
              <h2 className="text-sm font-semibold text-gray-950">{group.title}</h2>
              <div className="mt-3 grid gap-2">
                {group.links.map((link) => (
                  <Link
                    key={`${group.title}-${link.label}`}
                    to={link.to}
                    className="text-sm text-gray-500 transition-all duration-200 hover:text-green-600"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100">
        <div className="page-container flex flex-col gap-3 py-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 AgriDroneWorld. Independent & ad-free.</p>
          <nav className="flex gap-4">
            <Link to="/privacy" className="hover:text-green-600">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-green-600">
              Terms
            </Link>
            <a href="/sitemap.xml" className="hover:text-green-600">
              Sitemap
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
