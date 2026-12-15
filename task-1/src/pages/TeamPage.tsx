import { useState } from 'react';
import {
  CORE_MEMBERS,
  FACULTY_MEMBERS,
  ALUMNI_MEMBERS,
  ALUMNI_COHORTS,
} from '../data/chapterData';
import { ClosingCta } from '../components/ClosingCta';
import './TeamPage.css';

type TeamTab = 'core' | 'faculty' | 'alumni';

function getInitials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function TeamPage() {
  const [tab, setTab] = useState<TeamTab>('core');
  const [unitFilter, setUnitFilter] = useState<string>('All');

  const coreUnits = ['All', 'Core Committee', 'SIG AI', 'SIG Cyber', 'SIG Web & App', 'SIG Glitch'];
  const filteredCore =
    unitFilter === 'All'
      ? CORE_MEMBERS
      : CORE_MEMBERS.filter((m) => m.unit === unitFilter);

  return (
    <>
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">Leadership, Faculty & Alumni</span>
            <h1 className="page-hero-title">
              The students and faculty guiding ACM Amritapuri.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              Verified chapter directory spanning the 15-member Core Committee, 7
              Faculty Executive Committee advisors, and 4 alumni cohorts.
            </p>
          </div>
          <div className="page-hero-aside">
            <span className="badge badge-placeholder">Directory Note</span>
            <p style={{ fontSize: '14px', color: 'var(--text-on-ink-secondary)', lineHeight: 1.6 }}>
              Verified names and roles are listed from the official portal. Individual
              portraits and extended bios are marked as placeholders until submitted.
            </p>
          </div>
        </div>
      </section>

      <section className="band-surface">
        <div className="shell team-tab-bar" role="tablist" aria-label="Team directory sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'core'}
            className={`team-tab-btn ${tab === 'core' ? 'team-tab-active' : ''}`}
            onClick={() => setTab('core')}
          >
            Core Committee <span>({CORE_MEMBERS.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'faculty'}
            className={`team-tab-btn ${tab === 'faculty' ? 'team-tab-active' : ''}`}
            onClick={() => setTab('faculty')}
          >
            Faculty Mentors <span>({FACULTY_MEMBERS.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'alumni'}
            className={`team-tab-btn ${tab === 'alumni' ? 'team-tab-active' : ''}`}
            onClick={() => setTab('alumni')}
          >
            Alumni Archive <span>({ALUMNI_COHORTS.length} Cohorts)</span>
          </button>
        </div>
      </section>

      {tab === 'core' && (
        <section className="band-light panel-animate">
          <div className="shell">
            <div className="filter-bar" role="group" aria-label="Filter core members by SIG">
              {coreUnits.map((unit) => (
                <button
                  key={unit}
                  type="button"
                  className={`filter-pill ${unitFilter === unit ? 'filter-pill-active' : ''}`}
                  onClick={() => setUnitFilter(unit)}
                >
                  {unit}
                </button>
              ))}
            </div>

            <div className="team-grid">
              {filteredCore.map((member) => (
                <article key={member.index} className="member-cell">
                  <div className="member-cell-top">
                    <span className="monogram">{getInitials(member.name)}</span>
                    <span className="mono-meta">#{member.index}</span>
                  </div>
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <span className="badge badge-acm">{member.unit}</span>
                  <p className="member-note">{member.bioPlaceholder}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === 'faculty' && (
        <section className="band-light panel-animate">
          <div className="shell team-grid">
            {FACULTY_MEMBERS.map((member) => (
              <article key={member.index} className="member-cell">
                <div className="member-cell-top">
                  <span className="monogram">{getInitials(member.name)}</span>
                  <span className="mono-meta">FACULTY // {member.index}</span>
                </div>
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <span className="badge badge-verified">{member.unit}</span>
                <p className="member-note">{member.bioPlaceholder}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'alumni' && (
        <section className="band-light panel-animate">
          <div className="shell">
            <div className="cohorts-bar">
              {ALUMNI_COHORTS.map((c) => (
                <div key={c.cohort} className="cohort-cell">
                  <span className="mono-meta">COHORT</span>
                  <strong>{c.cohort}</strong>
                  <span>{c.count} Core Leads</span>
                </div>
              ))}
            </div>

            <div className="team-grid">
              {ALUMNI_MEMBERS.map((member) => (
                <article key={member.index} className="member-cell">
                  <div className="member-cell-top">
                    <span className="monogram">{getInitials(member.name)}</span>
                    <span className="mono-meta">{member.cohort}</span>
                  </div>
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <span className="badge badge-placeholder">Bio Placeholder</span>
                  <p className="member-note">{member.bioPlaceholder}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingCta />
    </>
  );
}
