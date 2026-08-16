import { isInternalPath, toSitePath } from '../app/navigation';

export function Link({ to, onNavigate, children, active = false, className = '' }) {
  const handleClick = (event) => {
    if (!isInternalPath(to)) return;
    event.preventDefault();
    onNavigate(to);
  };

  return (
    <a href={toSitePath(to)} onClick={handleClick} className={`${className} ${active ? 'is-active' : ''}`.trim()}>
      {children}
    </a>
  );
}
