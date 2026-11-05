<script lang="ts">
  import type { SearchItem } from '@/data/search.data';

  interface Props {
    results: SearchItem[];
    query: string;
    selectedIndex: number;
    lang?: string;
    onSelect: (item: SearchItem) => void;
  }

  let { results, query, selectedIndex, lang = 'es', onSelect }: Props = $props();

  function highlightText(text: string, search: string) {
    if (!search.trim()) return text;
    const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="bg-brand-primary/25 text-text-main font-semibold rounded-xs px-0.5">$1</mark>');
  }
</script>

<div class="overflow-y-auto px-3 sm:px-4 py-1.5 min-h-[160px] max-h-[52vh] space-y-1">
  {#if results.length === 0}
    <div class="p-8 text-center text-text-muted text-xs flex flex-col items-center justify-center gap-3">
      <div class="w-30 h-30 rounded-2xl p-2 flex items-center justify-center opacity-80">
        <img src="/koko-binoculares.png" alt="Koko buscando" class="w-full h-full object-contain filter drop-shadow-md" />
      </div>
      <p class="text-sm font-semibold text-text-main">
        {lang === 'es' ? 'No se encontraron resultados para ' : 'No results found for '} <span class="text-brand-primary font-bold">"{query}"</span>
      </p>
      <span class="text-[11px] text-text-muted">
        {lang === 'es' ? 'Intenta buscar términos como "quick-start", "saas", "docker" o "doctor".' : 'Try searching keywords like "quick-start", "saas", "docker" or "doctor".'}
      </span>
    </div>
  {:else}
    {#each results as result, idx}
      <button 
        type="button"
        id="result-item-{idx}"
        onclick={() => onSelect(result)}
        class="w-full text-left flex items-center gap-3.5 p-2.5 sm:p-3 rounded-2xl border group/item cursor-pointer
          {idx === selectedIndex 
            ? 'bg-bg-base/90 border-border-subtle shadow-xs' 
            : 'bg-transparent border-transparent hover:bg-bg-base/40'}"
      >
        <div class="w-8 h-8 rounded-full flex items-center justify-center bg-bg-base border border-border-subtle text-text-muted group-hover/item:text-brand-primary shrink-0 shadow-2xs">
          {#if result.section.toLowerCase().includes('cli') || result.section.toLowerCase().includes('terminal')}
            <span class="text-xs font-bold">&gt;_</span>
          {:else if result.section.toLowerCase().includes('intro') || result.title.toLowerCase().includes('inicio')}
            <span class="text-xs">⚐</span>
          {:else if result.section.toLowerCase().includes('avanzad') || result.title.toLowerCase().includes('receta')}
            <span class="text-xs">✦</span>
          {:else}
            <span class="text-xs">📄</span>
          {/if}
        </div>

        <div class="flex flex-col flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-xs sm:text-sm font-bold text-text-main truncate group-hover/item:text-brand-primary">
              {@html highlightText(result.title, query)}
            </h4>
            <span class="text-[10px] px-2 py-0.5 rounded-full border border-border-subtle bg-bg-surface text-text-muted shrink-0 font-medium">
              {result.section}
            </span>
          </div>
          <p class="text-[11px] text-text-muted/80 line-clamp-1 leading-normal font-sans mt-0.5">
            {@html highlightText(result.desc, query)}
          </p>
        </div>

        {#if idx === selectedIndex}
          <span class="text-text-muted shrink-0 pl-1 text-xs">↵</span>
        {/if}
      </button>
    {/each}
  {/if}
</div>
