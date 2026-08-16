import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { aboutContent, archiveFragments, featuredOrder, globalContent, projectBySlug, projects, source } from '../src/content/portfolioContent';
import { isInternalPath, normalizePath } from '../src/app/navigation';

const sourceAudit = readFileSync(new URL('../SOURCE_AUDIT_AGENT.md', import.meta.url), 'utf8').toLocaleLowerCase();

function collectText(value, key = '', output = []) {
  if (typeof value === 'string') {
    const isReference = ['image', 'route', 'href', 'primary', 'suppliedDisplayUrl', 'suppliedHrefUrl', 'key'].includes(key) || value.startsWith('/') || value.startsWith('http') || value.startsWith('/reference-assets');
    if (!isReference && value.trim().length >= 8) output.push(value);
    return output;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectText(item, key, output));
    return output;
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([childKey, childValue]) => collectText(childValue, childKey, output));
  }
  return output;
}

describe('reference content integrity', () => {
  it('keeps the seven confirmed cases in archive order', () => {
    expect(projects.map((project) => project.slug)).toEqual(['foundation', 'infinite', 'guoguang', 'wind', 'rail', 'old-city', 'competition']);
    expect(projects).toHaveLength(7);
    expect(featuredOrder).toEqual(['infinite', 'wind', 'rail', 'old-city', 'competition']);
  });

  it('keeps the eleven homepage spatial fragments as aliases to confirmed routes', () => {
    expect(archiveFragments).toHaveLength(11);
    archiveFragments.forEach((fragment) => expect(projects.some((project) => project.route === fragment.route)).toBe(true));
  });

  it('has local imagery and alternative text for every case hero', () => {
    projects.forEach((project) => {
      expect(projectBySlug[project.slug]).toBe(project);
      expect(project.hero.image).toMatch(/^\/reference-assets\//);
      expect(project.hero.alt.length).toBeGreaterThan(0);
      expect(project.archiveDescription.length).toBeGreaterThan(0);
      expect(project.route).toMatch(/^\/projects\//);
    });
  });

  it('keeps the source archive-card descriptions verbatim', () => {
    expect(projects.map((project) => project.archiveDescription)).toEqual([
      '用模型比較高點、凹陷、光線與視線，練習判斷空間高度和距離。',
      '用連續路徑和高差連接運動、行走與停留位置，取代封閉的單一器材區。',
      '以退縮、階梯和上下層路徑處理公園與河道超過四公尺的高差。',
      '依樹冠擺動、地表乾濕和停留位置，調整公園的入口、路徑、遮蔭、鋪面與排水。',
      '以中軸綠地和慢行路徑連接彰化車站、校園與產業空間。',
      '重新連接臺中車站、電子街、東協廣場與舊城街區的步行路線和停留位置。',
      '為豐原廟東街區重新安排行人動線、街角停留空間與店面前的人行範圍。',
    ]);
  });

  it('keeps data-layer text traceable to the read-only source audit', () => {
    const contentStrings = collectText({ globalContent, archiveFragments, aboutContent, projects });
    const normalizeEvidence = (value) => value.replace(/\s+/g, '').trim().toLocaleLowerCase();
    const normalizedAudit = normalizeEvidence(sourceAudit);
    const missing = [...new Set(contentStrings.filter((value) => !normalizedAudit.includes(normalizeEvidence(value))))];
    expect(missing).toEqual([]);
  });

  it('does not include forbidden or invented work names', () => {
    const serialized = JSON.stringify({ projects, archiveFragments });
    expect(serialized).not.toContain('春田窯');
    expect(serialized).not.toContain('待補資料');
  });

  it('keeps the verified source URLs explicit', () => {
    expect(source.primary).toBe('https://chiyun-landscape-portfolio.sam20131212.chatgpt.site');
    expect(source.suppliedDisplayUrl).toBe('https://chrj9btg6j-web.github.io/ciyunnnnnnnmsl/');
    expect(source.suppliedHrefUrl).toBe(source.primary);
  });
});

describe('navigation boundaries', () => {
  it('distinguishes internal paths from external links and anchors', () => {
    expect(isInternalPath('/projects')).toBe(true);
    expect(isInternalPath('https://www.2026walkable.com/promotion')).toBe(false);
    expect(isInternalPath('#overview')).toBe(false);
  });

  it('normalizes trailing slashes without changing route identity', () => {
    expect(normalizePath('/projects/')).toBe('/projects');
    expect(normalizePath('/')).toBe('/');
  });
});
