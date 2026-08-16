import { useEffect, useState } from 'react';
import { fromSitePath, getProjectSlug, normalizePath, toSitePath } from './app/navigation';
import { AboutPage } from './components/AboutPage';
import { Link } from './components/SiteLink';
import { OpeningField } from './components/OpeningField';
import { ProjectPage } from './components/ProjectPage';
import { SiteHeader } from './components/SiteHeader';
import { archiveFragments, aboutContent, globalContent, projectBySlug, projects, featuredOrder } from './content/portfolioContent';

function Footer({ onNavigate }) {
  return <footer className="site-footer"><span>CYC—LA</span><span>{globalContent.footerDescriptor}</span><Link to="/about" onNavigate={onNavigate}>About ↗</Link></footer>;
}

function HomePage({ onNavigate }) {
  const [activeSlug, setActiveSlug] = useState(featuredOrder[0] ?? projects[0].slug);
  const [activeFilter, setActiveFilter] = useState('全部');
  const categories = ['全部', ...new Set(projects.map((project) => project.category))];
  const filteredProjects = activeFilter === '全部' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <main className="home-page">
      <OpeningField projects={projects} activeSlug={activeSlug} onSelect={setActiveSlug} onOpenProject={(slug) => onNavigate(`/projects/${slug}`)} />
      <section className="archive section-shell" id="projects">
        <div className="section-heading section-heading--row">
          <div><p className="eyebrow">Archive / 01—07</p><h2>作品沿著時間展開</h2></div>
          <div className="filter-row" aria-label="作品分類篩選">{categories.map((category) => <button key={category} type="button" className={activeFilter === category ? 'is-active' : ''} onClick={() => setActiveFilter(category)}>{category}</button>)}</div>
        </div>
        <div className="archive__grid">
          {filteredProjects.map((project) => <button type="button" className={`archive-tile ${activeSlug === project.slug ? 'is-active' : ''}`} key={project.slug} onClick={() => { setActiveSlug(project.slug); onNavigate(`/projects/${project.slug}`); }}><img src={project.hero.image} alt={project.hero.alt} loading="lazy" /><span><small>{project.number} / {project.term}</small><strong>{project.title}</strong><em>{project.archiveDescription}</em></span></button>)}
        </div>
      </section>
      <section className="fragment-field section-shell">
        <div className="section-heading"><p className="eyebrow">Spatial fragments / 11</p><h2>同一條作品軸上的片段</h2></div>
        <div className="fragment-field__rail">{archiveFragments.map((fragment) => { const project = projectBySlug[fragment.route.split('/').pop()]; return <button type="button" className="fragment" key={fragment.key} onClick={() => onNavigate(fragment.route)}><img src={project?.hero.image} alt="" loading="lazy" /><span><small>{fragment.term}</small><strong>{fragment.title}</strong><em>{fragment.english}</em></span></button>; })}</div>
      </section>
      <section className="home-about section-shell"><div><p className="eyebrow">{aboutContent.eyebrow}</p><h2>{aboutContent.title}</h2><Link to="/about" onNavigate={onNavigate} className="text-link">沿著方法閱讀 About ↗</Link></div><div className="home-about__period">{aboutContent.identity.map((item) => <span key={item}>{item}</span>)}</div></section>
    </main>
  );
}

export default function App() {
  const [path, setPath] = useState(() => fromSitePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(fromSitePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (path !== '/projects') return;
    requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [path]);

  const navigate = (nextPath) => {
    if (nextPath === path) return;
    window.history.pushState({}, '', toSitePath(nextPath));
    setPath(normalizePath(nextPath));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const slug = getProjectSlug(path);
  const page = path === '/about' ? <AboutPage /> : slug && projectBySlug[slug] ? <ProjectPage project={projectBySlug[slug]} onNavigate={navigate} /> : <HomePage onNavigate={navigate} />;

  return <><SiteHeader path={path} onNavigate={navigate} />{page}<Footer onNavigate={navigate} /></>;
}
