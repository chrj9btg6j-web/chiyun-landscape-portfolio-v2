import { motion } from 'motion/react';
import { useRef } from 'react';

export function ProjectArc({ projects, activeSlug, onSelect }) {
  const dragState = useRef(null);
  const suppressClick = useRef(false);
  const activeIndex = Math.max(projects.findIndex((project) => project.slug === activeSlug), 0);

  const selectRelative = (offset) => {
    const nextIndex = Math.min(Math.max(activeIndex + offset, 0), projects.length - 1);
    onSelect(projects[nextIndex].slug);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragState.current = { startX: event.clientX, moved: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragState.current) return;
    const distance = event.clientX - dragState.current.startX;
    if (Math.abs(distance) < 28) return;
    dragState.current.moved = true;
    suppressClick.current = true;
    const direction = distance < 0 ? 1 : -1;
    selectRelative(direction);
    dragState.current.startX = event.clientX;
  };

  const handlePointerUp = (event) => {
    dragState.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    window.setTimeout(() => { suppressClick.current = false; }, 0);
  };

  return (
    <div
      className="project-arc"
      role="list"
      aria-label="作品索引"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {projects.map((project, index) => {
        const active = project.slug === activeSlug;
        const curve = Math.abs(index - (projects.length - 1) / 2) * 8;
        return (
          <motion.button
            key={project.slug}
            type="button"
            role="listitem"
            className={`project-arc__item ${active ? 'is-active' : ''}`}
            style={{ '--arc-offset': `${curve}px` }}
            onClick={(event) => {
              if (suppressClick.current) {
                event.preventDefault();
                suppressClick.current = false;
                return;
              }
              onSelect(project.slug);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                selectRelative(1);
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                selectRelative(-1);
              }
              if (event.key === 'Home') {
                event.preventDefault();
                onSelect(projects[0].slug);
              }
              if (event.key === 'End') {
                event.preventDefault();
                onSelect(projects[projects.length - 1].slug);
              }
            }}
            aria-pressed={active}
            aria-label={`${project.number} ${project.title}`}
            whileTap={{ scale: 0.97 }}
          >
            <span className="project-arc__image-wrap">
              <img src={project.hero.image} alt="" className="project-arc__image" />
            </span>
            <span className="project-arc__meta">
              <small>{project.number}</small>
              <span>{project.title}</span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
