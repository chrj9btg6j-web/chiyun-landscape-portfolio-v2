import { Link } from './SiteLink';

export function SiteHeader({ path, onNavigate }) {
  return (
    <header className="site-header">
      <Link to="/" onNavigate={onNavigate} className="site-header__brand">
        <span>CYC—LA</span>
        <small>Landscape / Urban / Human</small>
      </Link>
      <nav className="site-header__nav" aria-label="主要導覽">
        <Link to="/projects" onNavigate={onNavigate} active={path.startsWith('/projects')}>
          Works
        </Link>
        <Link to="/about" onNavigate={onNavigate} active={path === '/about'}>
          About
        </Link>
      </nav>
      <span className="site-header__period">2023—2026</span>
    </header>
  );
}
