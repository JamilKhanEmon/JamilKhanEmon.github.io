import React, {useContext, useState} from "react";
import StyleContext from "../../contexts/StyleContext";
import {usePortfolio} from "../../contexts/PortfolioContext";
import "./PersonalStudioHero.scss";

const ROOMS = [
  {
    id: "study",
    label: "Study Room",
    tag: "01 // STUDY ROOM",
    title: "Where AI Agents & Systems Are Built",
    desc: "Late-night coding desk, Q1/Q2 research shelf, and multi-agent pipelines.",
    hotspots: [
      {label: "Explore Projects", target: "#projects", icon: "fa-code"},
      {label: "Publications & Book", target: "#publications", icon: "fa-book"}
    ]
  },
  {
    id: "bedroom",
    label: "Bedroom",
    tag: "02 // BEDROOM",
    title: "Quiet Thinking & Research Corner",
    desc: "Warm lamp light, academic milestones, and engineering experience.",
    hotspots: [
      {label: "View Experience", target: "#experience", icon: "fa-briefcase"},
      {label: "Education", target: "#education", icon: "fa-graduation-cap"}
    ]
  },
  {
    id: "balcony",
    label: "Balcony",
    tag: "03 // BALCONY",
    title: "Night Sky, Coffee & Direct Contact",
    desc: "Step out to the balcony to connect—or use the Exit Door for my resume.",
    hotspots: [
      {label: "Contact & WhatsApp", target: "#contact", icon: "fa-paper-plane"}
    ]
  }
];

/**
 * Fast 2.5D mouse-parallax personal home studio inspired by basement.studio.
 */
