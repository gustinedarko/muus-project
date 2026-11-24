import { Link, useParams } from 'react-router';
import { projects } from '../data/siteData.js';
import { PageBanner } from '../components/UI.jsx';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const p = projects.find(x => x.slug === slug);
  if (!p) return
  <PageBanner eyebrow="PORTFOLIO" title="PROJECT NOT FOUND" />;

  return <>
    <PageBanner eyebrow={`${p.category} · ${p.location}`} title={p.title} copy={p.status} image="photo-1486406146926-c627a92ad1ab" />
    <article className="detail-page container">
      <img src={p.image} alt={p.title} />
      <div>
        <span className="eyebrow">{p.status.toUpperCase()}</span>
        <h2>{p.title}</h2>
        <p>{p.description}</p>
        <p className="status-note">
          Project information reflects the brief supplied to MUUS's website team. It should not be interpreted as confirmation of completion, contract award or operational status.
        </p>
        <Link className="btn btn-dark" to="/contact">
          ENQUIRE ABOUT THIS PROJECT →
        </Link>
      </div>
    </article>
    <div className="container back-link">
      <Link to="/projects">
        ← BACK TO ALL PROJECTS
      </Link>
    </div>
  </>
}
