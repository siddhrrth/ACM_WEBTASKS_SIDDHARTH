import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CHAPTER_INFO } from '../data/chapterData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="band-ink site-footer">
      <div className="shell-dark footer-grid">
        <div className="footer-col footer-col-brand">
          <div className="footer-brand-head">
            <span className="eyebrow">ACM Student Chapter · Est. {CHAPTER_INFO.established}</span>
            <h2 className="footer-heading">
              Amrita Vishwa Vidyapeetham, Amritapuri
            </h2>
            <p className="footer-desc">
              A student-led computing community advancing technical craft, peer-to-peer research, and engineering leadership on the Amritapuri campus.
            </p>
          </div>
          <div className="footer-coords">
            <span>{CHAPTER_INFO.location}</span>
            <span>{CHAPTER_INFO.coordinates}</span>
          </div>
        </div>

        <div className="footer-col">
          <p className="footer-col-label">Navigation</p>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About ACM</Link></li>
            <li><Link to="/sigs">Technical SIGs</Link></li>
            <li><Link to="/events">Events & Archive</Link></li>
            <li><Link to="/projects">Projects & Impact</Link></li>
            <li><Link to="/team">Leadership & Faculty</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col-label">Technical Domains</p>
          <ul className="footer-links">
            <li><Link to="/sigs#ai">SIG AI — Machine Learning</Link></li>
            <li><Link to="/sigs#cyber">SIG Cyber — Security & CTFs</Link></li>
            <li><Link to="/sigs#dev">SIG Web & App — Engineering</Link></li>
            <li><Link to="/sigs#glitch">SIG Glitch — Game Dev</Link></li>
            <li><Link to="/sigs#cp">Competitive Programming</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col-label">Official Channels</p>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${CHAPTER_INFO.email}`}>
                {CHAPTER_INFO.email}
              </a>
            </li>
            <li>
              <a href={CHAPTER_INFO.joinPortalUrl} target="_blank" rel="noreferrer">
                Chapter Join Portal <ArrowUpRight size={13} />
              </a>
            </li>
            <li>
              <a href={CHAPTER_INFO.githubUrl} target="_blank" rel="noreferrer">
                GitHub Organization <ArrowUpRight size={13} />
              </a>
            </li>
            <li>
              <a href={CHAPTER_INFO.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </li>
            <li>
              <a href={CHAPTER_INFO.instagramUrl} target="_blank" rel="noreferrer">
                Instagram <ArrowUpRight size={13} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell-dark footer-bottom">
        <span className="mono-meta">
          ACM STUDENT CHAPTER · AMRITA VISHWA VIDYAPEETHAM, AMRITAPURI
        </span>
        <span className="mono-meta">
          CHARTERED STUDENT COMMUNITY · KERALA, INDIA
        </span>
      </div>
    </footer>
  );
}