export default function PersonalStudioHero({
  activeRoom,
  onSelectRoom,
  showExitModal,
  onToggleExitModal
}) {
  const {isDark} = useContext(StyleContext);
  const {
    portfolio: {greeting, contactInfo}
  } = usePortfolio();
  const [parallax, setParallax] = useState({x: 0, y: 0});

  const currentRoom = ROOMS.find(r => r.id === activeRoom) || ROOMS[0];

  const handleMouseMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({x: nx, y: ny});
  };

  const handleMouseLeave = () => {
    setParallax({x: 0, y: 0});
  };

  const scrollToSection = selector => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({behavior: "smooth"});
    }
  };

  return (
    <section
      className={`personal-studio ${isDark ? "dark" : "light"} room-${activeRoom}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive Personal Home Studio"
    >
      {/* Background atmospheric depth layer */}
      <div
        className="studio-layer studio-bg"
        style={{
          transform: `translate3d(${(parallax.x * -10).toFixed(1)}px, ${(
            parallax.y * -8
          ).toFixed(1)}px, 0)`
        }}
      >
        <div className="studio-ambient-glow" />
        <div className="studio-grid-floor" />
      </div>

      {/* Midground 2.5D Room Architecture SVG */}
      <div
        className="studio-layer studio-mid"
        style={{
          transform: `translate3d(${(parallax.x * -18).toFixed(1)}px, ${(
            parallax.y * -12
          ).toFixed(1)}px, 0)`
        }}
      >
        <svg
          viewBox="0 0 1120 440"
          className="studio-scene-svg"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wallShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="warmLamp" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cyanScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Back Studio Wall */}
          <rect x="40" y="24" width="1040" height="350" rx="18" fill="url(#wallShadow)" stroke="rgba(148,163,184,0.12)" />

          {/* Neon "jamil." Wall Sign */}
          <text
            x="840"
            y="108"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="44"
            fontWeight="700"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1.4"
            className="neon-sign"
          >
            jamil.
          </text>

          {/* Left Bookshelf (Study Room) */}
          <g className={`room-zone ${activeRoom === "study" ? "active" : ""}`}>
            <rect x="86" y="72" width="170" height="240" rx="8" fill="#111827" stroke="rgba(99,102,241,0.35)" />
            <line x1="86" y1="148" x2="256" y2="148" stroke="rgba(251,191,36,0.35)" strokeWidth="3" />
            <line x1="86" y1="226" x2="256" y2="226" stroke="rgba(251,191,36,0.35)" strokeWidth="3" />
            {/* Books & Journals */}
            <rect x="104" y="100" width="18" height="46" rx="2" fill="#6366f1" />
            <rect x="126" y="106" width="16" height="40" rx="2" fill="#00e5ff" opacity="0.85" />
            <rect x="148" y="96" width="22" height="50" rx="2" fill="#f472b6" opacity="0.85" />
            <rect x="182" y="172" width="54" height="52" rx="4" fill="#1e293b" stroke="#00e5ff" strokeWidth="1.2" />
            {/* Study Desk & Monitor */}
            <rect x="305" y="242" width="220" height="12" rx="4" fill="#334155" />
            <line x1="325" y1="254" x2="325" y2="352" stroke="#475569" strokeWidth="5" />
            <line x1="505" y1="254" x2="505" y2="352" stroke="#475569" strokeWidth="5" />
            <rect x="360" y="172" width="110" height="66" rx="6" fill="#0f172a" stroke="#00e5ff" strokeWidth="2" />
            <rect x="368" y="180" width="94" height="50" rx="3" fill="url(#cyanScreen)" />
          </g>

          {/* Center Bedroom Corner */}
          <g className={`room-zone ${activeRoom === "bedroom" ? "active" : ""}`}>
            <rect x="565" y="256" width="190" height="56" rx="10" fill="#1e293b" stroke="rgba(129,140,248,0.35)" />
            <rect x="578" y="236" width="44" height="20" rx="6" fill="#4f46e5" opacity="0.8" />
            {/* Warm Night Lamp */}
            <polygon points="785,180 745,260 825,260" fill="url(#warmLamp)" />
            <rect x="772" y="162" width="26" height="22" rx="5" fill="#fbbf24" opacity="0.85" />
            <line x1="785" y1="184" x2="785" y2="256" stroke="#64748b" strokeWidth="3" />
          </g>

          {/* Right Balcony & Exit Door */}
          <g className={`room-zone ${activeRoom === "balcony" ? "active" : ""}`}>
            <rect x="850" y="146" width="190" height="208" rx="10" fill="#020617" stroke="rgba(0,229,255,0.4)" strokeWidth="1.6" />
            {/* Balcony Stars */}
            <circle cx="890" cy="182" r="2" fill="#00e5ff" />
            <circle cx="965" cy="170" r="2.2" fill="#818cf8" />
            <circle cx="1005" cy="205" r="1.8" fill="#ffffff" />
            {/* Railing */}
            <line x1="850" y1="286" x2="1040" y2="286" stroke="#64748b" strokeWidth="3" />
            <line x1="885" y1="286" x2="885" y2="354" stroke="#475569" strokeWidth="2.5" />
            <line x1="945" y1="286" x2="945" y2="354" stroke="#475569" strokeWidth="2.5" />
            <line x1="1005" y1="286" x2="1005" y2="354" stroke="#475569" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      {/* Foreground HUD Overlay */}
      <div
        className="studio-hud"
        style={{
          transform: `translate3d(${(parallax.x * 6).toFixed(1)}px, ${(
            parallax.y * 4
          ).toFixed(1)}px, 0)`
        }}
      >
        <div className="studio-room-tabs" role="tablist" aria-label="Rooms">
          {ROOMS.map(room => (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={activeRoom === room.id}
              className={`room-tab-btn ${activeRoom === room.id ? "active" : ""}`}
              onClick={() => onSelectRoom(room.id)}
            >
              {room.label}
            </button>
          ))}
          <button
            type="button"
            className="room-tab-btn exit-door-btn"
            onClick={() => onToggleExitModal(true)}
          >
            <i className="fas fa-door-open" /> Exit Door
          </button>
        </div>

        <div className="studio-info-card">
          <span className="studio-tag">{currentRoom.tag}</span>
          <h2>{currentRoom.title}</h2>
          <p>{currentRoom.desc}</p>
          <div className="studio-hotspots">
            {currentRoom.hotspots.map(spot => (
              <button
                key={spot.label}
                type="button"
                className="hotspot-btn"
                onClick={() => scrollToSection(spot.target)}
              >
                <i className={`fas ${spot.icon}`} />
                <span>{spot.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Exit Door Modal */}
      {showExitModal && (
        <div
          className="exit-modal-backdrop"
          onClick={() => onToggleExitModal(false)}
        >
          <div className="exit-modal-card" onClick={e => e.stopPropagation()}>
            <span className="studio-tag">EXIT // STEP OUT</span>
            <h3>Thanks for Visiting Jamil&apos;s Studio</h3>
            <p>
              Grab my resume or reach out directly before stepping out.
            </p>
            <div className="exit-modal-actions">
              {greeting.resumeLink && (
                <a
                  href={greeting.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exit-btn primary"
                >
                  Download Resume
                </a>
              )}
              <a
                href={`mailto:${contactInfo.email_address}`}
                className="exit-btn ghost"
              >
                Email Jamil
              </a>
              <button
                type="button"
                className="exit-btn ghost"
                onClick={() => onToggleExitModal(false)}
              >
                Step Back Inside
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
