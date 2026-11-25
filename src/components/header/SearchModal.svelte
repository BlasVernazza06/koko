<script lang="ts">
  import { onMount } from 'svelte';
  import { Search, ChevronLeft, ChevronRight } from '@lucide/svelte';
  import { searchContent, defaultQuickLinks, type SearchItem } from '@/data/search.data';
  import SearchResultsList from '@/components/header/SearchResultsList.svelte';
  import SearchShortcutsFooter from '@/components/header/SearchShortcutsFooter.svelte';

  interface Props {
    lang?: string;
  }

  let { lang = 'es' }: Props = $props();

  let isOpen = $state(false);
  let query = $state('');
  let selectedIndex = $state(0);

  const currentLang = $derived((lang === 'en' ? 'en' : 'es') as 'es' | 'en');
  const items = $derived(searchContent[currentLang] || searchContent.es);
  const quickLinks = $derived(defaultQuickLinks[currentLang] || defaultQuickLinks.es);

  let activeCategory = $state<'all' | string>('all');
  let categoryContainer: HTMLDivElement | null = $state(null);
  let canScrollLeft = $state(false);
  let canScrollRight = $state(false);

  const categories = $derived.by(() => {
    const list = items.map(i => i.section);
    return Array.from(new Set(list));
  });

  function updateCategoryScrollButtons() {
    if (!categoryContainer) {
      canScrollLeft = false;
      canScrollRight = false;
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = categoryContainer;
    canScrollLeft = scrollLeft > 2;
    canScrollRight = scrollLeft + clientWidth < scrollWidth - 2;
  }

  function scrollCategories(direction: 'left' | 'right') {
    if (!categoryContainer) return;
    const scrollAmount = 140;
    categoryContainer.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  }

  $effect(() => {
    if (categoryContainer && isOpen) {
      updateCategoryScrollButtons();
      const timer = setTimeout(updateCategoryScrollButtons, 60);

      const handleResize = () => updateCategoryScrollButtons();
      window.addEventListener('resize', handleResize);

      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
      };
    }
  });

  const results = $derived.by(() => {
    const trimmedQuery = query.trim().toLowerCase();

    // 1. If no query and category is 'all': return exactly the 5 curated quick links
    if (!trimmedQuery && activeCategory === 'all') {
      return quickLinks.slice(0, 5);
    }

    // 2. Filter base by active category if selected
    let base = items;
    if (activeCategory !== 'all') {
      base = base.filter(i => i.section === activeCategory);
    }

    // 3. If no query but category selected: return first 5 items of that category
    if (!trimmedQuery) {
      return base.slice(0, 5);
    }

    // 4. Query is active: search and limit to 5
    return base.filter(item => (
      item.title.toLowerCase().includes(trimmedQuery) ||
      item.desc.toLowerCase().includes(trimmedQuery) ||
      item.section.toLowerCase().includes(trimmedQuery) ||
      item.keywords.some(keyword => keyword.toLowerCase().includes(trimmedQuery))
    )).slice(0, 5);
  });

  $effect(() => {
    results;
    selectedIndex = 0;
  });

  function toggleModal() {
    isOpen = !isOpen;
    if (isOpen) {
      query = '';
      activeCategory = 'all';
      selectedIndex = 0;
      setTimeout(() => {
        const input = document.getElementById('search-input');
        if (input) input.focus();
      }, 50);
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleModal();
    }
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      toggleModal();
    }

    if (isOpen) {
      if (e.key === 'Tab') {
        e.preventDefault();
        const allCategories = ['all', ...categories];
        const currentIndex = allCategories.indexOf(activeCategory);
        const nextIndex = (currentIndex + 1) % allCategories.length;
        activeCategory = allCategories[nextIndex];
        return;
      }

      if (results.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % results.length;
          scrollIntoView();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + results.length) % results.length;
          scrollIntoView();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          selectResult(results[selectedIndex]);
        }
      }
    }
  }

  function selectResult(result: SearchItem) {
    toggleModal();
    window.location.href = result.url;
  }

  function scrollIntoView() {
    const el = document.getElementById(`result-item-${selectedIndex}`);
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }

  onMount(() => {
    window.addEventListener('keydown', handleKeydown);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
    };
  });

  function portal(node: HTMLElement) {
    document.body.appendChild(node);
    return {
      destroy() {
        if (node.parentNode) {
          node.parentNode.removeChild(node);
        }
      }
    };
  }
