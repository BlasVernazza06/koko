<script lang="ts">
  import type { DocSection } from '@/data/docs/types';
  import { Copy, Check, MoreHorizontal, ArrowUpRight } from '@lucide/svelte';

  interface Props {
    activeSection: DocSection;
    lang?: 'es' | 'en';
    showCopyPage?: boolean;
    class?: string;
  }

  const {
    activeSection,
    lang = 'es',
    showCopyPage = true,
    class: className = ''
  }: Props = $props();

  let isOpen = $state(false);
  let copied = $state(false);
  let containerRef = $state<HTMLDivElement | null>(null);

  const labels = $derived({
    copyPage: lang === 'es' ? 'Copiar página' : 'Copy page',
    copied: lang === 'es' ? '¡Copiado!' : 'Copied!',
    viewMarkdown: lang === 'es' ? 'Ver como Markdown' : 'View as Markdown',
    openClaude: lang === 'es' ? 'Abrir en Claude' : 'Open in Claude',
    openChatGPT: lang === 'es' ? 'Abrir en ChatGPT' : 'Open in ChatGPT',
    moreOptions: lang === 'es' ? 'Más opciones de la página' : 'More page options',
  });

  function generateMarkdown(): string {
    let md = `# ${activeSection.title}\n\n`;
    if (activeSection.subtitle) {
      md += `> ${activeSection.subtitle}\n\n`;
    }
    if (activeSection.category) {
      md += `**Categoría / Category:** ${activeSection.category}\n\n`;
    }
    md += `---\n\n`;

    activeSection.content.forEach((block) => {
      md += `## ${block.title}\n\n`;

      if (block.callout) {
        const typeLabel = block.callout.type.toUpperCase();
        md += `> [!${typeLabel}] ${block.callout.title ? `**${block.callout.title}**\n> ` : ''}${block.callout.text}\n\n`;
      }

      if (block.body && block.body.length > 0) {
        block.body.forEach((p) => {
          md += `${p}\n\n`;
        });
      }

      if (block.pre) {
        md += `\`\`\`bash\n${block.pre}\n\`\`\`\n\n`;
      }

      if (block.bullets && block.bullets.length > 0) {
        block.bullets.forEach((b) => {
          md += `- ${b}\n`;
        });
        md += '\n';
      }

      if (block.table) {
        md += `| ${block.table.headers.join(' | ')} |\n`;
        md += `| ${block.table.headers.map(() => '---').join(' | ')} |\n`;
        block.table.rows.forEach((row) => {
          md += `| ${row.join(' | ')} |\n`;
        });
        md += '\n';
      }

      if (block.nestedBlocks && block.nestedBlocks.length > 0) {
        block.nestedBlocks.forEach((nested) => {
          md += `### ${nested.title}\n\n`;
          if (nested.body && nested.body.length > 0) {
            nested.body.forEach((np) => {
              md += `${np}\n\n`;
            });
          }
          if (nested.pre) {
            md += `\`\`\`bash\n${nested.pre}\n\`\`\`\n\n`;
          }
          if (nested.bullets && nested.bullets.length > 0) {
            nested.bullets.forEach((b) => {
              md += `- ${b}\n`;
            });
            md += '\n';
          }
          if (nested.table) {
            md += `| ${nested.table.headers.join(' | ')} |\n`;
            md += `| ${nested.table.headers.map(() => '---').join(' | ')} |\n`;
            nested.table.rows.forEach((row) => {
              md += `| ${row.join(' | ')} |\n`;
            });
            md += '\n';
          }
        });
      }
    });

    return md;
  }

  async function handleCopyPage() {
    const md = generateMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1800);
    } catch {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = md;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1800);
    }
  }

  function handleViewMarkdown() {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    isOpen = false;
  }

  function handleOpenInClaude() {
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const prompt = lang === 'es'
      ? `Tengo una pregunta sobre la documentación de Koko CLI (${activeSection.title}):\n${currentUrl}\n\nContexto: ${activeSection.subtitle || activeSection.title}`
      : `I have a question about this Koko CLI documentation page (${activeSection.title}):\n${currentUrl}\n\nContext: ${activeSection.subtitle || activeSection.title}`;
    const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
    window.open(claudeUrl, '_blank', 'noopener,noreferrer');
    isOpen = false;
  }

  function handleOpenInChatGPT() {
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const prompt = lang === 'es'
      ? `Tengo una pregunta sobre la documentación de Koko CLI (${activeSection.title}):\n${currentUrl}\n\nContexto: ${activeSection.subtitle || activeSection.title}`
      : `I have a question about this Koko CLI documentation page (${activeSection.title}):\n${currentUrl}\n\nContext: ${activeSection.subtitle || activeSection.title}`;
    const chatGptUrl = `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
    window.open(chatGptUrl, '_blank', 'noopener,noreferrer');
    isOpen = false;
  }

  function toggleMenu(e: MouseEvent) {
    e.stopPropagation();
    isOpen = !isOpen;
  }

  function handleClickOutside(event: MouseEvent) {
    if (containerRef && !containerRef.contains(event.target as Node)) {
      isOpen = false;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isOpen) {
      isOpen = false;
    }
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    if (isOpen) {
      window.addEventListener('click', handleClickOutside);
      window.addEventListener('keydown', handleKeydown);
    } else {
      window.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleKeydown);
    }

    return () => {
      window.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleKeydown);
    };
  });
</script>

<div bind:this={containerRef} class={`relative inline-flex items-center gap-2 select-none ${className}`}>
  {#if showCopyPage}
    <!-- Copy Page Pill Button (Zero Layout Shift via Grid Overlay) -->
    <button
      type="button"
      onclick={handleCopyPage}
      class={`relative inline-grid grid-cols-1 grid-rows-1 items-center px-4 py-3 rounded-full border border-button-border hover:border-border-subtle bg-button-bg text-xs font-medium transition-all duration-150 cursor-pointer shadow-2xs active:scale-95 group shrink-0`}
      aria-label={copied ? labels.copied : labels.copyPage}
      title={copied ? labels.copied : labels.copyPage}
    >
      <!-- State 1: Default (Copiar página / Copy page) -->
      <span
        class={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-all duration-150 ${
          copied ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100 text-text-main'
        }`}
        aria-hidden={copied}
      >
        <Copy size={13} class="text-text-muted group-hover:text-text-main shrink-0" />
        <span class="whitespace-nowrap">{labels.copyPage}</span>
      </span>

      <!-- State 2: Copied (¡Copiado! / Copied!) -->
      <span
        class={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-all duration-150 ${
          copied ? 'opacity-100 scale-100 text-emerald-600 dark:text-emerald-400 font-semibold' : 'opacity-0 scale-95 pointer-events-none'
        }`}
        aria-hidden={!copied}
      >
        <Check size={13} class="text-emerald-500 dark:text-emerald-400 shrink-0" />
        <span class="whitespace-nowrap">{labels.copied}</span>
      </span>
    </button>
  {/if}

  <!-- 3 Dots (More options) Button -->
  <button
    type="button"
    onclick={toggleMenu}
    aria-expanded={isOpen}
    aria-haspopup="menu"
    class={`w-10 h-10 rounded-full border border-button-border hover:border-border-subtle bg-button-bg text-main hover:text-text-main flex items-center justify-center transition-all duration-150 cursor-pointer shadow-2xs active:scale-95 group shrink-0 ${
      isOpen ? 'border-brand-primary/50 text-text-main ring-2 ring-brand-primary/20 bg-button-hover' : ''
    }`}
    aria-label={labels.moreOptions}
    title={labels.moreOptions}
  >
    <MoreHorizontal size={18} class="transition-transform group-hover:scale-110" />
  </button>

  <!-- Dropdown Menu -->
  {#if isOpen}
    <div
      role="menu"
      tabindex="-1"
      class="absolute right-0 top-full mt-2 w-52 sm:w-56 rounded-[18px] border border-border-elevated bg-bg-elevated p-1.5 shadow-xl dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)] z-50 flex flex-col gap-0.5 animate-in fade-in zoom-in-95 duration-150 origin-top-right focus:outline-none"
    >
      <!-- Option 1: View as Markdown -->
      <button
        type="button"
        role="menuitem"
        onclick={handleViewMarkdown}
        class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-text-muted hover:text-text-main hover:bg-slate-100/60 dark:hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
      >
        <span class="truncate">{labels.viewMarkdown}</span>
        <ArrowUpRight size={14} class="text-text-muted/70 group-hover:text-text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
      </button>

      <!-- Option 2: Open in Claude -->
      <button
        type="button"
        role="menuitem"
        onclick={handleOpenInClaude}
        class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-text-muted hover:text-text-main hover:bg-slate-100/60 dark:hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
      >
        <span class="truncate">{labels.openClaude}</span>
        <ArrowUpRight size={14} class="text-text-muted/70 group-hover:text-text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
      </button>

      <!-- Option 3: Open in ChatGPT -->
      <button
        type="button"
        role="menuitem"
        onclick={handleOpenInChatGPT}
        class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-text-muted hover:text-text-main hover:bg-slate-100/60 dark:hover:bg-white/[0.06] transition-colors text-left group cursor-pointer"
      >
        <span class="truncate">{labels.openChatGPT}</span>
        <ArrowUpRight size={14} class="text-text-muted/70 group-hover:text-text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-2" />
      </button>
    </div>
  {/if}
</div>
