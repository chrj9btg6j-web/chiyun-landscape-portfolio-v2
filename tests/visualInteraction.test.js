import { describe, expect, it } from 'vitest';
import { archiveFragments, featuredOrder, projectBySlug, projects } from '../src/content/portfolioContent';
import { getProjectSlug, normalizePath } from '../src/app/navigation';
import { getSceneTone, parallaxLayers } from '../src/visual/visualTokens';

describe('visual interaction contracts', () => {
  it('keeps the visual field keyed to the confirmed seven-project sequence', () => {
    expect(Object.keys(projectBySlug)).toEqual(projects.map((project) => project.slug));
    expect(featuredOrder.every((slug) => projectBySlug[slug])).toBe(true);
    expect(projects.every((project) => getSceneTone(project.slug).color1.startsWith('#'))).toBe(true);
  });

  it('keeps every fragment connected to an existing route', () => {
    archiveFragments.forEach((fragment) => {
      const slug = getProjectSlug(normalizePath(fragment.route));
      expect(slug).toBeTruthy();
      expect(projectBySlug[slug]).toBeDefined();
    });
  });

  it('keeps the parallax field layered and progressively weighted', () => {
    expect(parallaxLayers.map((layer) => layer.key)).toEqual(['paper', 'topography', 'image', 'foreground']);
    expect(parallaxLayers.map((layer) => layer.speed)).toEqual([...parallaxLayers].sort((a, b) => a.speed - b.speed).map((layer) => layer.speed));
    expect(parallaxLayers.every((layer) => layer.speed >= 0 && layer.speed <= 1)).toBe(true);
  });
});