</script>

<!-- Searchbar Trigger Button (SpaceFS Style) -->
<button 
  type="button"
  onclick={toggleModal}
  class="flex items-center justify-center sm:justify-between gap-2 sm:gap-2.5 w-9 h-9 sm:w-auto sm:h-10 sm:px-3.5 rounded-full border border-border-subtle bg-badge-bg hover:bg-bg-base/70 text-text-muted hover:text-text-main cursor-pointer select-none shadow-xs group shrink-0"
  aria-label={lang === 'es' ? 'Buscar documentación' : 'Search docs'}
  title={lang === 'es' ? 'Buscar docs (Ctrl+K)' : 'Search docs (Ctrl+K)'}
>
  <div class="flex items-center gap-1.5 sm:gap-2">
    <Search size={14} class="text-text-muted group-hover:text-text-main shrink-0" />
    <span class="hidden sm:inline font-semibold text-xs sm:text-sm text-text-main whitespace-nowrap">{lang === 'es' ? 'Buscar docs' : 'Search docs'}</span>
  </div>
  <span class="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full font-semibold text-[11px] shadow-xs border border-border-subtle bg-badge-bg text-text-muted">
    Ctrl K
  </span>
</button>

{#if isOpen}
  <!-- Modal Overlay Backdrop -->
  <div 
    use:portal
    class="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-5 select-none bg-black/40 dark:bg-black/70 backdrop-blur-xs animate-fade-in"
    onclick={(e) => { if (e.target === e.currentTarget) toggleModal(); }}
    onkeydown={handleKeydown}
    role="dialog"
    aria-modal="true"
    tabindex="-1"
  >
    <!-- Modal Window (Calibrated max-w-[540px] SpaceFS / Linear style) -->
    <div class="search-modal-card w-full max-w-[540px] rounded-[26px] border border-border-elevated bg-bg-elevated shadow-[0_24px_70px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[85vh] animate-modal-enter antialiased">
      
      <!-- Search Input Area -->
      <div class="p-3.5 sm:p-4 pb-2.5">
        <div class="flex items-center gap-2.5 sm:gap-3">
          <Search class="text-text-muted shrink-0" size={17} />
          <input 
            id="search-input"
            bind:value={query}
            type="text" 
            placeholder={lang === 'es' ? 'Buscar documentación...' : 'Search documentation...'}
            class="w-full bg-transparent text-sm sm:text-base text-text-main placeholder-text-muted/60 focus:outline-none font-sans"
            autocomplete="off"
          />
          <button 
            type="button"
            onclick={toggleModal}
            class="px-2 py-0.5 rounded-md text-[10.5px] border border-border-subtle/80 bg-bg-base/70 text-text-muted hover:text-text-main cursor-pointer"
          >
            esc
          </button>
        </div>

        <!-- Filter Pill Chips Row -->
        <div class="relative flex items-center mt-2.5 pt-0.5">
          <!-- Fixed 'Todo' / 'All' Button -->
          <div class="shrink-0 pr-1.5 z-20">
            <button
              type="button"
              onclick={() => activeCategory = 'all'}
              class="px-2.5 py-0.5 rounded-full text-[11.5px] font-medium cursor-pointer shrink-0 border transition-colors
                {activeCategory === 'all' 
                  ? 'bg-brand-primary text-bg-base border-brand-primary/80 shadow-2xs font-semibold' 
                  : 'bg-bg-base/60 border-border-subtle text-text-muted hover:text-text-main hover:bg-bg-base'}"
            >
              {lang === 'es' ? 'Todo' : 'All'}
            </button>
          </div>

          <!-- Divider -->
          <div class="w-px h-3.5 bg-border-subtle/80 shrink-0 mr-1.5 z-20"></div>

          <!-- Scrollable Categories Track -->
          <div class="relative flex-1 min-w-0 overflow-hidden flex items-center">
            {#if canScrollLeft}
              <div class="pointer-events-none absolute left-0 inset-y-0 flex items-center z-20 pl-0.5">
                <button
                  type="button"
                  onclick={() => scrollCategories('left')}
                  class="pointer-events-auto size-5 rounded-full flex items-center justify-center bg-bg-elevated border border-border-subtle text-text-muted hover:text-text-main hover:border-brand-primary/40 shadow-xs cursor-pointer transition-transform duration-150 active:scale-95"
                  aria-label="Scroll categories left"
                >
                  <ChevronLeft size={11} />
                </button>
              </div>
            {/if}

            <div 
              bind:this={categoryContainer}
              onscroll={updateCategoryScrollButtons}
              class="category-track flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 px-0.5 scroll-smooth w-full"
              class:mask-left={canScrollLeft}
              class:mask-right={canScrollRight}
            >
              {#each categories as cat}
                <button
                  type="button"
                  onclick={() => activeCategory = cat}
                  class="px-2.5 py-0.5 rounded-full text-[11.5px] font-medium cursor-pointer shrink-0 border transition-colors
                    {activeCategory === cat 
                      ? 'bg-brand-primary text-bg-base border-brand-primary/80 shadow-2xs font-semibold' 
                      : 'bg-bg-base/60 border-border-subtle text-text-muted hover:text-text-main hover:bg-bg-base'}"
                >
                  {cat}
                </button>
              {/each}
            </div>

            {#if canScrollRight}
              <div class="pointer-events-none absolute right-0 inset-y-0 flex items-center z-20 pr-0.5">
                <button
                  type="button"
                  onclick={() => scrollCategories('right')}
                  class="pointer-events-auto size-5 rounded-full flex items-center justify-center bg-bg-elevated border border-border-subtle text-text-muted hover:text-text-main hover:border-brand-primary/40 shadow-xs cursor-pointer transition-transform duration-150 active:scale-95"
                  aria-label="Scroll categories right"
                >
                  <ChevronRight size={11} />
                </button>
              </div>
            {/if}
          </div>
        </div>
      </div>

      <!-- Separator -->
      <div class="h-px bg-border-subtle/70 mx-3.5 sm:mx-4"></div>

      <!-- Jump To / Results Label -->
      <div class="px-4 sm:px-4.5 pt-2.5 pb-1 text-[10px] font-bold tracking-widest uppercase text-text-muted/70">
        {query.trim() ? (lang === 'es' ? 'RESULTADOS' : 'RESULTS') : (lang === 'es' ? 'IR A' : 'JUMP TO')}
      </div>

      <!-- Search Results Component (Synchronized with onHover) -->
      <SearchResultsList 
        {results} 
        {query} 
        {selectedIndex} 
        {lang} 
        onSelect={selectResult}
        onHover={(idx) => selectedIndex = idx}
      />

      <!-- Visual Builder Prompt Capsule -->
      <div class="px-3 sm:px-4 pt-1 pb-1.5">
        <a 
          href={lang === 'es' ? '/builder' : '/en/builder'}
          onclick={toggleModal}
          class="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-dashed border-border-subtle bg-bg-base/40 hover:bg-bg-base hover:border-brand-primary/40 text-xs text-text-muted hover:text-text-main cursor-pointer group transition-colors"
        >
          <div class="flex items-center gap-2">
            <span class="text-brand-primary text-xs font-bold">✦</span>
            <span class="font-medium">{lang === 'es' ? 'Configurar stack con Visual Builder' : 'Configure stack with Visual Builder'}</span>
          </div>
          <span class="text-text-muted group-hover:text-text-main text-xs group-hover:translate-x-0.5 transition-transform">→</span>
        </a>
      </div>

      <!-- Keyboard Shortcuts Footer -->
      <SearchShortcutsFooter {lang} />
    </div>
  </div>
{/if}

<style>
  .animate-fade-in {
    animation: fadeIn 0.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  .animate-modal-enter {
    animation: modalEnter 0.16s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes modalEnter {
    from { 
      opacity: 0; 
      transform: translateY(-8px); 
    }
    to { 
      opacity: 1; 
      transform: none; 
    }
  }

  .search-modal-card {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  .category-track {
    --fade-left: 0px;
    --fade-right: 0px;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0px,
      #000 var(--fade-left),
      #000 calc(100% - var(--fade-right)),
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0px,
      #000 var(--fade-left),
      #000 calc(100% - var(--fade-right)),
      transparent 100%
    );
  }

  .category-track.mask-left {
    --fade-left: 32px;
  }

  .category-track.mask-right {
    --fade-right: 32px;
  }
</style>
