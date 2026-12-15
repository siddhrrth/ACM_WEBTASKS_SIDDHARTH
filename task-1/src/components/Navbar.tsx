import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/sigs', label: 'SIGs' },
  { to: '/events', label: 'Events' },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Team' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-shell">
        <Link to="/" className="brand-mark" onClick={() => setMobileOpen(false)}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="brand-svg"
          >
            <rect
              x="14"
              y="2.5"
              width="16.26"
              height="16.26"
              transform="rotate(45 14 2.5)"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="14"
              y="7.5"
              width="9.19"
              height="9.19"
              transform="rotate(45 14 7.5)"
              fill="#0077C0"
            />
          </svg>
          <div className="brand-text">
            <span className="brand-title">ACM Amritapuri</span>
            <span className="brand-sub">Amrita Vishwa Vidyapeetham</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/join" className="btn btn-primary header-cta">
            Become a Member
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              <span>00</span> Home
            </NavLink>
            {NAV_LINKS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                <span>0{idx + 1}</span> {item.label}
              </NavLink>
            ))}
            <div className="mobile-drawer-footer">
              <Link
                to="/join"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                Become a Member
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
