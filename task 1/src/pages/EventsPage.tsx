import { useState } from 'react';
import { Calendar, ArrowUpRight, X } from 'lucide-react';
import { CHAPTER_EVENTS, ChapterEvent } from '../data/chapterData';
import { ClosingCta } from '../components/ClosingCta';
import './EventsPage.css';

type FilterType = 'all' | 'upcoming' | 'completed';

export function EventsPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeEvent, setActiveEvent] = useState<ChapterEvent | null>(null);

  const filtered = CHAPTER_EVENTS.filter((ev) => {
    if (filter === 'upcoming') return ev.status === 'Upcoming Cycle';
    if (filter === 'completed') return ev.status === 'Completed';
    return true;
  });

  return (
    <>
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">Events & Chapter Programs</span>
            <h1 className="page-hero-title">
              Hackathons, summer schools, and foundational cohorts.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              Verified archive of flagship programs hosted at Amritapuri alongside
              clearly labelled placeholders for upcoming academic-cycle events whose
              official 2026–27 dates have not yet been published.
            </p>
          </div>
          <div className="page-hero-aside">
            <span className="mono-meta">26 TOTAL EVENTS HOSTED</span>
            <p style={{ fontSize: '14px', color: 'var(--text-on-ink-secondary)', lineHeight: 1.6 }}>
              From 36-hour national hackathons like EvoLUMIN and OLabs to two-month
              first-year Bridge Courses.
            </p>
          </div>
        </div>
      </section>

      <section className="band-surface">
        <div className="shell filter-bar" role="group" aria-label="Filter events by status">
          <button
            type="button"
            className={`filter-pill ${filter === 'all' ? 'filter-pill-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Programs ({CHAPTER_EVENTS.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'upcoming' ? 'filter-pill-active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming Cycle (Placeholders)
          </button>
          <button
            type="button"
            className={`filter-pill ${filter === 'completed' ? 'filter-pill-active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Verified Archive (4)
          </button>
        </div>
      </section>

      <section className="band-light">
        <div className="shell events-list">
          {filtered.map((ev) => (
            <article key={ev.id} className="event-ledger-row">
              <div className="event-ledger-meta">
                <span className="mono-meta">
                  {ev.index} // {ev.year}
                </span>
                <span
                  className={`badge ${
                    ev.isPlaceholder ? 'badge-placeholder' : 'badge-verified'
                  }`}
                >
                  {ev.isPlaceholder ? 'Upcoming Placeholder' : 'Verified Event'}
                </span>
                <div className="event-ledger-specs">
                  <div>
                    <span className="mono-meta">DATE</span>
                    <p>{ev.dateLabel}</p>
                  </div>
                  <div>
                    <span className="mono-meta">FORMAT</span>
                    <p>{ev.format}</p>
                  </div>
                  <div>
                    <span className="mono-meta">AUDIENCE</span>
                    <p>{ev.audience}</p>
                  </div>
                </div>
              </div>

              <div className="event-ledger-body">
                <span className="eyebrow">{ev.category}</span>
                <h2>{ev.title}</h2>
                <p className="event-ledger-summary">{ev.summary}</p>
                <div className="event-tags-row">
                  {ev.tags.map((tag) => (
                    <span key={tag} className="badge badge-acm">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="event-ledger-actions">
                  <button
                    type="button"
                    className="btn btn-ghost-light"
                    onClick={() => setActiveEvent(ev)}
                  >
                    <Calendar size={15} />
                    Inspect Event Brief
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeEvent && (
        <div
          className="event-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-event-title"
          onClick={() => setActiveEvent(null)}
        >
          <div className="event-modal" onClick={(e) => e.stopPropagation()}>
            <div className="event-modal-header">
              <div>
                <span className="eyebrow">{activeEvent.category}</span>
                <h2 id="modal-event-title">{activeEvent.title}</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close event details"
                onClick={() => setActiveEvent(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="event-modal-body">
              <div className="event-modal-status-row">
                <span
                  className={`badge ${
                    activeEvent.isPlaceholder ? 'badge-placeholder' : 'badge-verified'
                  }`}
                >
                  {activeEvent.isPlaceholder
                    ? 'Upcoming Cycle Placeholder'
                    : 'Verified Chapter Program'}
                </span>
                <span className="mono-meta">{activeEvent.dateLabel}</span>
              </div>
              <p>{activeEvent.summary}</p>
              <div className="event-modal-highlights">
                <span className="mono-meta">PROGRAM HIGHLIGHTS</span>
                <ul>
                  {activeEvent.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="event-tags-row">
                {activeEvent.tags.map((tag) => (
                  <span key={tag} className="badge badge-acm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCta />
    </>
  );
}
