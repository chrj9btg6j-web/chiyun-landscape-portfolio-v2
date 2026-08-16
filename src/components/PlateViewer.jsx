import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export function PlateViewer({ figure, onOpen }) {
  return (
    <button type="button" className="plate" onClick={() => onOpen(figure)}>
      <span className="plate__image-wrap">
        <img src={figure.asset} alt={figure.alt} className="plate__image" loading="lazy" />
      </span>
      <span className="plate__caption">
        <span>{figure.number}</span>
        <span>{figure.caption}</span>
      </span>
    </button>
  );
}

export function PlateLightbox({ figure, onClose }) {
  return (
    <AnimatePresence>
      {figure ? (
        <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={figure.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" className="lightbox__backdrop" aria-label="關閉圖板" onClick={onClose} />
          <motion.div className="lightbox__panel" initial={{ y: 24, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.98 }}>
            <button type="button" className="lightbox__close" onClick={onClose} aria-label="關閉圖板">Close ×</button>
            <img src={figure.asset} alt={figure.alt} />
            <p>{figure.caption}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function usePlateViewer() {
  const [figure, setFigure] = useState(null);
  return { figure, open: setFigure, close: () => setFigure(null) };
}
