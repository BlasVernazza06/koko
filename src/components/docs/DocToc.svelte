<script lang="ts">
  import { AlignLeft } from '@lucide/svelte';

  export interface TocItem {
    anchorId: string;
    title: string;
    isNested?: boolean;
  }

  interface Props {
    items: TocItem[];
    lang?: 'es' | 'en';
    class?: string;
  }

  const {
    items = [],
    lang = 'es',
    class: className = '',
  }: Props = $props();

  let activeId = $state<string>('');
  let indicatorTop = $state<number>(0);
  let indicatorHeight = $state<number>(0);
  let indicatorVisible = $state<boolean>(false);
  let isClickScrolling = $state<boolean>(false);
  let containerRef = $state<HTMLDivElement | null>(null);

  function updateIndicator() {
    if (!containerRef || !activeId) {
      indicatorVisible = false;
      return;
    }

    const activeEl = containerRef.querySelector<HTMLElement>(`[data-anchor="${CSS.escape(activeId)}"]`);
    if (activeEl) {
      // Inset indicator vertically by 3px for optical harmony
      indicatorTop = activeEl.offsetTop + 3;
      indicatorHeight = Math.max(activeEl.offsetHeight - 6, 14);
      indicatorVisible = true;
    } else {
      indicatorVisible = false;
    }
  }

  function computeActiveSection(): string {
    if (!items.length) return '';

    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
      document.body.clientHeight,
      document.documentElement.clientHeight
    );

    // 1. Bottom of page trigger: activate the last heading when within reaching bottom
    if (scrollY + windowHeight >= documentHeight - 140) {
      return items[items.length - 1].anchorId;
    }

    // 2. Viewport-based activation threshold: 40% of vh (upper-middle zone)
    const activationThreshold = windowHeight * 0.40;

    // Find all target heading elements in the document
    const targets: { id: string; top: number }[] = [];
    for (const item of items) {
      const el = document.getElementById(item.anchorId);
      if (el) {
        const rect = el.getBoundingClientRect();
        targets.push({ id: item.anchorId, top: rect.top });
      }
    }

    if (!targets.length) return items[0].anchorId;

    // 3. If near the very top of the page, default to first section
    if (scrollY < 120) {
      return targets[0].id;
    }

    // 4. Find the last section whose top has crossed the activation line
    let currentId = targets[0].id;
    for (let i = 0; i < targets.length; i++) {
      if (targets[i].top <= activationThreshold) {
        currentId = targets[i].id;
      } else {
        break;
      }
    }

    return currentId;
  }

  function handleScroll() {
    if (isClickScrolling) return;

    const nextId = computeActiveSection();
    if (nextId && nextId !== activeId) {
      activeId = nextId;
      updateIndicator();
    }
  }

  function handleItemClick(e: MouseEvent, anchorId: string) {
    e.preventDefault();
    const target = document.getElementById(anchorId);
    if (!target) return;

    // Instant optimistic update with zero lag
    isClickScrolling = true;
    activeId = anchorId;
    updateIndicator();

    // Smooth scroll to the target heading
    target.scrollIntoView({ behavior: 'smooth' });

    // Update URL hash cleanly
    history.pushState(null, '', `#${anchorId}`);

    // Release scroll lock after smooth scrolling completes
    setTimeout(() => {
      isClickScrolling = false;
      // Re-verify position once arrived
      const verifiedId = computeActiveSection();
      if (verifiedId) {
        activeId = verifiedId;
        updateIndicator();
      }
    }, 650);
  }

  $effect(() => {
    // When items change or component mounts, establish initial active state
    if (!items.length) return;

    // Check if URL has an existing hash matching an item
    const hash = window.location.hash.replace(/^#/, '');
    const matchedItem = items.find((i) => i.anchorId === hash);

    if (matchedItem) {
      activeId = matchedItem.anchorId;
    } else {
      activeId = computeActiveSection();
    }

    // Schedule indicator calculation after DOM paint
    requestAnimationFrame(() => {
      updateIndicator();
    });

    let ticking = false;
    const onScrollOrResize = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          updateIndicator();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  });
</script>

{#if items.length > 0}
  <nav aria-label={lang === 'es' ? 'En esta página' : 'On this page'} class="w-full {className}">
    <!-- Clean Technical Header (Replaces outdated CircleQuestionMark) -->
    <div class="flex items-center gap-2 mb-3.5 px-0.5 select-none">
      <span class="text-brand-primary dark:text-[#9b8df7] flex items-center justify-center shrink-0">
        <AlignLeft size={13} strokeWidth={2.25} />
      </span>
      <h5 class="text-[11px] font-mono font-bold uppercase tracking-wider text-text-muted dark:text-slate-400">
        {lang === 'es' ? 'En esta página' : 'On this page'}
      </h5>
    </div>

    <!-- TOC Navigation Rail -->
    <div class="relative pl-3" bind:this={containerRef}>
      <!-- Continuous Vertical Hairline Track -->
      <div
        class="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-white/[0.08]"
        aria-hidden="true"
      ></div>

      <!-- Magnetic Sliding Accent Capsule (Linear / Vercel Precision Rail) -->
      <div
        class="absolute left-[-1px] w-[2px] rounded-full bg-brand-primary transition-all duration-200 ease-out pointer-events-none"
        style="top: {indicatorTop}px; height: {indicatorHeight}px; opacity: {indicatorVisible ? 1 : 0};"
        aria-hidden="true"
      ></div>

      <!-- Headings List -->
      <ul class="space-y-0.5">
        {#each items as item (item.anchorId)}
          {@const isActive = activeId === item.anchorId}
          <li
            data-anchor={item.anchorId}
            class="relative {item.isNested ? 'pl-3' : ''}"
          >
            <a
              href="#{item.anchorId}"
              onclick={(e) => handleItemClick(e, item.anchorId)}
              title={item.title}
              class="block py-1 pr-1.5 leading-snug truncate rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-primary/40 {
                isActive
                  ? 'text-brand-primary dark:text-[#9b8df7] font-semibold'
                  : 'text-text-muted hover:text-text-main dark:text-slate-400 dark:hover:text-slate-200 font-normal'
              } {item.isNested ? 'text-[12px]' : 'text-[13px]'}"
            >
              {item.title}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </nav>
{/if}
