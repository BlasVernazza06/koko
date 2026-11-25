<script lang="ts">
  import { 
    Play, 
    Pause, 
    RotateCcw,
    ExternalLink,
    Layers,
    ShieldCheck,
    Database,
    Bot,
    Package
  } from '@lucide/svelte';

  interface Props {
    lang?: string;
  }

  let { lang = 'es' }: Props = $props();

  let rootRef = $state<HTMLElement | null>(null);
  let isPlaying = $state(true);
  let isInView = $state(false);
  let hasEnteredView = $state(false);
  let isUserInteracting = $state(false);
  let selectedIndex = $state<number>(0);
  let videoProgress = $state<number>(0);
  let loadedIndices = $state<Record<number, boolean>>({ 0: true });

  // References to each video element so all 5 stay preloaded in DOM (zero flash, zero reload bug)
  let videoRefs = $state<Record<string, HTMLVideoElement | null>>({});

  // Sliding indicator state for commands list (horizontal segmented control matching reference)
  let containerRef = $state<HTMLElement | null>(null);
  let buttonRefs = $state<Record<string, HTMLButtonElement | null>>({});
  let indicatorStyle = $state({ left: 0, top: 0, width: 0, height: 0, ready: false });

  interface CommandItem {
    id: string;
    cmd: string;
    label: { es: string; en: string };
    cli: string;
    videoSrc: string;
    icon: typeof Layers;
  }

  const commands: CommandItem[] = [
    {
      id: 'blueprint',
      cmd: 'INIT',
      label: { es: 'Init', en: 'Init' },
      cli: 'koko init my-app -d',
      videoSrc: '/videos/koko-init-saas.mp4',
      icon: Layers
    },
    {
      id: 'doctor',
      cmd: 'DOCTOR',
      label: { es: 'Doctor', en: 'Doctor' },
      cli: 'koko doctor --fix',
      videoSrc: '/videos/koko-doctor-fix.mp4',
      icon: ShieldCheck
    },
    {
      id: 'db',
      cmd: 'DB',
      label: { es: 'Database', en: 'Database' },
      cli: 'koko db add postgres',
      videoSrc: '/videos/koko-db.mp4',
      icon: Database
    },
    {
      id: 'mcp',
      cmd: 'MCP',
      label: { es: 'MCP', en: 'MCP' },
      cli: 'koko mcp stdio',
      videoSrc: '/videos/koko-ai-mcp.mp4',
      icon: Bot
    },
    {
      id: 'add',
      cmd: 'ADD',
      label: { es: 'Add-ons', en: 'Add-ons' },
      cli: 'koko add stripe',
      videoSrc: '/videos/koko-add-stripe.mp4',
      icon: Package
    }
  ];

  function selectCommand(index: number) {
    selectedIndex = index;
    videoProgress = 0;
    loadedIndices = { ...loadedIndices, [index]: true, [(index + 1) % commands.length]: true };
    const currentItem = commands[index];
    isUserInteracting = true;

    // Synchronize video play state
    const targetVideo = videoRefs[currentItem.id];
    if (targetVideo) {
      targetVideo.currentTime = 0;
      if (isInView) {
        targetVideo.play().catch(() => {});
      }
      isPlaying = true;
    }
  }

  function updateIndicator() {
    const activeItem = commands[selectedIndex];
    if (!activeItem) return;
    const activeBtn = buttonRefs[activeItem.id];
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
    // React to selectedIndex or language changes
    const _ = selectedIndex;
    const __ = lang;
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
    };
  });

  // Viewport observer: pause videos & stop rAF completely when offscreen; lazy-activate on first entry
  $effect(() => {
    if (typeof window === 'undefined' || !rootRef) return;
    if (typeof IntersectionObserver === 'undefined') {
      isInView = true;
      hasEnteredView = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isInView = true;
            hasEnteredView = true;
            const nextIdx = (selectedIndex + 1) % commands.length;
            if (!loadedIndices[selectedIndex] || !loadedIndices[nextIdx]) {
              loadedIndices = { ...loadedIndices, [selectedIndex]: true, [nextIdx]: true };
            }
          } else {
            isInView = false;
          }
        });
      },
      { threshold: 0.1, rootMargin: '120px 0px' }
    );

    observer.observe(rootRef);
    return () => observer.disconnect();
  });

  // Smooth 60fps progress sync ONLY when component is visible AND playing
  $effect(() => {
    if (typeof window === 'undefined' || !isInView || !isPlaying) return;
    let rafId: number;

    const tick = () => {
      const activeItem = commands[selectedIndex];
      const v = activeItem ? videoRefs[activeItem.id] : null;
      if (v && v.duration > 0) {
        videoProgress = Math.min(100, (v.currentTime / v.duration) * 100);
      }
      if (isInView && isPlaying) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  });

  function handleVideoEnded(index: number) {
    if (index !== selectedIndex) return;
    if (!isUserInteracting) {
      const nextIdx = (selectedIndex + 1) % commands.length;
      const preloadIdx = (nextIdx + 1) % commands.length;
      selectedIndex = nextIdx;
      videoProgress = 0;
      loadedIndices = { ...loadedIndices, [nextIdx]: true, [preloadIdx]: true };
      const targetVideo = videoRefs[commands[selectedIndex].id];
      if (targetVideo && isInView) {
        targetVideo.currentTime = 0;
        targetVideo.play().catch(() => {});
      }
    }
  }

  // Strictly play ONLY the active video when visible; pause all inactive or offscreen videos
  $effect(() => {
    const activeId = commands[selectedIndex]?.id;
    const shouldPlay = isInView && isPlaying && hasEnteredView;

    for (const cmd of commands) {
      const v = videoRefs[cmd.id];
      if (!v) continue;
      if (shouldPlay && cmd.id === activeId) {
        v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    }
  });

  function togglePlay() {
    const activeItem = commands[selectedIndex];
    const currentVideo = videoRefs[activeItem.id];
    if (!currentVideo) return;
    
    if (currentVideo.paused) {
      currentVideo.play().catch(() => {});
      isPlaying = true;
    } else {
      currentVideo.pause();
      isPlaying = false;
    }
  }

  function restartVideo() {
    const activeItem = commands[selectedIndex];
    const currentVideo = videoRefs[activeItem.id];
    if (!currentVideo) return;
    currentVideo.currentTime = 0;
    videoProgress = 0;
    currentVideo.play().catch(() => {});
    isPlaying = true;
  }
</script>

<div bind:this={rootRef} class="w-full font-sans flex flex-col items-center">
  <!-- 1. Centered Section Header -->
  <div class="text-center max-w-3xl mx-auto mb-6 sm:mb-8 select-none">
    <h2 class="text-2xl sm:text-3xl lg:text-4xl leading-[1.15] tracking-[-0.03em] font-medium text-balance">
      {#if lang === 'es'}
        <span class="text-text-main font-bold">Ejecuta lo que necesitas...</span>
        <span class="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent font-medium block sm:inline sm:ml-1">Directo en tu terminal</span>
      {:else}
        <span class="text-text-main font-bold">Run what you need...</span>
        <span class="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent font-medium block sm:inline sm:ml-1">Straight into your terminal</span>
      {/if}
    </h2>
    <p class="text-xs sm:text-sm text-text-muted mt-2 sm:mt-2.5 leading-relaxed font-normal">
      {#if lang === 'es'}
        Haz clic en cualquier comando para reproducir su demostración interactiva.
      {:else}
        Click any command to play its interactive demonstration.
      {/if}
    </p>
  </div>

  <!-- 2. Horizontal Slider Bar (Segmented Control Pill matching Reference Image) -->
  <div class="flex items-center justify-center w-full mb-6 sm:mb-8 px-2">
    <nav 
      bind:this={containerRef}
      class="relative inline-flex items-center p-1 rounded-full border border-border-subtle/80 bg-badge-bg/90 dark:bg-[#121318]/90 backdrop-blur-md shadow-xs max-w-full overflow-x-auto no-scrollbar select-none"
      id="terminal-commands-list"
      aria-label={lang === 'es' ? 'Comandos interactivos' : 'Interactive commands'}
    >
      <!-- Sliding Indicator Background (pill shape matching active tab in reference image) -->
      {#if indicatorStyle.ready}
        <div
          class="sliding-indicator absolute overflow-hidden rounded-full bg-white dark:bg-[#1f212a] shadow-sm shadow-black/10 dark:shadow-black/40 border border-black/5 dark:border-white/10 pointer-events-none"
          style="left: {indicatorStyle.left}px; top: {indicatorStyle.top}px; width: {indicatorStyle.width}px; height: {indicatorStyle.height}px;"
        >
          <div
            class="h-full bg-black/[0.06] dark:bg-white/[0.09]"
            style="width: {videoProgress}%;"
          ></div>
        </div>
      {/if}

      {#each commands as item, idx}
        {@const Icon = item.icon}
        <button 
          type="button"
          bind:this={buttonRefs[item.id]}
          onclick={() => selectCommand(idx)}
          class="group relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-full cursor-pointer select-none active:scale-95 transition-colors duration-150 whitespace-nowrap
            {selectedIndex === idx 
              ? 'text-neutral-900 dark:text-white font-semibold' 
              : 'text-text-muted hover:text-text-main font-medium'}"
          aria-pressed={selectedIndex === idx}
        >
          <!-- Icon -->
          <span class="inline-flex items-center justify-center shrink-0 transition-colors duration-150 {selectedIndex === idx ? 'text-brand-primary' : 'text-text-muted group-hover:text-text-main'}">
            <Icon size={18} strokeWidth={2.2} />
          </span>

          <!-- Label -->
          <span class="inline-flex items-center leading-none translate-y-[1px] tracking-tight text-xs sm:text-[14px]">
            {lang === 'es' ? item.label.es : item.label.en}
          </span>
        </button>
      {/each}
    </nav>
  </div>

  <!-- 3. Prominent Centered Video Player -->
  <div class="w-full max-w-[1040px] mx-auto flex flex-col">
    <div class="relative group/player rounded-2xl sm:rounded-3xl overflow-hidden bg-[#1e1e2e] border border-border-subtle/80 dark:border-white/10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] aspect-[1120/720] w-full">

      <!-- Lazy-loaded Stacked Videos: only active/queued videos load once visible in viewport -->
      {#each commands as cmd, i}
        {@const shouldLoad = hasEnteredView && (i === selectedIndex || loadedIndices[i])}
        <video
          bind:this={videoRefs[cmd.id]}
          src={shouldLoad ? cmd.videoSrc : undefined}
          muted
          loop={isUserInteracting}
          playsinline
          preload={i === selectedIndex && hasEnteredView ? 'auto' : shouldLoad ? 'metadata' : 'none'}
          class="absolute inset-0 w-full h-full object-contain cursor-pointer transition-opacity duration-300 pointer-events-auto bg-[#1e1e2e]
            {selectedIndex === i ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}"
          onclick={togglePlay}
          onended={() => handleVideoEnded(i)}
        ></video>
      {/each}

      <!-- Floating Player Controls (Bottom Right Hover Overlay) -->
      <div class="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-neutral-900/85 backdrop-blur-md border border-white/15 rounded-full px-2.5 py-1 opacity-0 group-hover/player:opacity-100 transition-opacity duration-200">
        <button
          type="button"
          onclick={togglePlay}
          class="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title={isPlaying ? (lang === 'es' ? 'Pausar' : 'Pause') : (lang === 'es' ? 'Reproducir' : 'Play')}
        >
          {#if isPlaying}
            <Pause size={13} />
          {:else}
            <Play size={13} />
          {/if}
        </button>
        
        <button
          type="button"
          onclick={restartVideo}
          class="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title={lang === 'es' ? 'Reiniciar video' : 'Restart video'}
        >
          <RotateCcw size={13} />
        </button>
      </div>
    </div>

    <!-- 4. Bottom Controls: Carousel Dots & Link to Full CLI Docs -->
    <div class="mt-3.5 flex items-center justify-between px-2 text-xs text-text-muted">
      <!-- Interactive Dots Indicator -->
      <div class="flex items-center gap-2">
        {#each commands as item, idx}
          <button
            type="button"
            onclick={() => selectCommand(idx)}
            class="group/dot flex items-center gap-1.5 transition-all duration-200 cursor-pointer py-1"
            title={lang === 'es' ? item.label.es : item.label.en}
            aria-label={lang === 'es' ? item.label.es : item.label.en}
          >
            <span 
              class="h-1.5 rounded-full transition-all duration-300
                {selectedIndex === idx 
                  ? 'w-6 bg-brand-primary' 
                  : 'w-1.5 bg-border-subtle hover:bg-text-muted/60'}"
            ></span>
          </button>
        {/each}
      </div>

      <!-- Quick link to CLI docs -->
      <a 
        href={lang === 'es' ? '/docs/cli-commands' : '/en/docs/cli-commands'} 
        class="inline-flex items-center hover:underline hover:underline-offset-2 gap-1.5 hover:text-brand-primary transition-colors text-[11px] font-medium"
      >
        <span>{lang === 'es' ? 'Ver todos los flags y comandos' : 'View all flags and commands'}</span>
        <ExternalLink size={11} />
      </a>
    </div>
  </div>
</div>

<style>
  .sliding-indicator {
    transition: left 300ms cubic-bezier(0.16, 1, 0.3, 1),
                width 300ms cubic-bezier(0.16, 1, 0.3, 1),
                top 300ms cubic-bezier(0.16, 1, 0.3, 1),
                height 300ms cubic-bezier(0.16, 1, 0.3, 1);
    will-change: left, width;
  }

  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .sliding-indicator {
      transition: none !important;
    }
  }
</style>
