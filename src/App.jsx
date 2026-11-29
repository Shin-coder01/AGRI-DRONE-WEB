import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import CountryRegionModal from "./components/CountryRegionModal";
import Footer from "./components/Footer";
import Navbar from "./components/GlobalNavbar";
import AccessoriesPage from "./pages/AccessoriesPage";
import BuyingGuide from "./pages/BuyingGuide";
import ContactPage from "./pages/ContactPage";
import ComparePage from "./pages/ComparePage";
import FindMyDrone from "./pages/FindMyDrone";
import Home from "./pages/Home";
import LawsPage from "./pages/LawsPage";
import ReviewPage from "./pages/ReviewPage";
import Reviews from "./pages/Reviews";
import SearchPage from "./pages/SearchPage";
import SubsidiesPage from "./pages/SubsidiesPage";
import { countries } from "./data/countries";
import { getDroneById } from "./data/drones";
import {
  getDroneProductSchema,
  getDroneReviewSchema,
  getOrganizationSchema,
  getWebPageSchema,
  getWebsiteSchema,
  setSeo,
} from "./utils/seo";

const STORAGE_KEY = "selectedCountry";
const supportedCodes = countries.map((country) => country.code);
const ipCountryMap = {
  IN: "in",
  US: "us",
  AU: "au",
  GB: "uk",
  UK: "uk",
  BR: "br",
};

function getSavedCountry() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return supportedCodes.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveCountry(code) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    return null;
  }
}

function NotFound() {
  return (
    <section className="page-band-muted">
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="eyebrow">404</p>
        <h1 className="hero-title mt-3 text-gray-950">Page not found</h1>
        <p className="body-copy mt-4">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-primary mt-8">
          Go home
        </Link>
      </div>
    </section>
  );
}

function getRouteSeo(path, search, selectedCountryCode) {
  const country = countries.find((item) => item.code === selectedCountryCode) || countries[0];
  const baseSchemas = [getOrganizationSchema(), getWebsiteSchema()];
  const routes = {
    "/": {
      title: `Best Agriculture Drones in ${country.name} - AgriDroneWorld`,
      description: `Compare agriculture drones available in ${country.name} by price, certification, tank size, coverage, laws, and farm use case.`,
      path: "/",
      type: "website",
    },
    "/reviews": {
      title: `Agriculture Drone Reviews in ${country.name} - AgriDroneWorld`,
      description: `Browse agriculture drone reviews for ${country.name}, including prices, certifications, pros, cons, coverage, and dealer-ready buying notes.`,
      path: "/reviews",
    },
    "/search": {
      title: "Search Agriculture Drones - AgriDroneWorld",
      description: "Search agriculture drones, reviews, accessories, buying guides, laws, and subsidy information by country.",
      path: search ? `/search${search}` : "/search",
      robots: "noindex,follow",
    },
    "/buying-guide": {
      title: "Agriculture Drone Buying Guide - AgriDroneWorld",
      description: "A practical buying checklist for choosing an agriculture drone by tank size, legal certification, coverage, service support, and subsidy eligibility.",
      path: "/buying-guide",
      type: "article",
    },
    "/accessories": {
      title: "Agriculture Drone Accessories - AgriDroneWorld",
      description: `Find agriculture drone batteries, nozzles, propellers, controllers, cases, and maintenance kits with country-specific price ranges.`,
      path: "/accessories",
    },
    "/laws": {
      title: "Drone Laws by Country - AgriDroneWorld",
      description: "Check official drone law sources for agriculture drone registration, pilot licence, spraying permissions, and operating rules by country.",
      path: "/laws",
      type: "article",
    },
    "/subsidies": {
      title: "Agriculture Drone Subsidies and Grants - AgriDroneWorld",
      description: "Find agriculture drone subsidy schemes, official portals, eligibility notes, and application steps for farmers and rural operators.",
      path: "/subsidies",
      type: "article",
    },
    "/contact": {
      title: "Contact AgriDroneWorld",
      description: "Contact AgriDroneWorld with agriculture drone questions, subsidy tips, review requests, and country-specific buying queries.",
      path: "/contact",
    },
    "/compare": {
      title: `Compare Agriculture Drones in ${country.name} - AgriDroneWorld`,
      description: `Compare agriculture drones available in ${country.name} side by side by price, tank size, coverage, certification, pros, and cons.`,
      path: "/compare",
    },
    "/find-my-drone": {
      title: `Find My Agriculture Drone in ${country.name} - AgriDroneWorld`,
      description: `Answer a few farm, crop, and budget questions to get an agriculture drone recommendation for ${country.name}.`,
      path: "/find-my-drone",
    },
  };

  if (path.startsWith("/review/")) {
    const drone = getDroneById(path.replace("/review/", ""));

    if (!drone) {
      return {
        title: "Review Not Found - AgriDroneWorld",
        description: "This agriculture drone review is not available.",
        path,
        robots: "noindex,follow",
        jsonLd: baseSchemas,
      };
    }

    const title = `${drone.brand} ${drone.name} Review, Price and Specs - AgriDroneWorld`;
    const description = `${drone.name} review: ${drone.price}, ${drone.tank} tank, ${drone.coverage} coverage, ${drone.cert}, and best use cases for ${drone.bestFor}.`;

    return {
      title,
      description,
      path,
      image: drone.image,
      type: "article",
      jsonLd: [
        ...baseSchemas,
        getWebPageSchema({ title, description, path, type: "WebPage" }),
        getDroneProductSchema(drone),
        getDroneReviewSchema(drone),
      ],
    };
  }

  const route = routes[path];

  if (!route) {
    return {
      title: "Page Not Found - AgriDroneWorld",
      description: "The page you are looking for does not exist on AgriDroneWorld.",
      path,
      robots: "noindex,follow",
      jsonLd: baseSchemas,
    };
  }

  return {
    ...route,
    jsonLd: [
      ...baseSchemas,
      getWebPageSchema({
        title: route.title,
        description: route.description,
        path: route.path,
        type: route.type === "article" ? "Article" : "WebPage",
      }),
    ],
  };
}

