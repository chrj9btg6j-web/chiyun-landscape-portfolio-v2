export const normalizePath = (value) => {
  const normalized = value.replace(/\/+$/, '');
  return normalized || '/';
};

export const getProjectSlug = (path) => {
  const match = normalizePath(path).match(/^\/projects\/([^/]+)$/);
  return match?.[1] ?? null;
};

export const isInternalPath = (path) => path.startsWith('/');
