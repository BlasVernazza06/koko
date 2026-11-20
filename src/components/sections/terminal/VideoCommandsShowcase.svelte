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

  let isPlaying = $state(true);
  let isUserInteracting = $state(false);
  let selectedIndex = $state<number>(0);

  // References to each video element so all 5 stay preloaded in DOM (zero flash, zero reload bug)
  let videoRefs = $state<Record<string, HTMLVideoElement | null>>({});

  // Sliding indicator state for commands list (matching FaqAccordion)
  let containerRef = $state<HTMLElement | null>(null);
  let buttonRefs = $state<Record<string, HTMLButtonElement | null>>({});
  let indicatorStyle = $state({ left: 0, top: 0, width: 0, height: 0, ready: false });

  interface CommandItem {
    id: string;
    cmd: string;
    videoSrc: string;
    icon: typeof Layers;
  }

  const commands: CommandItem[] = [
    {
      id: 'blueprint',
      cmd: 'koko init saas-app -r saas',
      videoSrc: '/videos/koko-init-saas.mp4',
      icon: Layers
    },
    {
      id: 'doctor',
      cmd: 'koko doctor --fix',
      videoSrc: '/videos/koko-doctor-fix.mp4',
      icon: ShieldCheck
    },
    {
      id: 'db',
      cmd: 'koko db',
      videoSrc: '/videos/koko-db.mp4',
      icon: Database
    },
    {
      id: 'mcp',
      cmd: 'koko mcp',
      videoSrc: '/videos/koko-ai-mcp.mp4',
      icon: Bot
    },
    {
      id: 'add',
      cmd: 'koko add stripe',
      videoSrc: '/videos/koko-add-stripe.mp4',
      icon: Package
    }
  ];

  function selectCommand(index: number) {
    selectedIndex = index;
    const currentItem = commands[index];
    isUserInteracting = true;

    // Synchronize video play state
    const targetVideo = videoRefs[currentItem.id];
    if (targetVideo) {
      targetVideo.currentTime = 0;
      targetVideo.play().catch(() => {});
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

  // Auto carousel rotation every 8.5 seconds if user hasn't explicitly clicked
  $effect(() => {
    if (isUserInteracting) return;

    const interval = setInterval(() => {
      selectedIndex = (selectedIndex + 1) % commands.length;
      const targetVideo = videoRefs[commands[selectedIndex].id];
      if (targetVideo) {
        targetVideo.currentTime = 0;
        targetVideo.play().catch(() => {});
      }
    }, 8500);

    return () => clearInterval(interval);
  });

  // Ensure current active video is playing
  $effect(() => {
    const activeItem = commands[selectedIndex];
    if (activeItem) {
      const v = videoRefs[activeItem.id];
      if (v && isPlaying) {
        v.play().catch(() => {});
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
    currentVideo.play().catch(() => {});
    isPlaying = true;
  }
</script>

<div class="w-full font-sans">
  <!-- Main Grid: Left Prominent Video (Larger), Right Minimal Commands Slider matching FaqAccordion -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
    
    <!-- LEFT: Prominent Video Player (All 4 pre-rendered in DOM, stacked with opacity - Zero reload bug) -->
    <div class="lg:col-span-8 flex flex-col justify-center">
      <div class="relative group/player rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0c0d12] border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] aspect-[1120/680] max-h-[580px]">
        
        <!-- Preloaded Stacked Videos (Zero Flash / Instant Switch) -->
        {#each commands as cmd, i}
          <video
            bind:this={videoRefs[cmd.id]}
            src={cmd.videoSrc}
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            class="absolute inset-0 w-full h-full object-cover cursor-pointer transition-opacity duration-300 pointer-events-auto bg-[#0c0d12]
              {selectedIndex === i ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}"
            onclick={togglePlay}
          ></video>
        {/each}

        <!-- Floating Player Controls (Bottom Right Hover Overlay) -->
        <div class="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-neutral-900/85 backdrop-blur-md border border-white/15 rounded-full px-2.5 py-1 opacity-0 group-hover/player:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onclick={togglePlay}
            class="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title={isPlaying ? 'Pausar' : 'Reproducir'}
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
            title="Reiniciar video"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <!-- Carousel Navigation Dots directly underneath the video (Subtle, sleek, clickable) -->
      <div class="mt-3.5 flex items-center justify-center px-2 text-xs text-text-muted">
        <!-- Interactive Dots Indicator -->
        <div class="flex items-center gap-2 pt-5">
          {#each commands as item, idx}
            <button
              type="button"
              onclick={() => selectCommand(idx)}
              class="group/dot flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              title={item.cmd}
              aria-label={item.cmd}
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
      </div>
    </div>

    <!-- RIGHT: Commands Navigation with Vertical Slider (Matching FaqAccordion) -->
    <div class="lg:col-span-4 flex flex-col justify-center relative">
      <!-- Section Mini Header with Dual Color matching HeroHeadline -->
      <div class="mb-5">
        <h3 class="text-2xl sm:text-3xl lg:text-[32px] leading-[1.12] tracking-[-0.03em] font-medium text-balance">
          {#if lang === 'es'}
            <span class="block text-text-main font-bold">Ejecuta lo que necesitas...</span>
            <span class="block bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent font-medium mt-1">Directo en tu terminal</span>
          {:else}
            <span class="block text-text-main font-semibold">Run what you need...</span>
            <span class="block bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent font-medium mt-1">Straight into your terminal</span>
          {/if}
        </h3>
        <p class="text-xs text-text-muted mt-2 leading-relaxed font-normal">
          {#if lang === 'es'}
            Haz clic en un comando para reproducir su demo.
          {:else}
            Click any command to play its video demo.
          {/if}
        </p>
      </div>

      <!-- Vertical Sliding Nav List (identical to FaqAccordion.svelte) -->
      <nav 
        bind:this={containerRef}
        class="w-full relative flex flex-col gap-1.5 p-1.5 rounded-2xl border border-border-subtle/40 bg-badge-bg backdrop-blur-xs z-10 shadow-2xs select-none" 
        id="terminal-commands-list"
        aria-label={lang === 'es' ? 'Lista de comandos interactivos' : 'Interactive commands list'}
      >
        <!-- Sliding Indicator Background -->
        {#if indicatorStyle.ready}
          <div
            class="sliding-indicator absolute rounded-xl bg-bg-base shadow-xs border border-border-subtle pointer-events-none"
            style="left: {indicatorStyle.left}px; top: {indicatorStyle.top}px; width: {indicatorStyle.width}px; height: {indicatorStyle.height}px;"
          ></div>
        {/if}

        {#each commands as item, idx}
          {@const Icon = item.icon}
          <button 
            type="button"
            bind:this={buttonRefs[item.id]}
            onclick={() => selectCommand(idx)}
            class="group relative z-10 flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left cursor-pointer select-none active:scale-98 transition-colors duration-150 {selectedIndex === idx ? 'text-neutral-900 dark:text-white font-semibold' : 'text-text-muted hover:text-text-main font-normal'}"
            aria-pressed={selectedIndex === idx}
          >
            <!-- Small Icon -->
            <span class="shrink-0 transition-colors duration-150 {selectedIndex === idx ? 'text-neutral-900 dark:text-white' : 'text-text-muted group-hover:text-text-main'}">
              <Icon size={16} strokeWidth={2} />
            </span>

            <!-- Command Name -->
            <span class="tracking-tight truncate font-mono text-xs sm:text-[13px]">
              {item.cmd}
            </span>
          </button>
        {/each}
      </nav>

      <!-- Quick Command Note: Mantener boton de "Ver todos los flags" -->
      <div class="pt-4 flex items-center justify-end text-xs text-text-muted">
        <a 
          href="/docs/cli-commands" 
          class="inline-flex items-center hover:underline hover:underline-offset-2 gap-1 hover:text-brand-primary transition-colors text-[11px]"
        >
          <span>{lang === 'es' ? 'Ver todos los flags' : 'View all flags'}</span>
          <ExternalLink size={11} />
        </a>
      </div>

    </div>

  </div>
</div>

<style>
  .sliding-indicator {
    transition: top 300ms cubic-bezier(0.16, 1, 0.3, 1),
                left 300ms cubic-bezier(0.16, 1, 0.3, 1),
                width 300ms cubic-bezier(0.16, 1, 0.3, 1),
                height 300ms cubic-bezier(0.16, 1, 0.3, 1);
    will-change: top, left, width, height;
  }

  @media (prefers-reduced-motion: reduce) {
    .sliding-indicator {
      transition: none !important;
    }
  }
</style>
