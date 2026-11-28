import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import SearchBar from "./SearchBar";
import { getCountryByCode } from "../data/countries";
import "./Navbar.css";

const menus = [
  {
    label: "Drones",
    items: [
      { label: "Best drones by country", to: "/" },
      { label: "Compare drones", to: "/compare" },
    ],
  },
  {
    label: "Guides",
    items: [
      { label: "Buying guide", to: "/buying-guide" },
      { label: "Drone laws", to: "/laws" },
      { label: "Subsidies", to: "/subsidies" },
    ],
  },
  {
    label: "Reviews",
    items: [
      { label: "All reviews", to: "/reviews" },
      { label: "Popular", to: "/reviews?featured=true" },
      { label: "Budget", to: "/reviews?tier=budget" },
      { label: "Premium", to: "/reviews?tier=premium" },
    ],
  },
  {
    label: "Accessories",
    items: [
      { label: "All accessories", to: "/accessories" },
      { label: "Batteries", to: "/accessories?category=battery" },
      { label: "Nozzles", to: "/accessories?category=nozzles" },
      { label: "Propellers", to: "/accessories?category=propellers" },
      { label: "Controllers", to: "/accessories?category=controllers" },
      { label: "Kits", to: "/accessories?category=kits" },
    ],
  },
];

function SearchIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21M12 3C9.8 5.4 8.7 8.4 8.7 12S9.8 18.6 12 21" />
    </svg>
  );
}

