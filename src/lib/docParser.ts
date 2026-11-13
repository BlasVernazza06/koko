/**
 * Utility to parse and format inline documentation text:
 * 1. Markdown Links [label](url) -> formatted <a> tag with custom palette and external handling
 * 2. Inline Code `code` -> styled <code> badge
 * 3. Markdown Bold **text** -> styled <strong> tag
 */

export function resolveDocHref(url: string, lang: 'es' | 'en' = 'es'): { href: string; isExternal: boolean } {
  const isExternal = /^https?:\/\//i.test(url);
  if (isExternal || url.startsWith('#') || url.startsWith('mailto:')) {
    return { href: url, isExternal };
  }

  let href = url;
  if (lang === 'en') {
    if (!href.startsWith('/en/') && href !== '/en') {
      href = href.startsWith('/') ? `/en${href}` : `/en/${href}`;
    }
  } else {
    if (href.startsWith('/en/')) {
      href = href.slice(3);
    } else if (href === '/en') {
      href = '/';
    }
  }

  return { href, isExternal: false };
}

export function formatDocText(text: string, lang: 'es' | 'en' = 'es'): string {
  if (!text || typeof text !== 'string') return '';

  // 1. Escape HTML special characters to avoid injection or breaking on placeholders like <nombre>
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 2. Protect and transform inline code blocks: `code`
  const codeSpans: string[] = [];
  const textWithoutCode = escaped.replace(/`([^`]+)`/g, (_match, codeContent) => {
    const idx = codeSpans.length;
    const codeHtml = `<code class="font-mono text-[12.5px] text-text-main dark:text-slate-200 bg-bg-surface-muted/90 border border-border-subtle/80 px-1.5 py-0.5 rounded-md shadow-2xs font-semibold select-all">${codeContent}</code>`;
    codeSpans.push(codeHtml);
    return `__DOC_CODE_SPAN_${idx}__`;
  });

  // 3. Transform markdown links: [label](url)
  const textWithLinks = textWithoutCode.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, rawLabel, rawUrl) => {
    const label = rawLabel.trim();
    const cleanUrl = rawUrl.trim();
    const { href, isExternal } = resolveDocHref(cleanUrl, lang);

    const isPathLabel = label.startsWith('/');
    const pathClass = isPathLabel ? 'font-mono text-[13px] font-semibold' : '';
    const baseClass = 'doc-inline-link text-brand-primary dark:text-[#9b8df7] hover:text-brand-secondary dark:hover:text-[#b4a7fc] font-medium underline underline-offset-[3.5px] decoration-brand-primary/40 dark:decoration-[#9b8df7]/50 hover:decoration-brand-primary dark:hover:decoration-[#9b8df7] transition-all duration-150';
    const linkClass = pathClass ? `${baseClass} ${pathClass}` : baseClass;
    const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';

    return `<a href="${href}" class="${linkClass}"${targetAttr}>${label}</a>`;
  });

  // 4. Transform markdown bold: **bold text**
  const textWithBold = textWithLinks.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-text-main font-semibold">$1</strong>');

  // 5. Restore protected code spans
  return textWithBold.replace(/__DOC_CODE_SPAN_(\d+)__/g, (_match, indexStr) => {
    const idx = Number(indexStr);
    return codeSpans[idx] ?? '';
  });
}
