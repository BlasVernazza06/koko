import { describe, it, expect } from 'vitest';
import { formatDocText, resolveDocHref } from '@/lib/docParser';

describe('Documentation Inline Text & Link Parser (docParser.ts)', () => {
  describe('resolveDocHref', () => {
    it('should keep external links unchanged with isExternal true', () => {
      const res = resolveDocHref('https://github.com/BlasVernazza06/koko-cli', 'es');
      expect(res.href).toBe('https://github.com/BlasVernazza06/koko-cli');
      expect(res.isExternal).toBe(true);
    });

    it('should resolve internal links for spanish without /en/ prefix', () => {
      const res = resolveDocHref('/builder', 'es');
      expect(res.href).toBe('/builder');
      expect(res.isExternal).toBe(false);

      const resFromEn = resolveDocHref('/en/builder', 'es');
      expect(resFromEn.href).toBe('/builder');
    });

    it('should prepend /en for english locale if missing', () => {
      const res = resolveDocHref('/builder', 'en');
      expect(res.href).toBe('/en/builder');
      expect(res.isExternal).toBe(false);

      const resAlreadyEn = resolveDocHref('/en/builder', 'en');
      expect(resAlreadyEn.href).toBe('/en/builder');
    });

    it('should preserve anchor links unchanged', () => {
      const res = resolveDocHref('#overview', 'en');
      expect(res.href).toBe('#overview');
      expect(res.isExternal).toBe(false);
    });
  });

  describe('formatDocText', () => {
    it('should return empty string for falsy input', () => {
      expect(formatDocText('')).toBe('');
      expect(formatDocText(null as unknown as string)).toBe('');
    });

    it('should format inline code properly', () => {
      const result = formatDocText('Ejecuta `koko init` para comenzar');
      expect(result).toContain('<code class="font-mono text-[12.5px] text-text-main dark:text-slate-200 bg-bg-surface-muted/90 border border-border-subtle/80 px-1.5 py-0.5 rounded-md shadow-2xs font-semibold select-all">koko init</code>');
    });

    it('should format standard markdown links without external target when internal', () => {
      const resultEs = formatDocText('Revisa [Recetas de Producción](/docs/recipes-deep-dive)', 'es');
      expect(resultEs).toContain('href="/docs/recipes-deep-dive"');
      expect(resultEs).toContain('class="doc-inline-link text-brand-primary dark:text-[#9b8df7]');
      expect(resultEs).not.toContain('target="_blank"');
      expect(resultEs).toContain('>Recetas de Producción</a>');

      const resultEn = formatDocText('Check [Production Recipes](/docs/recipes-deep-dive)', 'en');
      expect(resultEn).toContain('href="/en/docs/recipes-deep-dive"');
    });

    it('should format path links (starting with /) with monospace styling', () => {
      const result = formatDocText('Prueba en [/builder](/builder)', 'es');
      expect(result).toContain('href="/builder"');
      expect(result).toContain('font-mono text-[13px] font-semibold');
      expect(result).toContain('>/builder</a>');

      const resultEn = formatDocText('Try in [/builder](/builder)', 'en');
      expect(resultEn).toContain('href="/en/builder"');
      expect(resultEn).toContain('font-mono text-[13px] font-semibold');
    });

    it('should add target="_blank" and rel="noopener noreferrer" for external links', () => {
      const result = formatDocText('Descarga desde [GitHub Releases](https://github.com/BlasVernazza06/koko-cli/releases)', 'es');
      expect(result).toContain('href="https://github.com/BlasVernazza06/koko-cli/releases"');
      expect(result).toContain('target="_blank" rel="noopener noreferrer"');
    });

    it('should escape HTML characters like <nombre> to prevent rendering issues', () => {
      const result = formatDocText('Usa `koko init <nombre>`');
      expect(result).toContain('&lt;nombre&gt;');
    });

    it('should format markdown bold text', () => {
      const result = formatDocText('Protocolo **Model Context Protocol (MCP)** nativo');
      expect(result).toContain('<strong class="text-text-main font-semibold">Model Context Protocol (MCP)</strong>');
    });

    it('should correctly handle both inline code and links in the same sentence', () => {
      const text = 'Usa `koko init` o visita [/builder](/builder) para crear tu app.';
      const formatted = formatDocText(text, 'es');
      expect(formatted).toContain('<code');
      expect(formatted).toContain('<a href="/builder"');
    });
  });
});
