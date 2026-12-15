import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FolderGit2, Users } from 'lucide-react';
import { SIG_DOMAINS } from '../data/chapterData';
import { ClosingCta } from '../components/ClosingCta';
import './SigsPage.css';

export function SigsPage() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleSigs =
    selectedId === 'all'
      ? SIG_DOMAINS
      : SIG_DOMAINS.filter((sig) => sig.id === selectedId);

  return (
    <>
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">Technical Domains & Special Interest Groups</span>
            <h1 className="page-hero-title">
              Focused student labs built around depth and execution.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              ACM Amritapuri operates four Special Interest Groups alongside a
              dedicated Competitive Programming track. Each unit combines guided
              study with collaborative repositories and competition readiness.
            </p>
          </div>
          <div className="page-hero-aside">
            <span className="mono-meta">CHAPTER STRUCTURE</span>
            <p style={{ fontSize: '14px', color: 'var(--text-on-ink-secondary)', lineHeight: 1.6 }}>
              Beginners join through the First-Year Bridge Course or starter GitHub
              tasks and progress directly into active SIG build cohorts.
            </p>
          </div>
        </div>
      </section>

      <section className="band-surface">
        <div className="shell filter-bar" role="group" aria-label="Filter technical domains">
          <button
            type="button"
            className={`filter-pill ${selectedId === 'all' ? 'filter-pill-active' : ''}`}
            onClick={() => setSelectedId('all')}
          >
            All Domains ({SIG_DOMAINS.length})
          </button>
          {SIG_DOMAINS.map((sig) => (
            <button
              key={sig.id}
              type="button"
              className={`filter-pill ${selectedId === sig.id ? 'filter-pill-active' : ''}`}
              onClick={() => setSelectedId(sig.id)}
            >
              {sig.shortName}
            </button>
          ))}
        </div>
      </section>

      <section className="band-light">
        <div className="shell sig-directory">
          {visibleSigs.map((sig) => (
            <article key={sig.id} id={sig.id} className="sig-row">
              <div className="sig-row-summary">
                <span className="eyebrow">{sig.code}</span>
                <h2>{sig.name}</h2>
                <p className="sig-row-tagline">{sig.tagline}</p>
                <p className="sig-row-desc">{sig.description}</p>

                <div className="sig-focus-tags">
                  {sig.focusAreas.map((area) => (
                    <span key={area} className="badge badge-acm">
                      {area}
                    </span>
                  ))}
                </div>

                <div className="sig-leads-box">
                  <div className="sig-meta-title">
                    <Users size={14} /> Current Leads
                  </div>
                  <p>{sig.leads.join(' · ')}</p>
                </div>

                <div className="sig-join-box">
                  <span className="mono-meta">HOW TO JOIN</span>
                  <p>{sig.howToJoin}</p>
                  <Link to="/join" className="text-arrow-link">
                    Start onboarding for {sig.shortName} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="sig-row-details">
                <div className="sig-detail-block">
                  <span className="mono-meta">Weekly Activities & Format</span>
                  <ul className="sig-detail-list">
                    {sig.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>

                <div className="sig-detail-block">
                  <div className="sig-meta-title">
                    <FolderGit2 size={14} /> Relevant Projects & Repositories
                  </div>
                  <div className="sig-projects-stack">
                    {sig.verifiedProjects.map((proj) => (
                      <div key={proj.title} className="sig-project-item">
                        <div className="sig-project-item-head">
                          <strong>{proj.title}</strong>
                          {proj.isPlaceholder ? (
                            <span className="badge badge-placeholder">Placeholder</span>
                          ) : (
                            <span className="badge badge-verified">Verified Repo</span>
                          )}
                        </div>
                        <p>{proj.summary}</p>
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-arrow-link"
                          >
                            {proj.repoName} <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta
        title="Ready to pick a technical domain?"
        description="Apply to the chapter and indicate your preferred SIG track—or start with the First-Year Bridge Course to explore multiple disciplines."
      />
    </>
  );
}
