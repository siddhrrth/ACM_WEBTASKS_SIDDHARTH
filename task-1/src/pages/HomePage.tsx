import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Code2, Award } from 'lucide-react';
import {
  CHAPTER_INFO,
  CHAPTER_METRICS,
  CHAPTER_EVENTS,
  SIG_DOMAINS,
  FEATURED_PROJECTS,
  CHAPTER_ACHIEVEMENTS,
  CORE_MEMBERS,
  FACULTY_MEMBERS,
} from '../data/chapterData';
import { ChapterDiagram } from '../components/ChapterDiagram';
import { ClosingCta } from '../components/ClosingCta';
import './HomePage.css';

function getInitials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function HomePage() {
  const [selectedSigIndex, setSelectedSigIndex] = useState(0);
  const activeSig = SIG_DOMAINS[selectedSigIndex];

  const upcomingEvents = CHAPTER_EVENTS.filter((ev) => ev.status === 'Upcoming Cycle');
  const featuredTeam = [
    CORE_MEMBERS[0], // Anaswara A - Chair
    FACULTY_MEMBERS[0], // Dr. Geetha M - Faculty Sponsor
    CORE_MEMBERS[1], // Sanjay - Vice Chair (SIG AI)
    CORE_MEMBERS[6], // Semin - Cyber SIG Lead
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="band-ink hero-band grid-dots-dark">
        <div className="shell-dark hero-grid">
          <div className="hero-content hero-stagger">
            <div className="hero-eyebrow-row">
              <span className="eyebrow">
                ACM Student Chapter · {CHAPTER_INFO.campus}
              </span>
              <span className="badge badge-ink">EST. {CHAPTER_INFO.established}</span>
            </div>

            <h1 className="hero-title">
              Advancing computing craft and peer research at Amritapuri.
            </h1>

            <p className="hero-description">
              The official student chapter of the Association for Computing Machinery at{' '}
              <strong>Amrita Vishwa Vidyapeetham, Amritapuri</strong>. We organize
              hands-on Special Interest Groups, national hackathons, and foundational
              engineering tracks built by students, for students.
            </p>

            <div className="hero-actions">
              <Link to="/about" className="btn btn-primary">
                Explore ACM
                <ArrowRight size={16} />
              </Link>
              <Link to="/join" className="btn btn-ghost-dark">
                Become a Member
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="hero-meta-strip">
              <span>{CHAPTER_INFO.institution}</span>
              <span>{CHAPTER_INFO.location}</span>
              <span>{CHAPTER_INFO.coordinates}</span>
            </div>
          </div>

          <div className="hero-diagram-wrap" data-reveal data-reveal-delay="1">
            <ChapterDiagram />
          </div>
        </div>
      </section>

      {/* 2. METRICS STRIP */}
      <section className="band-surface">
        <div className="shell metrics-grid">
          {CHAPTER_METRICS.map((metric, idx) => (
            <div
              key={metric.index}
              className="metric-cell"
              data-reveal
              data-reveal-delay={String(idx % 3)}
            >
              <span className="mono-meta">{metric.index}</span>
              <strong className="metric-value">{metric.value}</strong>
              <span className="metric-label">{metric.label}</span>
              <p className="metric-detail">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHORT CHAPTER INTRODUCTION */}
      <section className="band-light">
        <div className="shell intro-split" data-reveal>
          <div className="intro-left">
            <span className="eyebrow">01 / Chapter Overview</span>
            <h2 className="section-title">
              Peer-led technical education grounded in shipping real systems.
            </h2>
          </div>

          <div className="intro-right">
            <p className="section-lead">
              Founded in 2021 at Amrita Vishwa Vidyapeetham, Amritapuri, our chapter
              bridges classroom computer science theory and hands-on engineering. Rather
              than passive lectures, members collaborate across four active Special
              Interest Groups, national hackathons, and competitive programming tracks.
            </p>
            <div className="intro-callouts">
              <div className="intro-callout-cell">
                <span className="badge badge-verified">National Honor</span>
                <p>
                  Recipient of the <strong>ACM India Outstanding Chapter Activities Award</strong>{' '}
                  for sustained student engagement and technical programming.
                </p>
              </div>
              <div className="intro-callout-cell">
                <span className="badge badge-acm">Open Onboarding</span>
                <p>
                  Structured <strong>First-Year Bridge Courses</strong> and guided SIG
                  starter tasks welcome beginners and experienced builders alike.
                </p>
              </div>
            </div>
            <Link to="/about" className="text-arrow-link">
              Read about our mission and culture <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED UPCOMING EVENTS */}
      <section className="band-surface">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">02 / Upcoming Schedule</span>
              <h2 className="section-title">Featured upcoming programs.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Recurring academic-cycle programs and open labs. Entries below carry
                explicit placeholder status until official 2026–27 dates are published.
              </p>
              <Link to="/events" className="text-arrow-link">
                View upcoming schedule & past archive <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="events-preview-grid">
            {upcomingEvents.map((ev, idx) => (
              <article
                key={ev.id}
                className="event-preview-card"
                data-reveal
                data-reveal-delay={String(idx)}
              >
                <div className="event-preview-top">
                  <span className="mono-meta">{ev.index} // {ev.category}</span>
                  <span className="badge badge-placeholder">Upcoming Placeholder</span>
                </div>
                <h3>{ev.title}</h3>
                <p className="event-preview-summary">{ev.summary}</p>
                <dl className="event-meta-list">
                  <div>
                    <dt>Schedule</dt>
                    <dd>{ev.dateLabel}</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>{ev.format}</dd>
                  </div>
                  <div>
                    <dt>Audience</dt>
                    <dd>{ev.audience}</dd>
                  </div>
                </dl>
                <div className="event-preview-footer">
                  <Link to="/events" className="text-arrow-link">
                    <Calendar size={14} /> Inspect details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTRODUCTION TO TECHNICAL DOMAINS & SIGs */}
      <section className="band-light">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">03 / Technical Domains & SIGs</span>
              <h2 className="section-title">Four active labs and a competitive track.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Every student enters a focused Special Interest Group where upper-year
                leads, faculty mentors, and peers learn by building working systems.
              </p>
              <Link to="/sigs" className="text-arrow-link">
                Explore all technical domains <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="sig-explorer">
            <div className="sig-tabs" role="tablist" aria-label="Chapter Special Interest Groups">
              {SIG_DOMAINS.map((sig, idx) => {
                const isActive = idx === selectedSigIndex;
                return (
                  <button
                    key={sig.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`sig-tab-btn ${isActive ? 'sig-tab-active' : ''}`}
                    onClick={() => setSelectedSigIndex(idx)}
                  >
                    <span className="sig-tab-code">{sig.code}</span>
                    <span className="sig-tab-name">{sig.name}</span>
                  </button>
                );
              })}
            </div>

            <div key={activeSig.id} className="sig-panel panel-animate" role="tabpanel">
              <div className="sig-panel-head">
                <span className="eyebrow">{activeSig.code}</span>
                <h3>{activeSig.name}</h3>
                <p>{activeSig.description}</p>
              </div>

              <div className="sig-panel-columns">
                <div>
                  <span className="mono-meta">Core Activities</span>
                  <ul className="sig-bullet-list">
                    {activeSig.activities.map((act) => (
                      <li key={act}>{act}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="mono-meta">Verified Output & Leads</span>
                  <div className="sig-project-box">
                    <strong>{activeSig.verifiedProjects[0].title}</strong>
                    <p>{activeSig.verifiedProjects[0].summary}</p>
                  </div>
                  <p className="sig-leads-line">
                    <strong>Leads:</strong> {activeSig.leads.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="sig-panel-actions">
                <Link to={`/sigs#${activeSig.id}`} className="btn btn-ink">
                  Deep-dive into {activeSig.shortName}
                  <ArrowRight size={15} />
                </Link>
                <Link to="/join" className="btn btn-ghost-light">
                  Apply to {activeSig.shortName}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SELECTED PROJECTS & ACHIEVEMENTS */}
      <section className="band-surface">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">04 / Output & Recognition</span>
              <h2 className="section-title">Selected projects and national milestones.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Open-source chapter repositories hosted on GitHub alongside verified
                competition podiums and institutional honors.
              </p>
              <Link to="/projects" className="text-arrow-link">
                Browse full project & achievement ledger <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="impact-split" data-reveal>
            <div className="impact-col">
              <div className="impact-col-head">
                <Code2 size={16} />
                <span>Verified GitHub Repositories</span>
              </div>
              <div className="impact-list">
                {FEATURED_PROJECTS.slice(0, 4).map((project) => (
                  <div key={project.id} className="impact-row">
                    <div className="impact-row-top">
                      <span className="badge badge-acm">{project.domain}</span>
                      <span className="mono-meta">{project.stack}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-arrow-link"
                      >
                        View repository on GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="impact-col">
              <div className="impact-col-head">
                <Award size={16} />
                <span>Verified Chapter Achievements</span>
              </div>
              <div className="impact-list">
                {CHAPTER_ACHIEVEMENTS.slice(0, 4).map((item) => (
                  <div key={item.id} className="impact-row">
                    <div className="impact-row-top">
                      <span className="mono-meta">
                        {item.index} // {item.year}
                      </span>
                      <span className="badge badge-verified">{item.unit}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED TEAM MEMBERS */}
      <section className="band-light">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">05 / Chapter Leadership</span>
              <h2 className="section-title">Student stewards and faculty mentors.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Coordinated by a 15-member student Core Committee and advised by 7
                Amritapuri Computer Science faculty members.
              </p>
              <Link to="/team" className="text-arrow-link">
                View all Core, Faculty & Alumni <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="team-preview-grid">
            {featuredTeam.map((member, idx) => (
              <div
                key={`${member.category}-${member.name}`}
                className="team-preview-cell"
                data-reveal
                data-reveal-delay={String(idx % 3)}
              >
                <div className="team-preview-top">
                  <span className="monogram">{getInitials(member.name)}</span>
                  <span className="badge badge-acm">{member.category}</span>
                </div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <span className="mono-meta">{member.unit}</span>
                <p className="team-bio">{member.bioPlaceholder}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CALL TO ACTION */}
      <ClosingCta />
    </>
  );
}
