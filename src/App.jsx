import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { useEffect } from 'react';
import { SiteLayout } from './components/SiteLayout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { NewsPage } from './pages/NewsPage.jsx';
import { ArticleDetailPage } from './pages/ArticleDetailPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import './index.css';

function ScrollToTop() {
  const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); }, [pathname]); return null;
}

export default function App() {
  return <BrowserRouter><ScrollToTop /><SiteLayout><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/news" element={<NewsPage />} />
    <Route path="/news/:slug" element={<ArticleDetailPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></SiteLayout></BrowserRouter>;
}