function useSeoMetadata(selectedCountryCode) {
  const location = useLocation();

  useEffect(() => {
    setSeo(getRouteSeo(location.pathname, location.search, selectedCountryCode));
  }, [location.pathname, location.search, selectedCountryCode]);
}

function useScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [location.pathname, location.search]);
}

export default function App() {
  const savedCountry = getSavedCountry();
  const [selectedCountryCode, setSelectedCountryCode] = useState(() => savedCountry || "in");
  const [showCountryModal, setShowCountryModal] = useState(true);
  const [isCountryModalClosing, setIsCountryModalClosing] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [detectedCountryCode, setDetectedCountryCode] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  useSeoMetadata(selectedCountryCode);
  useScrollReveal();

  const dismissCountryModal = useCallback(() => {
    setIsCountryModalClosing(true);
    window.setTimeout(() => {
      setShowCountryModal(false);
      setIsCountryModalClosing(false);
    }, 200);
  }, []);

  const handleCountrySelect = useCallback((code) => {
    if (!supportedCodes.includes(code)) return;
    setSelectedCountryCode(code);
    saveCountry(code);
    dismissCountryModal();
    if (pendingNavigation) {
      navigate(pendingNavigation);
      setPendingNavigation(null);
    }
  }, [dismissCountryModal, navigate, pendingNavigation]);

  const openCountryModal = useCallback((nextPath = null) => {
    setPendingNavigation(nextPath);
    setIsCountryModalClosing(false);
    setShowCountryModal(true);
  }, []);

  const closeCountryModal = useCallback(() => {
    setPendingNavigation(null);
    dismissCountryModal();
  }, [dismissCountryModal]);

  useEffect(() => {
    if (getSavedCountry()) return undefined;

    const controller = new AbortController();
    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const detectedCode = ipCountryMap[data?.country_code?.toUpperCase?.()];
        if (detectedCode && supportedCodes.includes(detectedCode)) {
          setDetectedCountryCode(detectedCode);
          setSelectedCountryCode(detectedCode);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const routeProps = useMemo(
    () => ({ selectedCountryCode, onCountrySelect: handleCountrySelect }),
    [selectedCountryCode, handleCountrySelect]
  );

  return (
    <div className="min-h-screen bg-[#fbfcfb] font-sans text-gray-900">
      <Navbar
        hasSelectedCountry={Boolean(getSavedCountry())}
        selectedCountryCode={selectedCountryCode}
        onOpenCountryModal={openCountryModal}
      />
      <main>
        <Routes>
          <Route path="/" element={<Home {...routeProps} />} />
          <Route path="/reviews" element={<Reviews {...routeProps} />} />
          <Route path="/search" element={<SearchPage {...routeProps} />} />
          <Route path="/review/:id" element={<ReviewPage {...routeProps} />} />
          <Route path="/accessories" element={<AccessoriesPage {...routeProps} />} />
          <Route path="/buying-guide" element={<BuyingGuide />} />
          <Route path="/laws" element={<LawsPage />} />
          <Route path="/subsidies" element={<SubsidiesPage />} />
          <Route path="/contact" element={<ContactPage {...routeProps} />} />
          <Route path="/compare" element={<ComparePage {...routeProps} />} />
          <Route path="/find-my-drone" element={<FindMyDrone {...routeProps} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {showCountryModal && (
        <CountryRegionModal
          selectedCountryCode={selectedCountryCode}
          detectedCountryCode={detectedCountryCode}
          isClosing={isCountryModalClosing}
          onSelect={handleCountrySelect}
          onClose={closeCountryModal}
          required={!savedCountry}
        />
      )}
    </div>
  );
}