function ChevronIcon({ open = false }) {
  return (
    <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Navbar({ hasSelectedCountry, selectedCountryCode, onOpenCountryModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef(null);
  const searchRef = useRef(null);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const location = useLocation();
  const selectedCountry = getCountryByCode(selectedCountryCode);
  const isImmersiveHome = location.pathname === "/";

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    let focusTimer;
    if (isImmersiveHome) {
      document.body.style.overflow = "hidden";
      focusTimer = window.setTimeout(() => {
        (menuPanelRef.current?.querySelector("section a[href]") || menuPanelRef.current?.querySelector("a[href], button, input"))?.focus();
      }, 40);
    }

    const handleMenuKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (!isImmersiveHome || event.key !== "Tab" || !menuPanelRef.current) return;
      const panelItems = menuPanelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const focusable = [menuButtonRef.current, ...panelItems].filter(Boolean);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleMenuKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleMenuKeyDown);
    };
  }, [mobileOpen, isImmersiveHome]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!searchRef.current?.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const openDropdown = (label) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };

  const closeDropdown = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 110);
  };

  const isMenuActive = (menu) =>
    menu.items.some((item) => location.pathname === item.to.split("?")[0]);

  return (
    <header className={isImmersiveHome ? "farm-ai-site-nav" : "sticky top-0 z-50 border-b border-gray-200/70 bg-white/88 backdrop-blur-2xl"}>
      <nav className="mx-auto grid h-16 max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 lg:px-8">
        {isImmersiveHome ? (
          <Link to="/" className="farm-ai-site-nav__wordmark" aria-label="AgriDroneWorld home">
            AGRIDRONE<span>WORLD</span>
          </Link>
        ) : (
          <BrandLogo compact />
        )}

        <div className="hidden justify-center lg:flex">
          <div className="flex items-center gap-9">
            {menus.map((menu) => (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => openDropdown(menu.label)}
                onMouseLeave={closeDropdown}
              >
                <button
                  type="button"
                  className={`inline-flex h-16 items-center gap-1.5 border-b-2 text-sm font-medium transition-colors duration-200 ${
                    isMenuActive(menu)
                      ? "border-gray-950 text-gray-950"
                      : "border-transparent text-gray-600 hover:text-gray-950"
                  }`}
                >
                  {menu.label}
                  <ChevronIcon open={openMenu === menu.label} />
                </button>

                {openMenu === menu.label && (
                  <div className="absolute left-0 top-full mt-2 z-50 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                    {menu.items.map((item) => (
                      <NavLink
                        key={`${menu.label}-${item.label}`}
                        to={item.to}
                        className={({ isActive }) =>
                          `flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? "bg-gray-100 text-gray-950"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-950"
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <span className="text-gray-300" aria-hidden="true">→</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          <div ref={searchRef} className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950"
              aria-label="Open search"
              aria-expanded={searchOpen}
            >
              <SearchIcon />
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-full mt-3 w-[360px] rounded-lg border border-gray-200 bg-white p-3 shadow-[0_20px_55px_rgba(15,23,42,0.14)]">
                <SearchBar selectedCountryCode={selectedCountryCode} compact />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenCountryModal()}
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium text-gray-600 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950"
            aria-label="Select country or region"
          >
            <GlobeIcon />
            <span className="hidden xl:inline">{selectedCountry.name}</span>
          </button>

          {isImmersiveHome ? (
            <button
              type="button"
              className="farm-ai-site-nav__cta"
              onClick={(event) => window.dispatchEvent(new CustomEvent("farm-ai:open", { detail: { trigger: event.currentTarget } }))}
            >
              Talk to AI <span aria-hidden="true">↗</span>
            </button>
          ) : (
            <Link
              to="/find-my-drone"
              onClick={(event) => {
                if (!hasSelectedCountry) {
                  event.preventDefault();
                  onOpenCountryModal("/find-my-drone");
                }
              }}
              className="ml-1 inline-flex h-10 items-center justify-center rounded-md bg-green-600 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-green-700"
            >
              Find my drone
            </Link>
          )}
        </div>

        <div className={`flex items-center justify-end gap-1 lg:hidden ${isImmersiveHome ? "farm-ai-site-nav__compact-controls" : ""}`}>
          <SearchBar selectedCountryCode={selectedCountryCode} mobile />
          <button
            type="button"
            onClick={() => onOpenCountryModal()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-700 hover:bg-gray-100"
            aria-label="Select country or region"
          >
            <GlobeIcon />
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className={isImmersiveHome ? "farm-ai-site-nav__menu-trigger" : "inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-900 hover:bg-gray-100"}
            aria-label={mobileOpen ? "Close main menu" : "Open main menu"}
            aria-expanded={mobileOpen}
            aria-controls="main-navigation-menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      <div
        ref={menuPanelRef}
        id="main-navigation-menu"
        className={isImmersiveHome ? `farm-ai-site-nav__menu ${mobileOpen ? "is-open" : ""}` : `overflow-hidden border-gray-200 bg-white transition-all duration-300 lg:hidden ${mobileOpen ? "max-h-[820px] border-t" : "max-h-0"}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="grid gap-3">
            {menus.map((menu) => (
              <section key={menu.label} className="border-b border-gray-100 pb-3 last:border-b-0">
                <p className="px-1 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">{menu.label}</p>
                <div className="grid gap-1">
                  {menu.items.map((item) => (
                    <NavLink
                      key={`${menu.label}-${item.label}`}
                      to={item.to}
                      className={({ isActive }) =>
                        `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                          isActive ? "bg-gray-950 text-white" : "text-gray-700 hover:bg-gray-50"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {isImmersiveHome && (
            <div className="farm-ai-site-nav__menu-actions">
              <SearchBar selectedCountryCode={selectedCountryCode} compact />
              <button type="button" onClick={() => { setMobileOpen(false); onOpenCountryModal(); }}>
                REGION / {selectedCountry.name.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new CustomEvent("farm-ai:open", { detail: { trigger: menuButtonRef.current } }));
                }}
              >
                TALK TO FARM AI <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
          <Link
            to="/find-my-drone"
            onClick={(event) => {
              if (!hasSelectedCountry) {
                event.preventDefault();
                onOpenCountryModal("/find-my-drone");
              }
            }}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-md bg-gray-950 px-4 text-sm font-semibold text-white"
          >
            Find my drone
          </Link>
        </div>
      </div>
    </header>
  );
}
