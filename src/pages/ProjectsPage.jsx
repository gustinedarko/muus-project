import { useMemo, useState } from 'react';
import { projects, categories } from '../data/siteData.js';
import { PageBanner, ProjectCard } from '../components/UI.jsx';

export function ProjectsPage() {
  const [active, setActive] = useState('ALL');
  const shown = useMemo(() => active === 'ALL' ? projects : projects.filter(p => p.category === active), [active]);

  return <>
    <PageBanner eyebrow="OUR PORTFOLIO" title="PROJECTS & INITIATIVES" copy="Explore the development initiatives and international business opportunities identified in the MUUS portfolio." image="photo-1486406146926-c627a92ad1ab" />
    <section className="projects-list section-white">
      <div className="container">
        <div className="filters">{categories.map(c =>
          <button key={c} className={`filter ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>{c}</button>
        )}
        </div>
        <div className="project-list-grid">
          {shown.map(p => <ProjectCard project={p} key={p.slug} />)}
        </div>
      </div>
    </section>
  </>
}
