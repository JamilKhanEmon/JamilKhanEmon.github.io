import React, {useEffect, useState} from "react";
import {
  AUTHORED_BOOK,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_CATEGORIES
} from "../data/portfolioData";
import "./Main.scss";

const NAV_ITEMS = [
  {label: "Experience", href: "#experience"},
  {label: "Publications", href: "#publications"},
  {label: "Projects", href: "#projects"},
  {label: "Skills", href: "#skills"},
  {label: "Education", href: "#education"},
  {label: "Contact", href: "#contact"}
];

function getCvUrl() {
  const base = process.env.PUBLIC_URL || "";
  return `${base}${PROFILE.resumePdfPath}`;
}

export default function Main() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("jamil_portfolio_theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    designation: "",
    subject: "",
    message: ""
  });
  const [formState, setFormState] = useState({
    status: "idle",
    message: ""
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("jamil_portfolio_theme", theme);
    } catch (e) {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const copyText = (text, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(""), 2200);
      });
    }
  };

  const handleFormSubmit = async e => {
    e.preventDefault();
    if (formState.status === "sending") return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormState({
        status: "error",
        message: "Please fill in your name, email address, and message."
      });
      return;
    }

    setFormState({status: "sending", message: ""});

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PROFILE.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            role_or_organization:
              formData.designation.trim() || "Not specified",
            _subject:
              formData.subject.trim() ||
              `Portfolio Inquiry from ${trimmedName}`,
            _template: "table",
            message: trimmedMessage
          })
        }
      );
      const result = await response.json().catch(() => ({}));
      if (
        response.ok &&
        result.success !== "false" &&
        result.success !== false
      ) {
        setFormState({
          status: "success",
          message:
            "Thank you — your message has been sent directly to jamilkhanemon@gmail.com."
        });
        setFormData({
          name: "",
          email: "",
          designation: "",
          subject: "",
          message: ""
        });
      } else {
        throw new Error(
          result.message ||
            "Could not complete direct submission. Please use 'Compose in Gmail' below."
        );
      }
    } catch (err) {
      setFormState({
        status: "error",
        message:
          (err && err.message) ||
          "Could not reach the form relay right now. Click 'Compose in Gmail' below to send directly."
      });
    }
  };

  const buildGmailComposeHref = () => {
    const subj = encodeURIComponent(
      formData.subject.trim() ||
        `Portfolio Inquiry${
          formData.name.trim() ? ` from ${formData.name.trim()}` : ""
        }`
    );
    const senderLine = [
      formData.name.trim(),
      formData.designation.trim(),
      formData.email.trim()
    ]
      .filter(Boolean)
      .join(", ");
    const body = encodeURIComponent(
      formData.message.trim()
        ? `${formData.message.trim()}${senderLine ? `\n\n— ${senderLine}` : ""}`
        : senderLine
        ? `\n\n— ${senderLine}`
        : ""
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${subj}&body=${body}`;
  };

  const cvHref = getCvUrl();

  return (
    <div className="portfolio-root">
      {/* ==================== HEADER ==================== */}
      <header className="site-header">
        <div className="container-editorial nav-inner">
          <a href="#top" className="brand-link">
            <span className="brand-mark" aria-hidden="true">
              JK
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map(item => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <a
              href={cvHref}
              download="Md_Jamil_Khan_CV.pdf"
              className="btn-primary btn-sm btn-resume-nav"
            >
              Download CV
            </a>

            <button
              type="button"
              className="icon-btn mobile-toggle"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvHref}
              download="Md_Jamil_Khan_CV.pdf"
              className="btn-primary"
              style={{marginTop: "8px", width: "100%"}}
              onClick={() => setMobileOpen(false)}
            >
              Download CV (PDF)
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* ==================== HERO ==================== */}
        <section className="hero-section">
          <div className="container-editorial hero-grid">
            <div>
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{PROFILE.statusBadge}</span>
              </div>

              <h1 className="hero-name">{PROFILE.name}</h1>
              <p className="hero-role">{PROFILE.role}</p>

              <p className="hero-bio">{PROFILE.summary}</p>
              <p className="hero-bio">{PROFILE.secondarySummary}</p>

              <div className="hero-ctas">
                <a
                  href={cvHref}
                  download="Md_Jamil_Khan_CV.pdf"
                  className="btn-primary"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download CV</span>
                </a>
                <a
                  href={cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>View CV</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href="#projects" className="btn-secondary">
                  Projects
                </a>
                <a href="#contact" className="btn-secondary">
                  Contact
                </a>
              </div>

              <div className="social-bar">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a href="#publications" className="social-pill">
                  <span>Research (SCI Q2)</span>
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <aside className="snapshot-card" aria-label="Profile overview">
              <div className="snapshot-header">
                <h2 className="snapshot-title">At a Glance</h2>
                <span className="snapshot-loc mono">{PROFILE.location}</span>
              </div>

              <div className="snapshot-list">
                {PROFILE.snapshot.map(item => (
                  <div key={item.label} className="snapshot-item">
                    <span className="snapshot-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="snapshot-val mono"
                      >
                        {item.value} ↗
                      </a>
                    ) : (
                      <span className="snapshot-val">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="focus-wrap">
                {PROFILE.focusAreas.map(area => (
                  <span key={area} className="tag-pill">
                    {area}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ==================== EXPERIENCE ==================== */}
        <section className="section-block" id="experience">
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">Career &amp; Research</span>
              <h2 className="section-title">Work Experience</h2>
              <p className="section-desc">
                Production AI and enterprise software engineering paired with empirical machine learning research.
              </p>
            </div>

            <div className="exp-list">
              {EXPERIENCES.map(exp => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="exp-card"
                >
                  <div className="exp-top">
                    <div className="exp-org">
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          className="org-logo"
                          loading="lazy"
                        />
                      ) : (
                        <div className="org-monogram" aria-hidden="true">
                          B
                        </div>
                      )}
                      <div className="exp-title-group">
                        <h3 className="exp-role">{exp.role}</h3>
                        <p className="exp-company-line">
                          {exp.company}{" "}
                          <span className="exp-loc">· {exp.location}</span>
                        </p>
                      </div>
                    </div>
                    <span className="exp-period mono">{exp.period}</span>
                  </div>

                  <ul className="clean-list">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {exp.tags.map(tag => (
                      <span key={tag} className="tag-pill mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== PUBLICATIONS & BOOK ==================== */}
        <section className="section-block" id="publications">
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">
                Empirical Research &amp; Writing
              </span>
              <h2 className="section-title">
                Research Publications &amp; Authored Book
              </h2>
              <p className="section-desc">
                Peer-reviewed statistical machine learning, deep medical computer vision with explainable AI, and foundational systems programming literature.
              </p>
            </div>

            <div className="pub-list">
              {PUBLICATIONS.map((pub, idx) => {
                const citeKey = `cite-${idx}`;
                return (
                  <article key={pub.title} className="pub-card">
                    <div className="pub-meta-bar">
                      <span className="pub-badge">{pub.type}</span>
                      <span className="pub-year mono">{pub.year}</span>
                    </div>

                    <h3 className="pub-title">
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {pub.title}
                      </a>
                    </h3>

                    <div className="pub-venue-row">
                      {pub.logo && (
                        <img
                          src={pub.logo}
                          alt={pub.venue}
                          className="pub-venue-logo"
                          loading="lazy"
                        />
                      )}
                      <span className="pub-venue">{pub.venue}</span>
                    </div>

                    <p className="pub-summary">{pub.summary}</p>

                    <div className="tag-row">
                      {pub.metrics.map(m => (
                        <span key={m} className="metric-pill mono">
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="pub-actions">
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                      >
                        <span>{pub.linkLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => copyText(pub.citation, citeKey)}
                      >
                        {copiedKey === citeKey
                          ? "Copied ✓"
                          : "Copy Citation"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <article className="book-card">
              <div className="book-top-mobile">
                <img
                  src={AUTHORED_BOOK.cover}
                  alt={AUTHORED_BOOK.title}
                  className="book-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="pub-meta-bar" style={{marginBottom: "6px"}}>
                  <span className="pub-badge">{AUTHORED_BOOK.badge}</span>
                  <span className="pub-year mono">{AUTHORED_BOOK.year}</span>
                </div>
                <h3 className="pub-title">
                  <a
                    href={AUTHORED_BOOK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {AUTHORED_BOOK.title}
                  </a>
                </h3>
                <div className="pub-venue-row">
                  <span className="pub-venue">
                    Published by {AUTHORED_BOOK.publisher}
                  </span>
                </div>
                <p className="pub-summary" style={{marginBottom: "14px"}}>
                  {AUTHORED_BOOK.description}
                </p>
                <a
                  href={AUTHORED_BOOK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm"
                >
                  <span>{AUTHORED_BOOK.linkLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ==================== PROJECTS ==================== */}
        <section className="section-block" id="projects">
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">Systems Engineering</span>
              <h2 className="section-title">Selected Engineering Projects</h2>
              <p className="section-desc">
                Focused flagship platforms spanning multi-tenant AI SaaS, on-premise API cyber defense, and statistical Industrial and Healthcare IoT.
              </p>
            </div>

            <div className="projects-stack">
              {PROJECTS.map(proj => (
                <article key={proj.name} className="project-card-clean">
                  <div className="project-meta-top">
                    <span className="project-index mono">
                      Project {proj.index}
                    </span>
                    <span className={`status-chip ${proj.statusTone}`}>
                      {proj.statusTone === "live" && (
                        <span className="status-dot" aria-hidden="true" />
                      )}
                      <span>{proj.status}</span>
                    </span>
                  </div>

                  <div className="project-title-row">
                    <div>
                      <h3 className="project-name">{proj.name}</h3>
                      <p className="project-tagline">{proj.tagline}</p>
                    </div>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm project-live-desktop"
                      >
                        <span>{proj.liveLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>

                  <p className="project-overview">{proj.overview}</p>

                  <ul className="clean-list">
                    {proj.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="arch-section">
                    <span className="arch-heading mono">
                      System Architecture Flow
                    </span>
                    <div className="arch-steps-grid">
                      {proj.architectureSteps.map((step, sIdx) => (
                        <div key={step} className="arch-step-box">
                          <span className="arch-step-num mono">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="project-footer">
                    <div className="tag-row">
                      {proj.stack.map(tech => (
                        <span key={tech} className="tag-pill mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {proj.liveUrl && (
                    <div className="mobile-only-cta">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                        style={{width: "100%"}}
                      >
                        <span>{proj.liveLabel} (app.aistackex.com)</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== SKILLS ==================== */}
        <section className="section-block" id="skills">
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">Technical Capabilities</span>
              <h2 className="section-title">Core Skills</h2>
              <p className="section-desc">
                Core tools, statistical methods, and production frameworks applied across empirical research and deployed software.
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_CATEGORIES.map(group => (
                <div key={group.category} className="skill-card">
                  <h3 className="skill-cat-title">{group.category}</h3>
                  <div className="tag-row" style={{marginTop: 0}}>
                    {group.items.map(skill => (
                      <span key={skill} className="tag-pill mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== EDUCATION ==================== */}
        <section className="section-block" id="education">
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">Academic Foundation</span>
              <h2 className="section-title">Education</h2>
            </div>

            <div className="edu-grid">
              {EDUCATION.map(ed => (
                <article key={ed.degree} className="edu-card">
                  <div className="exp-top">
                    <div className="exp-org">
                      <img
                        src={ed.logo}
                        alt={ed.institution}
                        className="org-logo"
                        loading="lazy"
                      />
                      <div className="exp-title-group">
                        <h3 className="exp-role">{ed.degree}</h3>
                        <p className="exp-company-line">
                          {ed.institution}{" "}
                          <span className="exp-loc">· {ed.location}</span>
                        </p>
                      </div>
                    </div>
                    <span className="exp-period mono">{ed.period}</span>
                  </div>

                  {ed.badge && (
                    <div className="tag-row" style={{marginTop: "12px"}}>
                      <span className="metric-pill mono">{ed.badge}</span>
                    </div>
                  )}

                  <p className="edu-desc">{ed.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section
          className="section-block"
          id="contact"
          style={{borderBottom: "none"}}
        >
          <div className="container-editorial">
            <div className="section-head">
              <span className="section-eyebrow">Direct Communication</span>
              <h2 className="section-title">Get in Touch</h2>
              <p className="section-desc">
                Reach out regarding AI engineering, Data Science roles, research collaborations, or enterprise software discussions.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-panel">
                <div className="contact-list">
                  <div className="contact-row">
                    <div className="contact-row-info">
                      <span className="contact-row-label">Email</span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="contact-row-val mono"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => copyText(PROFILE.email, "email")}
                    >
                      {copiedKey === "email" ? "Copied ✓" : "Copy Email"}
                    </button>
                  </div>

                  <div className="contact-row">
                    <div className="contact-row-info">
                      <span className="contact-row-label">
                        Phone &amp; WhatsApp
                      </span>
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-row-val mono"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      WhatsApp ↗
                    </a>
                  </div>

                  <div className="contact-row">
                    <div className="contact-row-info">
                      <span className="contact-row-label">LinkedIn</span>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-row-val mono"
                      >
                        linkedin.com/in/jamilkhanemon
                      </a>
                    </div>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      Connect ↗
                    </a>
                  </div>
                </div>

                <div className="cv-download-box">
                  <h3 className="cv-box-title">Curriculum Vitae (PDF)</h3>
                  <p className="cv-box-sub">
                    Synced with my latest research publications, technical stack, and engineering experience.
                  </p>
                  <div className="cv-box-actions">
                    <a
                      href={cvHref}
                      download="Md_Jamil_Khan_CV.pdf"
                      className="btn-primary btn-sm"
                    >
                      Download CV
                    </a>
                    <a
                      href={cvHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      View PDF ↗
                    </a>
                  </div>
                </div>
              </div>

              <form className="form-panel" onSubmit={handleFormSubmit}>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Dr. / Hiring Team"
                      value={formData.name}
                      onChange={e =>
                        setFormData({...formData, name: e.target.value})
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={e =>
                        setFormData({...formData, email: e.target.value})
                      }
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-designation" className="form-label">
                      Designation / Organization
                    </label>
                    <input
                      id="contact-designation"
                      type="text"
                      className="form-input"
                      placeholder="CTO / Recruiter, Company"
                      value={formData.designation}
                      onChange={e =>
                        setFormData({...formData, designation: e.target.value})
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      className="form-input"
                      placeholder="Role opportunity / Collaboration"
                      value={formData.subject}
                      onChange={e =>
                        setFormData({...formData, subject: e.target.value})
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    className="form-textarea"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={e =>
                      setFormData({...formData, message: e.target.value})
                    }
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={formState.status === "sending"}
                  >
                    {formState.status === "sending"
                      ? "Sending..."
                      : "Send Message"}
                  </button>
                  <a
                    href={buildGmailComposeHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Compose in Gmail</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                {formState.status === "success" && (
                  <div className="form-feedback ok" role="status">
                    {formState.message}
                  </div>
                )}
                {formState.status === "error" && (
                  <div className="form-feedback err" role="alert">
                    {formState.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="container-editorial footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
          <span className="mono">
            {PROFILE.location} · {PROFILE.email}
          </span>
        </div>
      </footer>
    </div>
  );
}
