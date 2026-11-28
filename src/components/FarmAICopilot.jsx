import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { getCountryByCode } from "../data/countries";
import { drones } from "../data/drones";
import "./FarmAICopilot.css";

const suggestedPrompts = [
  { label: "Find my drone", prompt: "Help me find the right drone for my farm" },
  { label: "Plan a mission", prompt: "Help me plan an agriculture drone mission" },
  { label: "Compare models", prompt: "Help me compare agriculture drone models" },
];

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

function FieldContours() {
  return (
    <svg className="farm-ai__contours" viewBox="0 0 600 500" aria-hidden="true">
      <path d="M28 247C94 112 216 50 334 83c127 36 178 160 237 189M15 284C88 147 212 83 330 116c126 35 182 159 252 187M11 323C83 181 211 119 327 151c123 34 180 158 255 186M21 360C93 215 207 154 324 187c120 34 183 159 247 188M46 394C116 253 209 191 319 224c117 35 174 156 222 184" />
      <path d="M40 153C149 71 252 63 339 93c96 33 136 102 206 144M30 181C144 98 249 91 334 122c91 33 139 101 216 143M55 210C159 130 254 123 332 151c83 30 136 95 214 137" />
      <path d="M168 45C211 101 220 156 202 218c-16 56-2 104 43 158M241 32C278 94 283 148 264 207c-17 56-5 105 38 158M317 38C346 95 346 147 329 200c-17 53-9 103 25 152" />
    </svg>
  );
}

