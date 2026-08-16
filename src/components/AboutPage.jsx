import { aboutContent } from '../content/portfolioContent';
import { PlateLightbox, usePlateViewer } from './PlateViewer';

export function AboutPage() {
  const viewer = usePlateViewer();
  return (
    <main className="about-page">
      <section className="about-intro section-shell">
        <div><p className="eyebrow">{aboutContent.eyebrow}</p><h1>{aboutContent.title}</h1></div>
        <div className="identity-block">{aboutContent.identity.map((item) => <p key={item}>{item}</p>)}</div>
      </section>
      <section className="position section-shell">
        <div className="section-heading"><p className="eyebrow">{aboutContent.position.eyebrow}</p><h2>{aboutContent.position.title}</h2></div>
        <div className="position__prose">{aboutContent.position.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="about-method section-shell">
        <div className="section-heading"><p className="eyebrow">{aboutContent.methods.eyebrow}</p><h2>{aboutContent.methods.title}</h2></div>
        <div className="method__list">{aboutContent.methods.items.map(([number, title, body]) => <article className="method__item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
      </section>
      <section className="learning section-shell">
        <div className="section-heading"><p className="eyebrow">{aboutContent.learning.eyebrow}</p><h2>{aboutContent.learning.title}</h2><p>{aboutContent.learning.description}</p></div>
        <div className="learning__timeline">{aboutContent.learning.items.map((item) => <article className="learning__item" key={item.term}><div className="learning__image-wrap"><img src={item.image} alt={item.alt} loading="lazy" /></div><div className="learning__copy"><span>{item.number} / {item.term}</span><h3>{item.title}</h3><p>{item.subtitle}</p><p>{item.body}</p></div></article>)}</div>
      </section>
      <section className="capabilities section-shell">
        <div className="section-heading"><p className="eyebrow">{aboutContent.capabilities.eyebrow}</p><h2>{aboutContent.capabilities.title}</h2></div>
        <div className="capabilities__grid">{aboutContent.capabilities.items.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
      </section>
      <section className="verified section-shell">
        <div className="verified__image-wrap"><img src={aboutContent.verifiedRecord.image} alt={aboutContent.verifiedRecord.alt} loading="lazy" /></div>
        <div className="verified__copy"><p className="eyebrow">{aboutContent.verifiedRecord.eyebrow}</p><h2>{aboutContent.verifiedRecord.title}</h2><p>{aboutContent.verifiedRecord.body}</p><a className="outline-link" href={aboutContent.verifiedRecord.link} target="_blank" rel="noreferrer">{aboutContent.verifiedRecord.linkLabel} ↗</a></div>
      </section>
      <PlateLightbox figure={viewer.figure} onClose={viewer.close} />
    </main>
  );
}
