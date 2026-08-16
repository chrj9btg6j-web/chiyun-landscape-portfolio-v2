export const sceneTones = {
  foundation: { color1: '#e9e1d1', color2: '#857d70', color3: '#25322d', accent: '#857d70' },
  infinite: { color1: '#d5d8bf', color2: '#38806d', color3: '#192c28', accent: '#38806d' },
  guoguang: { color1: '#d8d2c2', color2: '#7b9588', color3: '#283a36', accent: '#7b9588' },
  wind: { color1: '#e5e1c5', color2: '#68936c', color3: '#253c33', accent: '#68936c' },
  rail: { color1: '#d8dde0', color2: '#536b73', color3: '#1e2b31', accent: '#536b73' },
  'old-city': { color1: '#e4c8ab', color2: '#b0643f', color3: '#3b302a', accent: '#b0643f' },
  competition: { color1: '#e0c3a8', color2: '#c8754d', color3: '#392820', accent: '#c8754d' },
};

export const getSceneTone = (slug) => sceneTones[slug] ?? sceneTones.foundation;

export const parallaxLayers = [
  { key: 'paper', speed: 0.08 },
  { key: 'topography', speed: 0.18 },
  { key: 'image', speed: 0.42 },
  { key: 'foreground', speed: 0.72 },
];
