import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SIG_DOMAINS } from '../data/chapterData';
import './ChapterDiagram.css';

export function ChapterDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SIG_DOMAINS[activeIndex];

  return (
    <div className="blueprint-panel" aria-label="Interactive chapter technical domain index">
      <div className="blueprint-topbar">
        <span className="mono-meta">CHAPTER ARCHITECTURE // 08°59′N 76°29′E</span>
        <span className="blueprint-status">
          <span className="status-dot" aria-hidden="true" />
          ACTIVE CHAPTER
        </span>
      </div>

      <div className="blueprint-matrix" role="tablist" aria-label="Technical Domains">
        {SIG_DOMAINS.map((sig, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={sig.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`matrix-node ${isSelected ? 'matrix-node-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="matrix-code">{sig.code}</span>
              <span className="matrix-name">{sig.shortName}</span>
            </button>
          );
        })}
      </div>

      <div key={current.id} className="blueprint-detail panel-animate" role="tabpanel">
        <div className="blueprint-detail-head">
          <span className="eyebrow">{current.code}</span>
          <h3>{current.name}</h3>
          <p>{current.tagline}</p>
        </div>

        <div className="blueprint-tags">
          {current.focusAreas.map((area) => (
            <span key={area} className="badge badge-ink">
              {area}
            </span>
          ))}
        </div>

        <div className="blueprint-footer">
          <div className="blueprint-lead-info">
            <span className="mono-meta">Primary Leads</span>
            <p>{current.leads[0]}</p>
          </div>
          <Link to={`/sigs#${current.id}`} className="blueprint-link">
            Inspect domain <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
