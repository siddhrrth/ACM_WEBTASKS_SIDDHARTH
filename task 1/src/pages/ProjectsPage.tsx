import { useState } from 'react';
import { ArrowUpRight, Award, FolderGit2 } from 'lucide-react';
import { FEATURED_PROJECTS, CHAPTER_ACHIEVEMENTS, CHAPTER_INFO } from '../data/chapterData';
import { ClosingCta } from '../components/ClosingCta';
import './ProjectsPage.css';

const DOMAINS = ['All', 'SIG AI', 'SIG Web & App', 'Competitive Coding'];

export function ProjectsPage() {
  const [selectedDomain, setSelectedDomain] = useState('All');

  const projects =
    selectedDomain === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.domain === selectedDomain);

  return (
    <>
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">Selected Projects & Achievements</span>
            <h1 className="page-hero-title">
              Shipped open-source builds and national competition proof.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              Verified public repositories from the ACM Amritapuri GitHub
              organization paired with our chapter’s national awards and contest
              milestones.
            </p>
          </div>
          <div className="page-hero-aside">
            <a
              href={CHAPTER_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Browse GitHub Organization
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="band-surface">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">01 / Open-Source Repositories</span>
              <h2 className="section-title">Selected chapter projects.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Over 100 student projects have been built across cohorts; highlighted
                below are verified public repositories under ACM-Amrita-Amritapuri.
              </p>
            </div>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by domain">
            {DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                className={`filter-pill ${selectedDomain === domain ? 'filter-pill-active' : ''}`}
                onClick={() => setSelectedDomain(domain)}
              >
                {domain}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {projects.map((proj) => (
              <article key={proj.id} className="project-cell">
                <div className="project-cell-top">
                  <span className="badge badge-acm">{proj.domain}</span>
                  <span className="mono-meta">{proj.stack}</span>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.summary}</p>
                <div className="project-cell-links">
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-arrow-link"
                    >
                      <FolderGit2 size={14} /> GitHub Repository <ArrowUpRight size={13} />
                    </a>
                  )}
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-arrow-link"
                    >
                      Live Site <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}

            <article className="project-cell project-cell-placeholder">
              <div className="project-cell-top">
                <span className="badge badge-placeholder">Submission Slot</span>
                <span className="mono-meta">PENDING ARCHIVE</span>
              </div>
              <h3>Additional SIG Builds [Placeholder]</h3>
              <p>
                Reserved slot for upcoming SIG Glitch playable builds, SIG Cyber CTF
                tools, and 2026–27 cohort capstone repositories pending public release.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="band-light">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">02 / Verified Recognition</span>
              <h2 className="section-title">Milestones & competitive podiums.</h2>
            </div>
            <div className="section-header-right">
              <div className="achievement-callout">
                <Award size={16} />
                <span>National honors across ACM India, ICPC, SIH, and CTFs</span>
              </div>
            </div>
          </div>

          <div className="achievements-ledger">
            {CHAPTER_ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="achievement-row">
                <div className="achievement-index">
                  <span className="mono-meta">{item.index}</span>
                  <strong>{item.year}</strong>
                </div>
                <div className="achievement-domain">
                  <span className="badge badge-verified">{item.unit}</span>
                  <span className="mono-meta">{item.domain}</span>
                </div>
                <div className="achievement-copy">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
