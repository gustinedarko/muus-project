import { Link, useParams } from 'react-router';
import { articles } from '../data/siteData.js';
import { PageBanner } from '../components/UI.jsx';

export function ArticleDetailPage() {

  const { slug } = useParams();
  const a = articles.find(x => x.slug === slug); if (!a) return

  <PageBanner eyebrow="NEWSROOM" title="ARTICLE NOT FOUND" />;

  return <>
    <PageBanner eyebrow={`${a.category} · ${a.date}`} title={a.title} copy={a.subtitle} image="photo-1497366754035-f200968a6e72" />
    <article className="article-detail container">
      <img src={a.image} alt="" />
      <p>{a.body}</p>
      <p className="status-note">
        Editorial concept prepared for the MUUS website. This is not a report of a confirmed company announcement.
      </p>
      <Link className="text-link" to="/news">← BACK TO ALL ARTICLES</Link>
    </article>
  </>
}
