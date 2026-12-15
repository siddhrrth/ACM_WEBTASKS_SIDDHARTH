import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Cpu, Users } from 'lucide-react';
import { CHAPTER_INFO, CHAPTER_METRICS } from '../data/chapterData';
import { ClosingCta } from '../components/ClosingCta';
import './AboutPage.css';

const PILLARS = [
  {
    index: '01',
    icon: Cpu,
    title: 'Peer-Led Technical Labs',
    description:
      'Four active Special Interest Groups (AI, Cyber, Web & App, and Glitch) meet around practical engineering tasks, code reviews, and collaborative problem sets.',
  },
  {
    index: '02',
    icon: Compass,
    title: 'National Hackathons & Outreach',
    description:
      'The chapter organizes flagship technical programs including EvoLUMIN, the OLabs Hackathon, and the ACM Summer School for emerging learners.',
  },
  {
    index: '03',
    icon: BookOpen,
    title: 'Research & Algorithmic Depth',
    description:
      'From foundational Bridge Courses for first-year cohorts to ICPC Asia-West regional preparation and student research papers, theory meets execution.',
  },
];

const WHY_JOIN = [
  {
    code: '01 / MENTORSHIP',
    title: 'Guided transition from first year',
    body: 'Incoming undergraduates start with our structured Bridge Course and 1st-Year Recruitment tasks, learning directly from senior SIG Leads rather than figuring everything out alone.',
  },
  {
    code: '02 / PORTFOLIO',
    title: 'Open-source repositories & shipped tools',
    body: 'Members contribute to real chapter software—from OmniHubAI and AlgoVault to campus event platforms and attendance infrastructure—building verifiable GitHub history.',
  },
  {
    code: '03 / COMPETITION',
    title: 'Teams that show up on national stages',
    body: 'Our members form collaborative squads for national CTFs (c0c0n, Dome CTF), Smart India Hackathon, and ICPC regional qualifiers.',
  },
  {
    code: '04 / FACULTY GUIDANCE',
    title: 'Academic sponsorship & continuity',
    body: 'Advised by seven Amritapuri Computer Science faculty members led by Dr. Geetha M, ensuring continuity across cohorts and alignment with research standards.',
  },
];

const ACTIVITIES = [
  {
    cadence: 'Semester Foundation',
    title: 'First-Year Bridge Course',
    detail:
      'Two-month guided transition from school to college engineering covering AI, Cybersecurity, Competitive Programming, and Web Development.',
  },
  {
    cadence: 'Ongoing Labs',
    title: 'SIG Cohorts & Daily Challenges',
    detail:
      'Structured problem sets, CTF security labs, game jams, and repository tasks managed through GitHub hubs like SIG-AI-HUB.',
  },
  {
    cadence: 'Annual Flagships',
    title: 'Hackathons & Summer School',
    detail:
      '36-hour national hackathons (EvoLUMIN, OLabs) and immersive beginner outreach programs (ACM Summer School).',
  },
];

export function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">
              About ACM Amritapuri · Est. {CHAPTER_INFO.established}
            </span>
            <h1 className="page-hero-title">
              A student-led computing community built on curiosity and craft.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              Chartered at {CHAPTER_INFO.institution}, {CHAPTER_INFO.campus}, our
              chapter exists to give students the peers, structure, and technical
              depth to explore computer science beyond standard coursework.
            </p>
          </div>
          <div className="page-hero-aside">
            <span className="badge badge-verified">ACM India Honoree</span>
            <p style={{ fontSize: '14px', color: 'var(--text-on-ink-secondary)', lineHeight: 1.6 }}>
              Recipient of the <strong>ACM India Outstanding Chapter Activities Award</strong>,
              recognizing sustained technical programming and community outreach.
            </p>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="band-surface">
        <div className="shell about-metrics-row">
          {CHAPTER_METRICS.map((m) => (
            <div key={m.index} className="about-metric-cell">
              <span className="mono-meta">{m.index}</span>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION & WHAT ACM DOES */}
      <section className="band-light">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">01 / Mission & Mandate</span>
              <h2 className="section-title">What the chapter does.</h2>
            </div>
            <div className="section-header-right">
              <p className="section-lead">
                Our mission is to empower students with the technical environment, peer
                accountability, and collaborative networks needed to excel in computing
                research and engineering.
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.index} className="pillar-cell">
                  <div className="pillar-head">
                    <span className="mono-meta">{pillar.index}</span>
                    <Icon size={20} className="pillar-icon" aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY & LEARNING CULTURE */}
      <section className="band-surface">
        <div className="shell culture-split">
          <div className="culture-left">
            <span className="eyebrow">02 / Learning Culture</span>
            <h2 className="section-title">
              Self-education, shared ambition, and building together.
            </h2>
            <p className="section-lead">
              We treat computer science as a craft learned through iteration. Seniors
              mentor incoming students without rigid hierarchy, and every concept is
              reinforced by shipping real code, dissecting vulnerabilities, or writing
              reproducible experiments.
            </p>
            <div className="culture-links">
              <Link to="/sigs" className="text-arrow-link">
                Explore our Special Interest Groups <ArrowRight size={15} />
              </Link>
              <Link to="/team" className="text-arrow-link">
                Meet the Core Committee & Faculty <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="culture-right">
            <div className="culture-header-box">
              <Users size={16} />
              <span>Why Students Participate</span>
            </div>
            <div className="why-grid">
              {WHY_JOIN.map((item) => (
                <div key={item.code} className="why-cell">
                  <span className="mono-meta">{item.code}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES & OPPORTUNITIES */}
      <section className="band-light">
        <div className="shell">
          <div className="section-header-bar">
            <div className="section-header-left">
              <span className="eyebrow">03 / Chapter Rhythm</span>
              <h2 className="section-title">Activities and opportunities across the year.</h2>
            </div>
            <div className="section-header-right">
              <Link to="/events" className="btn btn-ink">
                Explore Events & Archive <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="activities-grid">
            {ACTIVITIES.map((act) => (
              <div key={act.title} className="activity-cell">
                <span className="badge badge-acm">{act.cadence}</span>
                <h3>{act.title}</h3>
                <p>{act.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
