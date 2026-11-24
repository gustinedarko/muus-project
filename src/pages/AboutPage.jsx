import { PageBanner, SectionHeading } from '../components/UI.jsx';
export function AboutPage() {
  return <>
    <PageBanner eyebrow="ABOUT MUUS" title="WHO WE ARE" copy="A forward-looking international business and development company." image="photo-1497366754035-f200968a6e72" />
    <section className="about-page section-gray">
      <div className="about-inner">
        <SectionHeading eyebrow="OUR COMPANY" title="DRIVING PROGRESS THROUGH STRATEGIC GLOBAL PARTNERSHIPS" center />
        <div className="about-copy">
          <p>
            MUUS INTERNATIONAL SDN BHD LTD is a diversified international business and development company focused on strategic investments, infrastructure development, international trade and large-scale project opportunities.
          </p>
          <p>
            With an international outlook and a commitment to meaningful partnerships, MUUS seeks to connect governments, institutions, investors and private-sector stakeholders in pursuit of projects that contribute to economic growth and sustainable development.
          </p>
          <p>
            From healthcare infrastructure and affordable housing to transportation, ports and international trade, the company's vision is centred on identifying opportunities, developing strategic relationships and advancing projects with long-term value.
          </p>
          <p>
            MUUS INTERNATIONAL is driven by a forward-looking approach to development, collaboration and global business opportunities.
          </p>
        </div>
      </div>
    </section>

    <section className="about-pillars section-white">
      <div className="container">
        <SectionHeading eyebrow="OUR FOCUS" title="CONNECTING VISION TO GLOBAL OPPORTUNITIES" />
        <div className="pillar-grid">{[['01', 'STRATEGIC INVESTMENT'], ['02', 'INFRASTRUCTURE DEVELOPMENT'], ['03', 'INTERNATIONAL TRADE'], ['04', 'GLOBAL PARTNERSHIPS']].map(([n, t]) => <div key={n}><b>{n}</b>
          <h3>{t}</h3>
        </div>)}
        </div>
      </div>
    </section>
  </>
}
