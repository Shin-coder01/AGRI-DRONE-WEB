import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import SearchBar from "./SearchBar";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";
import "./GlobalNavbar.css";

const menus = [
  {
    label: "Drones",
    items: [
      { label: "Best drones by country", to: "/" },
      { label: "Compare drones", to: "/compare" },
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
    label: "Guides",
    items: [
      { label: "Buying guide", to: "/buying-guide" },
      { label: "Drone laws", to: "/laws" },
      { label: "Subsidies", to: "/subsidies" },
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.6 9h16.8M3.6 15h16.8M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21M12 3C9.8 5.4 8.7 8.4 8.7 12S9.8 18.6 12 21" />
    </svg>
  );
}

function ChevronIcon({ open }) {
  return (
    <svg className={open ? "is-open" : ""} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {open ? <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export default function GlobalNavbar({ hasSelectedCountry, selectedCountryCode, onOpenCountryModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef(null);
  const headerRef = useRef(null);
  const searchRef = useRef(null);
  const menuButtonRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const location = useLocation();
  const selectedCountry = getCountryByCode(selectedCountryCode);
  const isHome = location.pathname === "/";
  const activeMenu = menus.find((menu) => menu.label === openMenu);
  const featuredDrones = useMemo(() => {
    const countryCode = selectedCountryCode || "in";
    const inCountry = drones.filter((drone) => drone.countries.includes(countryCode) && drone.image?.startsWith("/"));
    const allWithLocalImages = drones.filter((drone) => drone.image?.startsWith("/"));
    const ordered = [...inCountry].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (b.rating || 0) - (a.rating || 0));
    const selected = ordered.length >= 3 ? ordered : [...ordered, ...allWithLocalImages.filter((drone) => !ordered.some((item) => item.id === drone.id))];
    return selected.slice(0, 3);
  }, [selectedCountryCode]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => mobilePanelRef.current?.querySelector("a[href], button")?.focus(), 40);
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !mobilePanelRef.current) return;
      const panelItems = mobilePanelRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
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
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!searchRef.current?.contains(event.target)) setSearchOpen(false);
      if (!headerRef.current?.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!openMenu) return undefined;
    const handleEscape = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [openMenu]);

  const openDropdown = (label) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeDropdown = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };
  const menuIsActive = (menu) => menu.items.some((item) => location.pathname === item.to.split("?")[0]);
  const openAssistant = (trigger) => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("farm-ai:open", { detail: { trigger } }));
  };
  const openFinder = (event) => {
    if (!hasSelectedCountry) {
      event.preventDefault();
      onOpenCountryModal("/find-my-drone");
    }
  };

  return (
    <header ref={headerRef} className={`agri-global-nav ${isHome ? "agri-global-nav--home" : ""}`} onMouseLeave={closeDropdown}>
      <nav className="agri-global-nav__bar" aria-label="Main navigation">
        <BrandLogo compact className="agri-global-nav__brand" />

        <div className="agri-global-nav__links">
          {menus.map((menu) => (
            <button
              key={menu.label}
              type="button"
              className={`agri-global-nav__link ${menuIsActive(menu) ? "is-active" : ""} ${openMenu === menu.label ? "is-open" : ""}`}
              onMouseEnter={() => openDropdown(menu.label)}
              onFocus={() => openDropdown(menu.label)}
              onClick={() => openDropdown(menu.label)}
              aria-expanded={openMenu === menu.label}
              aria-controls="desktop-navigation-menu"
            >
              {menu.label}<ChevronIcon open={openMenu === menu.label} />
            </button>
          ))}
        </div>

        <div className="agri-global-nav__actions">
          <div ref={searchRef} className="agri-global-nav__search-wrap">
            <button type="button" onClick={() => setSearchOpen((value) => !value)} className="agri-global-nav__icon-button" aria-label="Open search" aria-expanded={searchOpen}>
              <SearchIcon />
            </button>
            {searchOpen && <div className="agri-global-nav__search-popover"><SearchBar selectedCountryCode={selectedCountryCode} compact /></div>}
          </div>
          <button type="button" onClick={() => onOpenCountryModal()} className="agri-global-nav__region" aria-label={`Select country or region. Current region: ${selectedCountry?.name || "not selected"}`}>
            <GlobeIcon /><span>{selectedCountry?.name || "Region"}</span>
          </button>
          {isHome ? (
            <button type="button" className="agri-global-nav__cta" onClick={(event) => openAssistant(event.currentTarget)}>Talk to AI <span aria-hidden="true">↗</span></button>
          ) : (
            <Link to="/find-my-drone" onClick={openFinder} className="agri-global-nav__cta">Find my drone <span aria-hidden="true">↗</span></Link>
          )}
        </div>

        <div className="agri-global-nav__compact-controls">
          <SearchBar selectedCountryCode={selectedCountryCode} mobile />
          <button type="button" onClick={() => onOpenCountryModal()} className="agri-global-nav__icon-button" aria-label="Select country or region"><GlobeIcon /></button>
          <button ref={menuButtonRef} type="button" className="agri-global-nav__menu-trigger" aria-label={mobileOpen ? "Close main menu" : "Open main menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation-menu" onClick={() => setMobileOpen((value) => !value)}>
            <span>{mobileOpen ? "CLOSE" : "MENU"}</span><i aria-hidden="true" /><MenuIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      <div id="desktop-navigation-menu" className={`agri-global-nav__mega ${activeMenu ? "is-open" : ""}`} aria-hidden={!activeMenu} inert={!activeMenu}>
        {activeMenu && (
          <div className="agri-global-nav__mega-inner">
            <aside className="agri-global-nav__mega-sidebar">
              <BrandLogo compact className="agri-global-nav__mega-brand" />
              <div className="agri-global-nav__mega-intro">
                <span>Explore / {String(menus.findIndex((menu) => menu.label === activeMenu.label) + 1).padStart(2, "0")}</span>
                <h2>{activeMenu.label}</h2>
              </div>
              <nav className="agri-global-nav__mega-links" aria-label={`${activeMenu.label} links`}>
                {activeMenu.items.map((item) => (
                  <NavLink key={`${activeMenu.label}-${item.label}`} to={item.to} onClick={() => setOpenMenu(null)} className={({ isActive }) => `agri-global-nav__mega-link ${isActive ? "is-active" : ""}`}>
                    <span>{item.label}</span><span aria-hidden="true">↗</span>
                  </NavLink>
                ))}
              </nav>
            </aside>
            <section className="agri-global-nav__mega-featured" aria-label="Featured agriculture drones">
              <div className="agri-global-nav__mega-featured-head">
                <div>
                  <p>Popular in {selectedCountry?.name || "your region"}</p>
                  <span>FIELD-READY DRONES</span>
                </div>
                <Link to="/compare" onClick={() => setOpenMenu(null)}>Compare the range <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="agri-global-nav__mega-products">
                {featuredDrones.map((drone, index) => (
                  <NavLink key={drone.id} to={`/review/${drone.id}`} onClick={() => setOpenMenu(null)} className="agri-global-nav__mega-product">
                    <span className="agri-global-nav__mega-product-image">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <img src={drone.image} alt={drone.name} />
                    </span>
                    <span className="agri-global-nav__mega-product-meta">
                      <span>{drone.brand} / {drone.tank} TANK</span>
                      <strong>{drone.name}</strong>
                    </span>
                    <span className="agri-global-nav__mega-product-arrow" aria-hidden="true">↗</span>
                  </NavLink>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>

      <div ref={mobilePanelRef} id="mobile-navigation-menu" className={`agri-global-nav__mobile-menu ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen} inert={!mobileOpen}>
        <div className="agri-global-nav__mobile-inner">
          <p className="agri-global-nav__mobile-kicker">Navigate AgriDroneWorld</p>
          <div className="agri-global-nav__mobile-grid">
            {menus.map((menu) => (
              <section key={menu.label}>
                <p>{menu.label}</p>
                {menu.items.map((item) => <NavLink key={`${menu.label}-${item.label}`} to={item.to} onClick={() => setMobileOpen(false)}>{item.label}</NavLink>)}
              </section>
            ))}
          </div>
          <div className="agri-global-nav__mobile-footer">
            <button type="button" onClick={() => { setMobileOpen(false); onOpenCountryModal(); }}>Region / {selectedCountry?.name || "Choose"}</button>
            {isHome ? (
              <button type="button" onClick={() => openAssistant(menuButtonRef.current)}>Talk to Farm AI <span aria-hidden="true">↗</span></button>
            ) : (
              <Link to="/find-my-drone" onClick={openFinder}>Find my drone <span aria-hidden="true">↗</span></Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
