import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './ClosingCta.css';

interface ClosingCtaProps {
  title?: string;
  description?: string;
}

export function ClosingCta({
  title = 'Join the computing community at Amritapuri.',
  description = 'Whether you are writing your first program in the Bridge Course or shipping research and production tools in a SIG, there is a place to build alongside peers.',
}: ClosingCtaProps) {
  return (
    <section className="band-ink closing-cta-band">
      <div className="shell-dark closing-cta-inner">
        <div className="closing-cta-copy">
          <span className="eyebrow">Chapter Membership</span>
          <h2 className="section-title">{title}</h2>
          <p className="section-lead">{description}</p>
        </div>

        <div className="closing-cta-actions">
          <Link to="/join" className="btn btn-primary">
            Become a Member
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/sigs" className="btn btn-ghost-dark">
            Explore Technical SIGs
          </Link>
        </div>
      </div>
    </section>
  );
}
