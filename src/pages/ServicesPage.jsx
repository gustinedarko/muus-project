import { services } from '../data/siteData.js';
import { PageBanner, SectionHeading } from '../components/UI.jsx';

export function ServicesPage() {

  return <>
    <PageBanner eyebrow="OUR EXPERTISE" title="SERVICES & SECTORS" copy="Strategic capabilities and development interests across interconnected sectors." image="photo-1497366754035-f200968a6e72" />

    <section className="services-page section-white">
      <div className="container">
        <SectionHeading eyebrow="WHAT WE DO" title="DRIVING DEVELOPMENT ACROSS MULTIPLE SECTORS" copy="MUUS's areas of business interest span infrastructure, healthcare, property, logistics, trade and strategic partnerships." />
        <div className="services-page-grid">{services.map(s =>
          <article key={s.number}><span>{s.number}</span>
            <div><h3>{s.title}</h3><p>{s.description}</p></div>
            {/* <b>↗</b> */}
          </article>
        )}
        </div>
      </div>
    </section>

    <section className="team section-gray">
      <div className="container">
        <SectionHeading eyebrow="OUR PEOPLE" title="LEADERSHIP & MANAGEMENT" copy="Official leadership profiles will be added as verified information is provided." />
        <div className="team-grid">{[
          ['HIS HIGHNESS DR. MUMUNI SEIDU', 'PRESIDENT / CHAIRMAN / CEO', 'photo-1702726771451-5da363048f2f'],
          ['TEAM MEMBER', 'PROFILE TO BE PROVIDED', 'photo-1629740936456-4b990c27e503'],
          ['TEAM MEMBER', 'PROFILE TO BE PROVIDED', 'photo-1588347300869-4e8709274b1b']
        ].map(([n, r, i]) =>
          <article className="team-card" key={n + r}>
            <div className="team-image">
              <img src={`https://images.unsplash.com/${i}?auto=format&fit=crop&w=800&q=85`} alt="Team portrait placeholder" />
            </div>
            <h3>{n}</h3>
            <p>{r}</p>
          </article>
        )}
        </div>
      </div>
    </section>
  </>
}
