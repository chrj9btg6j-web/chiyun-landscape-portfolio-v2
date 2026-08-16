import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PlateLightbox, usePlateViewer } from './PlateViewer';

export function StoryReader({ story }) {
  const [activeStep, setActiveStep] = useState(0);
  const viewer = usePlateViewer();
  const figure = story.images[Math.min(activeStep, story.images.length - 1)] ?? story.images[0];

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') setActiveStep((value) => Math.min(value + 1, story.steps.length - 1));
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') setActiveStep((value) => Math.max(value - 1, 0));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [story.steps.length]);

  return (
    <section className="story-reader section-shell" aria-labelledby="story-title">
      <div className="section-heading">
        <p className="eyebrow">{story.eyebrow}</p>
        <h2 id="story-title">{story.title}</h2>
        <p>{story.intro}</p>
      </div>
      <div className="story-reader__layout">
        <div className="story-reader__visual">
          <motion.img key={figure.asset} src={figure.asset} alt={figure.alt} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.42 }} />
          <button type="button" className="story-reader__open" onClick={() => viewer.open(figure)}>查看完整圖板 ↗</button>
          <p>{figure.caption}</p>
        </div>
        <ol className="story-reader__steps">
          {story.steps.map((item, index) => (
            <li key={item[0]}>
              <button type="button" className={index === activeStep ? 'is-active' : ''} onClick={() => setActiveStep(index)} aria-current={index === activeStep ? 'step' : undefined}>
                <span>{item[0]}</span>
                <span>
                  <small>{item[1]}</small>
                  <strong>{item[2]}</strong>
                  <em>{item[3]}</em>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <PlateLightbox figure={viewer.figure} onClose={viewer.close} />
    </section>
  );
}
