import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { CHAPTER_INFO, SIG_DOMAINS } from '../data/chapterData';
import './JoinPage.css';

const STEPS = [
  {
    index: '01',
    title: 'Choose your technical track',
    body: 'Explore SIG AI, SIG Cyber, SIG Web & App, SIG Glitch, or Competitive Programming based on what you want to build.',
  },
  {
    index: '02',
    title: 'Register on the official chapter portal',
    body: 'Complete your student chapter registration via Amritapuri’s official intake portal at aseam.acm.org/join.',
  },
  {
    index: '03',
    title: 'Join the Bridge Course or starter tasks',
    body: 'First-year students join the Bridge Course; upper-year builders pick starter issues from ACM-Amrita-Amritapuri on GitHub.',
  },
];

export function JoinPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [year, setYear] = useState('1st Year B.Tech');
  const [sig, setSig] = useState(SIG_DOMAINS[0].shortName);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CHAPTER_INFO.email}?subject=${encodeURIComponent(
    `[ACM Amritapuri Interest] ${sig} — ${name || 'Student'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nCampus Email: ${email}\nAcademic Year: ${year}\nPreferred SIG: ${sig}\n\nNotes:\n${notes}`
  )}`;

  return (
    <>
      <section className="band-ink grid-dots-dark">
        <div className="shell-dark page-hero">
          <div className="page-hero-copy hero-stagger">
            <span className="eyebrow">Become a Member & Chapter Contact</span>
            <h1 className="page-hero-title">
              Start building with ACM Amritapuri.
            </h1>
            <p className="section-lead" style={{ maxWidth: '640px' }}>
              Open to all Amrita Vishwa Vidyapeetham, Amritapuri students—whether you
              are starting your first semester or looking to collaborate on research,
              CTFs, and production engineering.
            </p>
          </div>
          <div className="page-hero-aside">
            <a
              href={CHAPTER_INFO.joinPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Official Registration Portal
              <ArrowUpRight size={15} />
            </a>
            <span className="mono-meta">Hosted at aseam.acm.org/join</span>
          </div>
        </div>
      </section>

      {/* ONBOARDING STEPS */}
      <section className="band-surface">
        <div className="shell steps-grid">
          {STEPS.map((step) => (
            <div key={step.index} className="step-cell">
              <span className="mono-meta">STEP {step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTEREST FORM & CONTACT */}
      <section className="band-light">
        <div className="shell join-split">
          <div className="join-form-col">
            <span className="eyebrow">01 / Student Interest Draft</span>
            <h2>Prepare your chapter introduction</h2>
            <p className="join-form-sub">
              Draft your preferred SIG track and background below. Submitting prepares
              an onboarding summary and direct email handoff to the chapter desk (no
              data is stored on a third-party server).
            </p>

            {!submitted ? (
              <form className="join-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label htmlFor="member-name">Full Name</label>
                  <input
                    id="member-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-row">
                    <label htmlFor="member-email">Amrita Email</label>
                    <input
                      id="member-email"
                      type="email"
                      required
                      placeholder="name@am.students.amrita.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="member-year">Academic Cohort</label>
                    <select
                      id="member-year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                    >
                      <option>1st Year B.Tech</option>
                      <option>2nd Year B.Tech</option>
                      <option>3rd Year B.Tech</option>
                      <option>4th Year B.Tech</option>
                      <option>Postgraduate / MCA / M.Tech</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <label htmlFor="member-sig">Primary Technical SIG</label>
                  <select
                    id="member-sig"
                    value={sig}
                    onChange={(e) => setSig(e.target.value)}
                  >
                    {SIG_DOMAINS.map((domain) => (
                      <option key={domain.id} value={domain.shortName}>
                        {domain.shortName} — {domain.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <label htmlFor="member-notes">What would you like to learn or build?</label>
                  <textarea
                    id="member-notes"
                    rows={4}
                    placeholder="Share your curiosity, GitHub handle, or questions for the SIG leads..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-ink">
                    Prepare Onboarding Summary
                  </button>
                  <a
                    href={CHAPTER_INFO.joinPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost-light"
                  >
                    Go directly to aseam.acm.org/join <ArrowUpRight size={14} />
                  </a>
                </div>
              </form>
            ) : (
              <div className="form-confirmation">
                <div className="confirmation-head">
                  <CheckCircle2 size={20} className="confirm-icon" />
                  <h3>Onboarding summary prepared for {name}</h3>
                </div>
                <dl className="confirm-details">
                  <div>
                    <dt>Email</dt>
                    <dd>{email}</dd>
                  </div>
                  <div>
                    <dt>Cohort</dt>
                    <dd>{year}</dd>
                  </div>
                  <div>
                    <dt>Selected Track</dt>
                    <dd>{sig}</dd>
                  </div>
                </dl>
                <div className="form-actions">
                  <a href={mailtoHref} className="btn btn-primary">
                    <Mail size={15} /> Send via Email Client
                  </a>
                  <a
                    href={CHAPTER_INFO.joinPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ink"
                  >
                    Complete Official Portal Form <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost-light"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="join-contact-col">
            <span className="eyebrow">02 / Direct Channels</span>
            <h2>Contact the chapter desk</h2>
            <p className="join-form-sub">
              For speaker sessions, inter-campus hackathon collaborations, industry
              sponsorships, or student inquiries.
            </p>

            <div className="contact-blocks">
              <div className="contact-block">
                <span className="mono-meta">OFFICIAL EMAIL</span>
                <a href={`mailto:${CHAPTER_INFO.email}`} className="contact-primary-link">
                  <Mail size={15} /> {CHAPTER_INFO.email}
                </a>
              </div>

              <div className="contact-block">
                <span className="mono-meta">CAMPUS LOCATION</span>
                <p className="contact-address">
                  <MapPin size={15} />
                  <span>
                    {CHAPTER_INFO.institution}
                    <br />
                    {CHAPTER_INFO.location} ({CHAPTER_INFO.coordinates})
                  </span>
                </p>
              </div>

              <div className="contact-block">
                <span className="mono-meta">VERIFIED PROFILES</span>
                <div className="contact-social-list">
                  <a href={CHAPTER_INFO.githubUrl} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={13} />
                  </a>
                  <a href={CHAPTER_INFO.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                  <a href={CHAPTER_INFO.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram <ArrowUpRight size={13} />
                  </a>
                  <a href={CHAPTER_INFO.facebookUrl} target="_blank" rel="noreferrer">
                    Facebook <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
