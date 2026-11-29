import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";
import "./FarmAICopilot.css";

function makeReply(message, countryName) {
  const query = message.toLowerCase();

  if (query.includes("mission") || query.includes("spray") || query.includes("plan")) {
    return {
      text: `We can outline the questions for a ${countryName} field mission: crop and growth stage, field area and boundaries, task, aircraft, and operating conditions. This preview does not create flight paths or confirm that a spray is permitted.`,
      links: [
        { label: "Read the buying guide", to: "/buying-guide" },
        { label: "Check drone laws", to: "/laws" },
      ],
    };
  }

  if (query.includes("compare") || query.includes("model") || query.includes("which drone")) {
    return {
      text: `The ${countryName} catalog can be compared by tank size, stated coverage, certification, and listed price. Tell me the models you are considering and the job you need them to do.`,
      links: [{ label: "Open drone comparison", to: "/compare" }],
    };
  }

  if (query.includes("drone") || query.includes("farm") || query.includes("crop") || query.includes("field")) {
    return {
      text: `I can help you narrow the ${countryName} catalog. The useful starting points are crop, farm size, main task, and budget. Add those details here, or use the country-specific finder for a guided shortlist.`,
      links: [
        { label: "Find my drone", to: "/find-my-drone" },
        { label: "Browse drone reviews", to: "/reviews" },
      ],
    };
  }

  return {
    text: "I can help with a drone shortlist, a model comparison, or a mission outline. What crop, field size, or task should we start with?",
    links: [
      { label: "Find my drone", to: "/find-my-drone" },
      { label: "Compare models", to: "/compare" },
    ],
  };
}

export default function FarmAICopilot({ selectedCountryCode }) {
  const country = getCountryByCode(selectedCountryCode);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: "Hello. I am your Farm AI assistant. Ask me about drones, comparisons, or field missions.",
    },
  ]);
  const heroRef = useRef(null);
  const inputRef = useRef(null);
  const messageListRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(replyTimerRef.current), []);

  useEffect(() => {
    const focusFieldAssistant = () => {
      const input = inputRef.current;
      if (!input) return;
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      input.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => input.focus(), reduceMotion ? 0 : 280);
    };

    window.addEventListener("farm-ai:open", focusFieldAssistant);
    return () => window.removeEventListener("farm-ai:open", focusFieldAssistant);
  }, []);

  useEffect(() => {
    if (!heroRef.current || !("IntersectionObserver" in window)) {
      setIsHeroVisible(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (rawMessage) => {
    const text = rawMessage.trim();
    if (!text || isTyping) return;

    setMessages((current) => [...current, { id: `${Date.now()}-user`, role: "user", text }]);
    setDraft("");
    setIsTyping(true);
    replyTimerRef.current = window.setTimeout(() => {
      const reply = makeReply(text, country.name);
      setMessages((current) => [...current, { id: `${Date.now()}-assistant`, role: "assistant", ...reply }]);
      setIsTyping(false);
    }, 520);
  };

  const chat = (
    <aside className={`farm-ai__inline-chat ${isTyping ? "is-responding" : ""}`} aria-label={"Farm AI conversation for " + country.name}>
      <div className="farm-ai__messages" ref={messageListRef} aria-live="polite" aria-relevant="additions text">
        {messages.map((message) => (
          <div
            key={message.id}
            className={"farm-ai__message farm-ai__message--" + message.role}
          >
            <div className="farm-ai__message-content">
              {message.id === "welcome" && (
                <div className="farm-ai__assistant-signature" aria-hidden="true">
                  <span className="farm-ai__assistant-orb">
                    <i className="farm-ai__assistant-orbit" />
                    <i className="farm-ai__assistant-orbit farm-ai__assistant-orbit--reverse" />
                    <i className="farm-ai__assistant-core" />
                  </span>
                  <span className="farm-ai__assistant-label">
                    <strong>FARM AI</strong>
                    <small>FIELD ASSISTANT / SAMPLE</small>
                  </span>
                  <span className="farm-ai__assistant-wave">
                    {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
                  </span>
                </div>
              )}
              <p>{message.text}</p>
              {message.links?.length > 0 && (
                <div className="farm-ai__reply-links">
                  {message.links.map((link) => (
                    <Link key={link.to} to={link.to}>
                      {link.label}
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="farm-ai__message farm-ai__message--assistant" role="status" aria-label="Farm AI is preparing a sample reply">
            <div className="farm-ai__typing"><i /><i /><i /></div>
          </div>
        )}
      </div>

      <form
        className="farm-ai__composer"
        onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }}
      >
        <label className="farm-ai__sr-only" htmlFor="farm-ai-message">Message Farm AI Copilot</label>
        <textarea
          ref={inputRef}
          id="farm-ai-message"
          rows={3}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              sendMessage(draft);
            }
          }}
          placeholder="Tell me about your field..."
          autoComplete="off"
        />
        <div className="farm-ai__composer-meta">
          <span>PRESS ENTER OR SEND</span>
          <button type="submit" disabled={!draft.trim() || isTyping}>
            SEND
          </button>
        </div>
        <p>Sample replies only. No farm data or live AI is connected.</p>
      </form>
    </aside>
  );
  return (
    <section className="farm-ai" aria-labelledby="farm-ai-title">
      <div className={`farm-ai__hero ${isHeroVisible ? "is-active" : ""}`} ref={heroRef}>
        <img
          className="farm-ai__photo"
          src="/assets/drones/dji-agras-t50.jpg"
          alt="Agricultural spraying drone working above a crop field at sunrise"
          fetchPriority="high"
        />
        <div className="farm-ai__scrim" />
        <div className="farm-ai__inner">
          <div className="farm-ai__hero-grid">
            <div className="farm-ai__copy">
              <p className="farm-ai__product-line">AGRIDRONEWORLD <span>/</span> FIELD AI</p>
              <h1 id="farm-ai-title">
                <span>Intelligence</span>
                <em>in the field</em>
              </h1>
              <p className="farm-ai__intro">FIELD KNOWLEDGE / CLEARER DECISIONS</p>
            </div>

          </div>

          <nav className="farm-ai__section-index" aria-label="Homepage sections">
            <p>ABOUT</p>
            <small>THE CORE OF FIELD INTELLIGENCE AND PERSPECTIVE.</small>
            <a href="#top-drones">INTRO</a>
            <a href="#market-notes">VISION</a>
            <a href="#newsletter">ESSENCE</a>
          </nav>
          {chat}
          <div className="farm-ai__reach-row">
            <Link to="/find-my-drone">FIND MY DRONE</Link>
            <a className="farm-ai__scroll-cue" href="#top-drones" aria-label="Scroll to drone picks"><i /></a>
          </div>
          <div className="farm-ai__folio" aria-hidden="true"><span /> DRONE CATALOG</div>
        </div>
      </div>
      <button
        type="button"
        className={`farm-ai__launcher ${isHeroVisible ? "is-hidden" : ""}`}
        onClick={() => {
          const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
          inputRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          inputRef.current?.focus();
        }}
        aria-hidden={isHeroVisible}
        aria-label="Go to Farm AI chat"
        tabIndex={isHeroVisible ? -1 : 0}
      >
        <span className="farm-ai__launcher-dot" />
        <span>Talk to Farm AI</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </section>
  );
}
