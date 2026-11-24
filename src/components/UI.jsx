import { Link } from 'react-router';

export function SectionHeading({ eyebrow, title, copy, light = false, center = false }) {
  return <div className={`section-heading ${light ? 'light' : ''} ${center ? 'centered' : ''}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>{copy && <p>{copy}</p>}
  </div>
}

export function PageBanner({ eyebrow, title, copy, image = 'photo-1486406146926-c627a92ad1ab' }) {
  return <section className="page-banner" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.82),rgba(0,0,0,.55)),url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=2000&q=85)` }}>
    <div className="container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>{copy && <p>{copy}</p>}</div>
  </section>
}

export function CTA() {
  return <section className="testimonials" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.87),rgba(0,0,0,.9)),url(https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=85)' }}>
    <section className="cta">
      <div className="cta-inner">
        <span className="eyebrow">LET’S MOVE FORWARD</span>
        <h2>ARE YOU READY TO START A NEW PROJECT?</h2>
        <p>Let’s explore opportunities for meaningful collaboration and lasting impact.</p>
        <Link className="btn btn-light" to="/contact">GET IN TOUCH <span>→</span></Link>
      </div>
    </section>
  </section>
}

export function ProjectCard({ project }) {
  return <Link className="project-list-card" to={`/projects/${project.slug}`}>
    <div className="project-list-image">
      <img src={project.image} alt={project.title} />
      <span>VIEW PROJECT ↗</span>
    </div>
    <small>{project.category}</small>
    <h3>{project.title}</h3>
    <p>{project.location}</p>
  </Link>
}

export function ArticleCard({ article }) {
  return <Link className="news-card" to={`/news/${article.slug}`}
    style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.02) 78%),url(${article.image})` }}>
    <span className="news-meta">{article.category}<i>{article.date}</i></span>
    <span className="news-title">{article.title}</span>
    <span className="news-subtitle">{article.subtitle}</span>
    <span className="news-link">READ ARTICLE ↗</span>
  </Link>
}