function ChatMark() {
  return (
    <span className="farm-ai__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M5 17.5c4.1-.4 8.3-3.5 10.2-8.6M8.2 7.1c3.7-.6 6.2.3 7.2 2.4 1.4 2.8-.2 6.2-3.2 8.5M5.6 12c1.4-2.3 3.3-3.8 5.7-4.6M16.7 6.1l1.1-2.2M18.2 11l2.4-.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function FarmAICopilot({ selectedCountryCode }) {
  const country = getCountryByCode(selectedCountryCode);
  const [isOpen, setIsOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: "I’m Farm AI Copilot. I can help you find a drone, compare models, or shape a mission brief. What are you working on?",
    },
  ]);
  const triggerRef = useRef(null);
  const heroRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const messageListRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(replyTimerRef.current), []);

  useEffect(() => {
    const openFromNavigation = (event) => {
      triggerRef.current = event.detail?.trigger || null;
      setIsOpen(true);
    };

    window.addEventListener("farm-ai:open", openFromNavigation);
    return () => window.removeEventListener("farm-ai:open", openFromNavigation);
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
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 380);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        window.setTimeout(() => triggerRef.current?.focus(), 60);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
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
  }, [isOpen]);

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

  const openWithPrompt = (prompt, event) => {
    triggerRef.current = event.currentTarget;
    setIsOpen(true);
    window.setTimeout(() => sendMessage(prompt), 120);
  };

  const closeChat = () => {
    setIsOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 60);
  };

  const chat = (
    <>
      <button
        type="button"
        className={`farm-ai__veil ${isOpen ? "is-open" : ""}`}
        aria-label="Close Farm AI Copilot"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={closeChat}
      />
      <aside
        ref={panelRef}
        className={`farm-ai__chat ${isOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="farm-ai-chat-title"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <header className="farm-ai__chat-head">
          <div className="farm-ai__chat-brand">
            <ChatMark />
            <div>
              <h2 id="farm-ai-chat-title">Farm AI Copilot</h2>
              <p><span className="farm-ai__online-dot" /> Sample mode · {country.name}</p>
            </div>
          </div>
          <button type="button" className="farm-ai__close" aria-label="Close Farm AI Copilot" onClick={closeChat}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </header>

        <div className="farm-ai__messages" ref={messageListRef} aria-live="polite" aria-relevant="additions text">
          <p className="farm-ai__thread-note">FIELD DESK <span>·</span> DEMO CONVERSATION</p>
          {messages.map((message) => (
            <div key={message.id} className={`farm-ai__message farm-ai__message--${message.role}`}>
              {message.role === "assistant" && <ChatMark />}
              <div className="farm-ai__message-content">
                <p>{message.text}</p>
                {message.links?.length > 0 && (
                  <div className="farm-ai__reply-links">
                    {message.links.map((link) => (
                      <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}>
                        {link.label}
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {messages.length === 1 && !isTyping && (
            <div className="farm-ai__suggestions" aria-label="Suggested questions">
              {suggestedPrompts.map((item) => (
                <button key={item.label} type="button" onClick={() => sendMessage(item.prompt)}>
                  {item.label}
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              ))}
            </div>
          )}
          {isTyping && (
            <div className="farm-ai__message farm-ai__message--assistant" role="status" aria-label="Farm AI is preparing a sample reply">
              <ChatMark />
              <div className="farm-ai__typing"><i /><i /><i /></div>
            </div>
          )}
        </div>

        <form className="farm-ai__composer" onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }}>
          <label className="farm-ai__sr-only" htmlFor="farm-ai-message">Message Farm AI Copilot</label>
          <div className="farm-ai__input-wrap">
            <input
              ref={inputRef}
              id="farm-ai-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about your farm or a drone…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message" disabled={!draft.trim() || isTyping}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <p>Sample replies only. No farm data or live AI is connected.</p>
        </form>
      </aside>
    </>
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
              <p className="farm-ai__product-line"><ChatMark /> AgriDroneWorld <span>/</span> FARM AI COPILOT</p>
              <h1 id="farm-ai-title">
                <span>Intelligence</span>
                <span>in every</span>
                <em>acre.</em>
              </h1>
              <p className="farm-ai__intro">Ask a question. Explore the aircraft. See your next field decision in a new light.</p>
              <div className="farm-ai__actions">
                <button ref={triggerRef} type="button" className="farm-ai__primary" onClick={() => setIsOpen(true)} aria-haspopup="dialog" aria-expanded={isOpen}>
                  Talk to Farm AI
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <Link className="farm-ai__secondary" to="/find-my-drone">Find my drone</Link>
              </div>
              <div className="farm-ai__prompt-row" aria-label="Try a Farm AI Copilot prompt">
                {suggestedPrompts.map((item) => (
                  <button key={item.label} type="button" onClick={(event) => openWithPrompt(item.prompt, event)} aria-haspopup="dialog">
                    {item.label}
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                ))}
              </div>
            </div>

            <div className="farm-ai__scene" role="img" aria-label="Illustrative field map and drone preview, not live telemetry">
              <div className="farm-ai__scene-orbit" />
              <FieldContours />
              <svg className="farm-ai__flight-path" viewBox="0 0 500 400" aria-hidden="true">
                <path d="M54 316c63-31 42-98 101-126s82 37 126 6 34-105 90-111 63 50 101 28" />
                <path d="M88 349c59-49 32-101 92-138s82 32 121 1 43-98 91-104 64 39 88 21" />
              </svg>
              <div className="farm-ai__scene-label farm-ai__scene-label--top"><span /> ILLUSTRATIVE FIELD MAP</div>
              <div className="farm-ai__scene-coordinate">FIELD 04 <span>·</span> ROUTE PREVIEW</div>
              <div className="farm-ai__scene-pin" />
              <div className="farm-ai__scene-note">
                <span>FARM AI COPILOT</span>
                <strong>Find your aircraft.<br />See what fits.</strong>
                <small>Sample interface · not live telemetry</small>
              </div>
              <div className="farm-ai__scene-scale" aria-hidden="true"><i /><i /><i /></div>
            </div>
          </div>

          <div className="farm-ai__bottom-rail">
            <span>FIELD INTELLIGENCE / {country.name.toUpperCase()}</span>
            <a className="farm-ai__scroll-cue" href="#top-drones">SCROLL TO DISCOVER <i /></a>
            <span>AGRIDRONEWORLD</span>
          </div>
        </div>
      </div>
      {createPortal(chat, document.body)}
      <button
        type="button"
        className={`farm-ai__launcher ${isOpen || isHeroVisible ? "is-hidden" : ""}`}
        onClick={(event) => { triggerRef.current = event.currentTarget; setIsOpen(true); }}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-hidden={isOpen || isHeroVisible}
        aria-label="Open Farm AI Copilot"
        tabIndex={isOpen || isHeroVisible ? -1 : 0}
      >
        <span className="farm-ai__launcher-dot" />
        <span>Talk to Farm AI</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </section>
  );
}
