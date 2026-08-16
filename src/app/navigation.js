export const normalizePath = (value) => {
  const normalized = value.replace(/\/+$/, '');
  return normalized || '/';
};

const siteBasePath = normalizePath(import.meta.env?.BASE_URL ?? '/');

export const toSitePath = (path) => {
  const routePath = normalizePath(path);
  if (siteBasePath === '/') return routePath;
  return `${siteBasePath}${routePath === '/' ? '/' : routePath}`;
};

export const fromSitePath = (path) => {
  const sitePath = normalizePath(path);
  if (siteBasePath === '/') return sitePath;
  if (sitePath === siteBasePath) return '/';
  if (sitePath.startsWith(`${siteBasePath}/`)) return normalizePath(sitePath.slice(siteBasePath.length));
  return sitePath;
};

export const getProjectSlug = (path) => {
  const match = normalizePath(path).match(/^\/projects\/([^/]+)$/);
  return match?.[1] ?? null;
};

export const isInternalPath = (path) => path.startsWith('/');
