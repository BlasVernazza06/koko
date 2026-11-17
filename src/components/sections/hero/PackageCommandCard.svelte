<script lang="ts">
  import { Copy, Check } from '@lucide/svelte';
  import { packageManagers } from '@/data/package-managers.data';
  import type { PackageManagerId } from '@/types/package-managers.types';

  let { lang = 'es' } = $props<{ lang?: string }>();

  // State
  let isCopied = $state(false);
  let hasCopied = $state(false);
  let selectedManager = $state<PackageManagerId>('bun');
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;

  // Sliding indicator state
  let containerRef = $state<HTMLDivElement | null>(null);
  let buttonRefs = $state<Record<string, HTMLButtonElement | null>>({});
  let indicatorStyle = $state({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const managers = packageManagers;
  const currentManager = $derived(managers.find(m => m.id === selectedManager) || managers[0]);

  function copyInstallCommand() {
    navigator.clipboard.writeText(currentManager.command);
    hasCopied = true;
    isCopied = true;
    if (copyTimeout) clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {
      isCopied = false;
    }, 2000);
  }

  function updateIndicator() {
    const activeBtn = buttonRefs[selectedManager];
    if (activeBtn && containerRef) {
      indicatorStyle = {
        left: activeBtn.offsetLeft,
        top: activeBtn.offsetTop,
        width: activeBtn.offsetWidth,
        height: activeBtn.offsetHeight,
        ready: true
      };
    }
  }

  $effect(() => {
    // React to selectedManager change
    const _ = selectedManager;
    updateIndicator();
  });

  $effect(() => {
    if (typeof window === 'undefined') return;

    // Initial calculation after render
    const frameId = requestAnimationFrame(updateIndicator);

    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (containerRef && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateIndicator());
      resizeObserver.observe(containerRef);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (copyTimeout) clearTimeout(copyTimeout);
    };
  });
</script>

<div class="w-full flex flex-col items-center gap-3 font-sans select-none">
  <!-- Option 3: SpaceFS Pure Minimalist Runtime Pill with Sliding Indicator -->
  <div 
    bind:this={containerRef}
    class="relative flex items-center h-[42px] sm:h-[44px] p-[3px] bg-bg-surface backdrop-blur-md border border-border-subtle rounded-full shadow-xs"
  >
    <!-- Sliding Pill Background Indicator -->
    {#if indicatorStyle.ready}
      <div
        class="sliding-pill absolute rounded-full bg-bg-base shadow-xs border border-border-subtle pointer-events-none"
        style="left: {indicatorStyle.left}px; top: {indicatorStyle.top}px; width: {indicatorStyle.width}px; height: {indicatorStyle.height}px;"
      ></div>
    {/if}

    {#each managers as mgr}
      <button
        type="button"
        bind:this={buttonRefs[mgr.id]}
        onclick={() => selectedManager = mgr.id}
        class="relative z-10 flex items-center gap-2 h-full px-3.5 sm:px-4 rounded-full text-[13px] sm:text-sm font-sans cursor-pointer active:scale-95
          {selectedManager === mgr.id 
            ? 'text-text-main font-medium sm:font-semibold' 
            : 'text-text-muted hover:text-text-main font-normal'}"
      >
        <img src={mgr.logo} class="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain shrink-0" alt="" />
        <span>{mgr.name}</span>
      </button>
    {/each}
  </div>

  <!-- Minimal Terminal Console Pill (Fixed height locked to match top pill, zero vertical expansion) -->
  <div class="w-full max-w-md h-[42px] sm:h-[44px] flex items-center justify-between gap-3 bg-bg-surface backdrop-blur-xl border border-border-subtle rounded-full px-4 shadow-xs hover:border-brand-primary/40 group/cmd">
    <div class="flex items-center gap-2.5 min-w-0 flex-1 pl-1 font-mono">
      <span class="text-brand-primary font-bold select-none text-xs sm:text-sm">$</span>
      <code class="text-xs sm:text-[13px] text-text-main font-semibold tracking-tight select-all truncate">
        {currentManager.command}
      </code>
    </div>

    <!-- Integrated sleek copy button with fixed height (zero height variance) -->
    <button
      type="button"
      onclick={copyInstallCommand}
      aria-label={lang === 'es' ? 'Copiar' : 'Copy'}
      class="flex items-center gap-1.5 h-7 px-2.5 sm:px-3 text-xs font-bold transition-transform duration-150 cursor-pointer active:scale-95 select-none shrink-0
        {isCopied 
          ? ' text-emerald-400' 
          : ''}"
    >
      {#if isCopied}
        <Check size={11} class="text-emerald-400 check-icon-anim shrink-0 stroke-[2.5]" />
        <span class="text-xs copied-text-anim leading-none">{lang === 'es' ? 'Copiado' : 'Copied'}</span>
      {:else}
        <Copy size={12} class="text-text-muted group-hover/cmd:text-text-main shrink-0 {hasCopied ? 'copy-icon-anim' : ''}" />
      {/if}
    </button>
  </div>
</div>

<style>
  .sliding-pill {
    transition: left 300ms cubic-bezier(0.16, 1, 0.3, 1),
                width 300ms cubic-bezier(0.16, 1, 0.3, 1);
    will-change: left, width;
  }

  /* Pop animation shared by Check (on copy) and Copy (on return) */
  @keyframes iconPop {
    0% {
      transform: scale(0.6);
      opacity: 0;
    }
    60% {
      transform: scale(1.2);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes textSlideIn {
    0% {
      transform: translateX(-4px);
      opacity: 0;
    }
    100% {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .check-icon-anim,
  .copy-icon-anim {
    animation: iconPop 240ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .copied-text-anim {
    animation: textSlideIn 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .check-icon-anim,
    .copy-icon-anim,
    .copied-text-anim,
    .sliding-pill {
      animation: none !important;
      transition: none !important;
      transform: none !important;
    }
  }
</style>
