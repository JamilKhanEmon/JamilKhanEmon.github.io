import React, {useMemo, useState} from "react";
import {usePortfolio} from "../../contexts/PortfolioContext";
import "./MachineView.scss";

const FILTERS = ["ALL", "EXPERIENCE", "PROJECTS", "PUBLICATIONS"];

/**
 * Machine-readable wireframe & raw JSON telemetry view for AI agents and bots.
 */
export default function MachineView({activeRoom, onSwitchHuman}) {
  const {portfolio} = usePortfolio();
  const [filter, setFilter] = useState("ALL");
  const [copied, setCopied] = useState(false);

  const machinePayload = useMemo(() => {
    const base = {
      schema: "https://schema.org/Person",
      mode: "MACHINE_TELEMETRY_V2",
      active_room: activeRoom.toUpperCase(),
      identity: {
        name: "Md. Jamil Khan",
        handle: portfolio.greeting.username,
        role: "Full Stack AI & Automation Engineer",
        summary: portfolio.greeting.subTitle,
        contact: portfolio.contactInfo,
        social: portfolio.socialMediaLinks
      },
      rooms: {
        study_room: "Coding Desk, Interactive CLI Terminal, Q1/Q2 Journals & Book",
        bedroom: "Night Lamp Ambiance, Skills Bento & Academic Background",
        balcony: "Star Mesh Sky, Coffee Corner & Exit Door"
      }
    };

    if (filter === "ALL" || filter === "EXPERIENCE") {
      base.experience = portfolio.workExperiences.experience.map(e => ({
        role: e.role,
        company: e.company,
        period: e.date,
        summary: e.desc,
        highlights: e.descBullets || []
      }));
    }

    if (filter === "ALL" || filter === "PROJECTS") {
      base.projects = portfolio.bigProjects.projects.map(p => ({
        name: p.projectName,
        description: p.projectDesc
      }));
    }

    if (filter === "ALL" || filter === "PUBLICATIONS") {
      base.publications_and_books =
        portfolio.achievementSection.achievementsCards.map(a => ({
          title: a.title,
          details: a.subtitle,
          links: a.footerLink || []
        }));
    }

    return base;
  }, [activeRoom, filter, portfolio]);

  const jsonOutput = useMemo(
    () => JSON.stringify(machinePayload, null, 2),
    [machinePayload]
  );

  const handleCopyForLLM = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(jsonOutput);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setCopied(false);
    }
  };

  return (
    <section className="machine-view" aria-label="Machine-readable portfolio view">
      <div className="machine-grid-bg" aria-hidden="true" />
      <div className="machine-container">
        <div className="machine-header">
          <div>
            <span className="machine-badge">SYSTEM // MACHINE_MODE_ACTIVE</span>
            <h1>jamil.protocol — Structured AI Spec</h1>
            <p>
              Wireframe telemetry &amp; machine-readable portfolio index for LLMs,
              crawlers, and automated engineering evaluations.
            </p>
          </div>
          <div className="machine-actions">
            <button
              type="button"
              className="machine-btn primary"
              onClick={handleCopyForLLM}
            >
              {copied ? "Copied JSON!" : "Copy for LLM"}
            </button>
            <button
              type="button"
              className="machine-btn ghost"
              onClick={onSwitchHuman}
            >
              Return to HUMAN
            </button>
          </div>
        </div>

        <div className="machine-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              type="button"
              className={`machine-filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="machine-blueprint">
          <div className="machine-terminal-bar">
            <span>GET /api/v2/jamil-khan?scope={filter.toLowerCase()}</span>
            <span>200 OK • application/json</span>
          </div>
          <pre className="machine-pre">{jsonOutput}</pre>
        </div>
      </div>
    </section>
  );
}
