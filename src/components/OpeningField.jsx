import { AnimatePresence, motion } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../app/useMediaQuery';
import { getSceneTone, parallaxLayers } from '../visual/visualTokens';
import { ProjectArc } from './ProjectArc';

const ShaderField = lazy(() => import('./ShaderField'));

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function OpeningField({ projects, activeSlug, onSelect, onOpenProject }) {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const desktop = useMediaQuery('(min-width: 900px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const activeProject = projects.find((project) => project.slug === activeSlug) ?? projects[0];
  const tone = getSceneTone(activeProject.slug);

  useEffect(() => {
    const updateProgress = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const range = Math.max(node.offsetHeight - window.innerHeight, 1);
      setScrollProgress(clamp(-rect.top / range, 0, 1));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const shift = (speed, max = 120) => `${(scrollProgress * speed * max).toFixed(2)}px`;

  return (
    <section
      ref={sectionRef}
      className="opening-field"
      style={{ '--scene-accent': tone.accent, '--scene-progress': scrollProgress }}
    >
      <div className="opening-field__sticky">
        <div className="opening-field__paper" style={{ transform: `translate3d(0, ${shift(parallaxLayers[0].speed, 90)}, 0)` }} />
        <div className="opening-field__topography" style={{ transform: `translate3d(0, ${shift(parallaxLayers[1].speed)}, 0)` }} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        {desktop && !reducedMotion ? <Suspense fallback={null}><ShaderField slug={activeProject.slug} enabled /></Suspense> : null}
        <motion.div className="opening-field__image-layer" style={{ transform: `translate3d(0, ${shift(parallaxLayers[2].speed)}, 0)` }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProject.slug}
              src={activeProject.hero.image}
              alt={activeProject.hero.alt}
              className="opening-field__image"
              initial={{ opacity: 0, scale: 1.05, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, scale: 0.98, clipPath: 'inset(100% 0 0% 0)' }}
              transition={{ duration: reducedMotion ? 0.01 : 0.72, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </motion.div>
        <div className="opening-field__wash" style={{ transform: `translate3d(0, ${shift(parallaxLayers[3].speed)}, 0)` }} aria-hidden="true" />

        <div className="opening-field__content">
          <div className="opening-field__eyebrow">
            <span>Visual field / 01—07</span>
            <span>Scroll to move through the archive</span>
          </div>
          <div className="opening-field__title-block">
            <p className="eyebrow">{activeProject.caseLabel} / {activeProject.category}</p>
            <h1>{activeProject.title}</h1>
            <p className="opening-field__subtitle">{activeProject.subtitle}</p>
            <p className="opening-field__description">{activeProject.archiveDescription}</p>
            <button type="button" className="text-link" onClick={() => onOpenProject(activeProject.slug)}>
              讀取完整圖面 <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="opening-field__status" aria-live="polite">
            <span className="opening-field__status-number">{activeProject.number}</span>
            <span>{activeProject.term}</span>
          </div>
        </div>

        <div className="opening-field__arc-wrap">
          <ProjectArc projects={projects} activeSlug={activeSlug} onSelect={onSelect} />
        </div>
        <div className="opening-field__scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </div>
    </section>
  );
}
