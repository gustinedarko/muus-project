import { Link } from 'react-router';
import { projects, services, team, testimonials, articles } from '../data/siteData.js';
import { SectionHeading, ProjectCard, ArticleCard, CTA } from '../components/UI.jsx';

const hero = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85';

export function HomePage() {
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.34)),url(${hero})` }}>
      <div className="hero-content">
        <span className="gold-rule" />
        <span className="hero-kicker">MUUS INTERNATIONAL SDN BHD LTD</span>
        <h1>BUILDING A BETTER FUTURE THROUGH GLOBAL DEVELOPMENT</h1>
        <p className="hero-copy">Driving strategic investments, infrastructure development and international partnerships that create opportunities and deliver lasting impact.</p>
        <Link className="btn btn-light" to="/projects">EXPLORE OUR PROJECTS <span>→</span></Link>
      </div>
      <div className="hero-bottom">
        <span>STRATEGIC DEVELOPMENT · GLOBAL PARTNERSHIPS</span>
        <span>ACCRA · GHANA</span>
      </div>
    </section>

    <section className="about section-gray">
      <div className="about-inner">
        <span className="eyebrow">WHO WE ARE</span>
        <h2>DRIVING PROGRESS THROUGH STRATEGIC GLOBAL PARTNERSHIPS</h2>
        <div className="about-copy">
          <p>
            MUUS INTERNATIONAL SDN BHD LTD is a diversified international business and development company focused on strategic investments, infrastructure development, international trade and large-scale project opportunities.
          </p>
          <p>
            With an international outlook and a commitment to meaningful partnerships, MUUS seeks to connect governments, institutions, investors and private-sector stakeholders in pursuit of projects that contribute to economic growth and sustainable development.
          </p>
        </div>
        <Link className="text-link" to="/about">DISCOVER MUUS <span>→</span></Link>
      </div>
    </section>

    <section className="projects section-white">
      <div className="container">
        <SectionHeading eyebrow="OUR PORTFOLIO" title="EXPLORE OUR PROJECTS" copy="Discover the development initiatives and strategic opportunities shaping our international portfolio." />
        <div className="home-project-grid">{[projects[1], projects[0], projects[2]].map(p => <ProjectCard project={p} key={p.slug} />)}
        </div>
        <div className="center-action">
          <Link className="btn btn-dark" to="/projects">VIEW ALL PROJECTS <span>→</span>
          </Link>
        </div>
      </div>
    </section>

    <section className="services" style={{ backgroundImage: 'linear-gradient(rgba(4,5,7,.88),rgba(4,5,7,.9)),url(https://images.unsplash.com/photo-1511814077-3c4b6e3b6f4f?auto=format&fit=crop&w=2000&q=85)' }}>
      <div className="container">
        <SectionHeading eyebrow="WHAT WE DO" title="DRIVING DEVELOPMENT ACROSS MULTIPLE SECTORS" copy="Strategic capabilities and development interests connecting people, markets and opportunities." light />
        <div className="service-grid">{services.slice(0, 3).map(s =>
          <article className="service-item" key={s.number}>
            <span className="service-number">{s.number}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
            {/* <span className="service-plus">↗</span> */}
          </article>)}
        </div>
        <Link className="btn btn-light section-more" to="/services">
          EXPLORE OUR EXPERTISE <span>→</span>
        </Link>
      </div>
    </section>

    <section className="team section-white">
      <div className="container">
        <SectionHeading eyebrow="OUR PEOPLE" title="LEADERSHIP & MANAGEMENT" copy="Leadership and management profiles will be updated as official information is confirmed." />
        <div className="team-grid">{team.map(m =>
          <article className="team-card" key={m.name + m.role}>
            <div className="team-image">
              <img src={m.image} alt="Portrait placeholder" />
            </div>
            <h3>{m.name}</h3>
            <p>{m.role}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="testimonials" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.87),rgba(0,0,0,.9)),url(https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=85)' }}>
      <div className="container">
        <SectionHeading eyebrow="TRUST & PARTNERSHIPS" title="BUILDING RELATIONSHIPS THAT DRIVE PROGRESS" light />
        <div className="testimonial-grid">{testimonials.map((t, i) =>
          <article key={i}>
            <span>0{i + 1} / PARTNERSHIP</span>
            <p>{t}</p><b>TESTIMONIAL PLACEHOLDER</b>
          </article>
        )}
        </div>
      </div>
    </section>

    <section className="stats section-gray">
      <div className="container stats-grid">{['PROJECTS DONE', 'TOTAL MEMBERS', 'HAPPY CUSTOMERS', 'AWARDS'].map((x, i) =>
        <div className={`stat ${i === 1 ? 'gold' : ''}`} key={x}>
          <strong>—</strong><span>{x}</span>
        </div>
      )}
      </div>
    </section>

    <section className="news section-white">
      <div className="container">
        <SectionHeading eyebrow="NEWS & INSIGHTS" title="THE LATEST FROM MUUS" copy="Explore company developments, project insights, industry perspectives and international opportunities." />
        <div className="news-grid">{articles.slice(0, 3).map(a =>
          <ArticleCard article={a} key={a.slug} />)}
        </div>
        <div className="center-action">
          <Link className="btn btn-dark" to="/news">
            ALL ARTICLES <span>→</span>
          </Link>
        </div>
      </div>
    </section>
    <CTA />
  </>
}
