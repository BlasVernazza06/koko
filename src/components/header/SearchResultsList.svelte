<script lang="ts">
  import { 
    CornerDownLeft, 
    Flag, 
    Sparkles, 
    Bot, 
    Stethoscope, 
    TestTube, 
    Terminal, 
    Database, 
    FileText 
  } from '@lucide/svelte';
  import type { SearchItem } from '@/data/search.data';

  interface Props {
    results: SearchItem[];
    query: string;
    selectedIndex: number;
    lang?: string;
    onSelect: (item: SearchItem) => void;
    onHover?: (idx: number) => void;
  }

  let { results, query, selectedIndex, lang = 'es', onSelect, onHover }: Props = $props();

  function highlightText(text: string, search: string) {
    if (!search.trim()) return text;
    const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="bg-brand-primary/25 text-text-main font-semibold rounded-xs px-0.5">$1</mark>');
  }

  function getIcon(item: SearchItem) {
    if (item.iconKey === 'flag' || item.url.includes('quick-start')) return Flag;
    if (item.iconKey === 'sparkles' || item.url.includes('recipes-deep-dive') || item.url.includes('whats-new')) return Sparkles;
    if (item.iconKey === 'bot' || item.url.includes('mcp-server') || item.url.includes('agent') || item.url.includes('skills')) return Bot;
    if (item.iconKey === 'stethoscope' || item.url.includes('doctor')) return Stethoscope;
    if (item.iconKey === 'test-tube' || item.url.includes('testing')) return TestTube;
    if (item.iconKey === 'database' || item.url.includes('database')) return Database;
    if (item.iconKey === 'terminal' || item.url.includes('tui') || item.url.includes('cli-commands')) return Terminal;
    return FileText;
  }
</script>

<div class="overflow-y-auto px-3 sm:px-4 py-1.5 min-h-[140px] max-h-[380px] space-y-1">
  {#if results.length === 0}
    <div class="py-6 px-4 text-center text-text-muted text-xs flex flex-col items-center justify-center gap-2.5">
      <div class="w-30 h-30 rounded-2xl p-1.5 flex items-center justify-center opacity-80">
        <img src="/koko-binoculares.png" alt="Koko buscando" class="w-full h-full object-contain filter drop-shadow-md" />
      </div>
      <p class="text-xs sm:text-sm font-semibold text-text-main">
        {lang === 'es' ? 'No se encontraron resultados para ' : 'No results found for '} <span class="text-brand-primary font-bold">"{query}"</span>
      </p>
      <span class="text-[10.5px] text-text-muted max-w-[280px]">
        {lang === 'es' ? 'Intenta con "quick-start", "recipes", "doctor", "mcp" o "testing".' : 'Try searching "quick-start", "recipes", "doctor", "mcp" or "testing".'}
      </span>
    </div>
  {:else}
    {#each results as result, idx}
      {@const IconComponent = getIcon(result)}
      <button 
        type="button"
        id="result-item-{idx}"
        onclick={() => onSelect(result)}
        onmouseenter={() => onHover?.(idx)}
        class="w-full text-left flex items-center gap-3 p-2.5 rounded-xl border group/item cursor-pointer transition-colors duration-150
          {idx === selectedIndex 
            ? 'bg-bg-base/90 border-border-subtle shadow-xs' 
            : 'bg-transparent border-transparent hover:bg-bg-base/50'}"
      >
        <!-- Icon Capsule -->
        <div class="size-7.5 rounded-lg flex items-center justify-center bg-bg-surface border border-border-subtle text-text-muted shrink-0 shadow-2xs transition-colors {idx === selectedIndex ? 'text-brand-primary border-brand-primary/40' : 'group-hover/item:text-brand-primary group-hover/item:border-brand-primary/30'}">
          <IconComponent size={14} strokeWidth={2} />
        </div>

        <!-- Title & Description -->
        <div class="flex flex-col flex-1 min-w-0 pr-2">
          <h4 class="text-xs sm:text-[13.5px] font-semibold truncate transition-colors {idx === selectedIndex ? 'text-brand-primary' : 'text-text-main group-hover/item:text-brand-primary'}">
            {@html highlightText(result.title, query)}
          </h4>
          <p class="text-[11px] text-text-muted/80 line-clamp-1 leading-snug font-sans mt-0.5">
            {@html highlightText(result.desc, query)}
          </p>
        </div>

        <!-- Right Side: Badge shifts left (-translate-x-5) and curved arrow appears at right -->
        <div class="relative flex items-center justify-end shrink-0 min-w-[75px] h-6 overflow-visible">
          <span class="text-[10px] px-2 py-0.5 rounded-full border border-border-subtle bg-bg-surface text-text-muted font-medium select-none transition-transform duration-200 ease-out {idx === selectedIndex ? '-translate-x-5' : 'translate-x-0'}">
            {result.section}
          </span>
          <span 
            class="absolute right-0 flex items-center justify-center text-brand-primary pointer-events-none transition-all duration-200 ease-out {idx === selectedIndex ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-1.5 scale-90'}" 
            aria-hidden="true"
          >
            <CornerDownLeft size={13} strokeWidth={2.2} />
          </span>
        </div>
      </button>
    {/each}
  {/if}
</div>
