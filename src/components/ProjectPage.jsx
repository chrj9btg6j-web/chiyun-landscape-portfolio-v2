import { Link } from './SiteLink';
import { PlateLightbox, PlateViewer, usePlateViewer } from './PlateViewer';
import { StoryReader } from './StoryReader';

export function ProjectPage({ project, onNavigate }) {
  const viewer = usePlateViewer();
  return (
    <main className="project-page">
      <section className="project-hero section-shell">
        <div className="project-hero__image-wrap">
          <img src={project.hero.image} alt={project.hero.alt} className="project-hero__image" />
        </div>
        <div className="project-hero__copy">
          <p className="eyebrow">{project.caseLabel} / {project.category}</p>
          <h1>{project.title}</h1>
          <p className="project-hero__subtitle">{project.subtitle}</p>
          <p className="project-hero__intro">{project.intro}</p>
          <dl className="meta-list">
            <div><dt>時間</dt><dd>{project.term}</dd></div>
            <div><dt>分類</dt><dd>{project.category}</dd></div>
          </dl>
        </div>
      </section>

      <section className="overview section-shell" aria-labelledby="overview-title">
        <div className="section-heading">
          <p className="eyebrow">{project.overview.eyebrow}</p>
          <h2 id="overview-title">{project.overview.title}</h2>
        </div>
        <div className="overview__grid">
          <div className="overview__problem">
            <p className="eyebrow">Problem</p>
            {project.overview.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="overview__position">
            <p className="eyebrow">Position</p>
            {project.overview.position.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <StoryReader story={project.story} />

      <section className="method section-shell" aria-labelledby="method-title">
        <div className="section-heading">
          <p className="eyebrow">{project.method.eyebrow}</p>
          <h2 id="method-title">{project.method.title}</h2>
        </div>
        <div className="method__list">
          {project.method.items.map((item, index) => (
            <div className="method__item" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
        <div className="method__spatial">
          <p className="eyebrow">{project.method.spatialTitle}</p>
          <p>{project.method.spatialBody}</p>
        </div>
      </section>

      <section className="content-plates section-shell" aria-labelledby="plates-title">
        <div className="section-heading">
          <p className="eyebrow">Figures / 圖板</p>
          <h2 id="plates-title">讓圖面自己建立閱讀順序</h2>
        </div>
        {project.contentSections.map((section) => (
          <article className="content-plate-section" key={section.eyebrow}>
            <div className="content-plate-section__copy">
              <p className="eyebrow">{section.eyebrow}</p>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </div>
            <div className="content-plate-section__figures">
              {section.figures.map((figure) => <PlateViewer key={`${section.eyebrow}-${figure.number}-${figure.asset}`} figure={figure} onOpen={viewer.open} />)}
            </div>
          </article>
        ))}
      </section>

      <section className="reflection section-shell" aria-labelledby="reflection-title">
        <div className="section-heading">
          <p className="eyebrow">{project.reflection.eyebrow}</p>
          <h2 id="reflection-title">{project.reflection.title}</h2>
        </div>
        <div className="reflection__grid">
          <div><p className="eyebrow">{project.reflection.outcome[0]}</p><p>{project.reflection.outcome[1]}</p></div>
          <div><p className="eyebrow">{project.reflection.next[0]}</p><p>{project.reflection.next[1]}</p></div>
        </div>
        {project.verifiedLink ? <a className="outline-link" href={project.verifiedLink.href} target="_blank" rel="noreferrer">{project.verifiedLink.label} ↗</a> : null}
      </section>

      <section className="project-neighbors section-shell" aria-label="相鄰作品">
        <Link to={project.previous.route} onNavigate={onNavigate} className="neighbor-link"><small>Previous</small><strong>{project.previous.title}</strong><span>{project.previous.meta}</span></Link>
        <Link to={project.next.route} onNavigate={onNavigate} className="neighbor-link neighbor-link--next"><small>Next</small><strong>{project.next.title}</strong><span>{project.next.meta}</span></Link>
      </section>
      <PlateLightbox figure={viewer.figure} onClose={viewer.close} />
    </main>
  );
}
