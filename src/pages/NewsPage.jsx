import { articles } from '../data/siteData.js';
import { PageBanner, ArticleCard } from '../components/UI.jsx';

export function NewsPage() {
  return <>
    <PageBanner eyebrow="NEWS & INSIGHTS" title="THE LATEST FROM MUUS" copy="Editorial perspectives on the sectors, ideas and opportunities that matter to MUUS." image="photo-1497366754035-f200968a6e72" />
    <section className="news-page section-white">
      <div className="container">
        <div className="filters">
          <span className="filter active">ALL ARTICLES</span>
          <span className="filter">HEALTHCARE</span>
          <span className="filter">INFRASTRUCTURE</span>
          <span className="filter">TRADE & COMMERCE</span>
        </div>
        <div className="news-grid">{articles.map(a => <ArticleCard article={a} key={a.slug} />)}
        </div>
      </div>
    </section>
  </>
}
