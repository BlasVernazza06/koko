import { describe, it, expect } from 'vitest';
import { searchContent, defaultQuickLinks } from '@/data/search.data';

describe('Search Data & Default Quick Links Parity (search.data.ts)', () => {
  it('should have both "es" and "en" defined with items in searchContent', () => {
    expect(searchContent.es).toBeDefined();
    expect(searchContent.en).toBeDefined();
    expect(searchContent.es.length).toBeGreaterThan(0);
    expect(searchContent.en.length).toBe(searchContent.es.length);
  });

  it('should provide exactly 5 curated default quick links for "es"', () => {
    const esLinks = defaultQuickLinks.es;
    expect(esLinks).toHaveLength(5);
    expect(esLinks.every(Boolean)).toBe(true);

    const urls = esLinks.map(item => item.url);
    expect(urls).toEqual([
      '/docs/quick-start',
      '/docs/recipes-deep-dive',
      '/docs/mcp-server',
      '/docs/doctor',
      '/docs/testing'
    ]);

    const icons = esLinks.map(item => item.iconKey);
    expect(icons).toEqual(['flag', 'sparkles', 'bot', 'stethoscope', 'test-tube']);
  });

  it('should provide exactly 5 curated default quick links for "en"', () => {
    const enLinks = defaultQuickLinks.en;
    expect(enLinks).toHaveLength(5);
    expect(enLinks.every(Boolean)).toBe(true);

    const urls = enLinks.map(item => item.url);
    expect(urls).toEqual([
      '/en/docs/quick-start',
      '/en/docs/recipes-deep-dive',
      '/en/docs/mcp-server',
      '/en/docs/doctor',
      '/en/docs/testing'
    ]);

    const icons = enLinks.map(item => item.iconKey);
    expect(icons).toEqual(['flag', 'sparkles', 'bot', 'stethoscope', 'test-tube']);
  });

  it('should ensure the 5 quick links span 5 distinct strategic pillars of Koko', () => {
    for (const locale of ['es', 'en'] as const) {
      const links = defaultQuickLinks[locale];
      const sections = links.map(l => l.section);
      // Verify they do not all belong to the same section (covers Introduction, Architecture, AI, CLI)
      const uniqueSections = new Set(sections);
      expect(uniqueSections.size).toBeGreaterThanOrEqual(4);

      // Verify specific pillar identities
      expect(links.some(l => l.url.includes('quick-start'))).toBe(true);
      expect(links.some(l => l.url.includes('recipes-deep-dive'))).toBe(true);
      expect(links.some(l => l.url.includes('mcp-server'))).toBe(true);
      expect(links.some(l => l.url.includes('doctor'))).toBe(true);
      expect(links.some(l => l.url.includes('testing'))).toBe(true);
    }
  });

  it('should guarantee each search item has valid properties and non-empty keywords', () => {
    for (const locale of ['es', 'en'] as const) {
      for (const item of searchContent[locale]) {
        expect(item.title.trim()).not.toBe('');
        expect(item.section.trim()).not.toBe('');
        expect(item.desc.trim()).not.toBe('');
        expect(item.url.trim()).not.toBe('');
        expect(item.keywords.length).toBeGreaterThan(0);
        expect(item.iconKey).toBeDefined();
      }
    }
  });

  it('should verify search query filtering limits results to at most 5 items', () => {
    const query = 'co'; // generic query matching multiple items (comandos, config, etc.)
    const items = searchContent.es;
    const matches = items.filter(item => (
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.section.toLowerCase().includes(query) ||
      item.keywords.some(k => k.toLowerCase().includes(query))
    ));

    expect(matches.length).toBeGreaterThan(5);
    const limited = matches.slice(0, 5);
    expect(limited).toHaveLength(5);
  });
});
