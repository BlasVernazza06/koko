<script lang="ts">
  import { Check, X, Layers } from '@lucide/svelte';

  let {
    visible = false,
    recipeName = '',
    recipeDesc = '',
    recipeIcon = '',
    lang = 'es',
    onclose = () => {}
  } = $props<{
    visible: boolean;
    recipeName: string;
    recipeDesc: string;
    recipeIcon?: any;
    lang?: string;
    onclose?: () => void;
  }>();

  let timer: any = null;

  $effect(() => {
    if (visible) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        onclose();
      }, 4000);
    }
    return () => clearTimeout(timer);
  });
</script>

<style>
  @keyframes slideUp {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes progressBar {
    0% {
      transform: scaleX(1);
    }
    100% {
      transform: scaleX(0);
    }
  }

  .toast-card {
    animation: slideUp 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  .progress-line {
    transform-origin: left center;
    animation: progressBar 4s linear forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .toast-card {
      animation: none;
    }
  }
</style>

{#if visible}
  <div class="fixed bottom-5 right-5 z-50 pointer-events-auto max-w-[calc(100vw-2.5rem)] sm:max-w-[380px] font-sans">
    <div
      class="toast-card relative overflow-hidden flex items-start gap-3 p-4 rounded-xl border border-border-elevated bg-bg-elevated shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
      role="status"
    >
      <div class="w-10 h-10 rounded-lg bg-bg-surface-muted border border-border-subtle flex items-center justify-center shrink-0 p-1.5">
        {#if recipeIcon}
          {#if typeof recipeIcon === 'string'}
            <img src={recipeIcon} class="w-full h-full object-contain" alt="" />
          {:else if typeof recipeIcon === 'function'}
            {@const Icon = recipeIcon}
            <Icon class="w-full h-full text-brand-primary" />
          {/if}
        {:else}
          <Layers size={18} strokeWidth={1.75} class="text-brand-primary" aria-hidden="true" />
        {/if}
      </div>

      <div class="flex-1 min-w-0 pr-1">
        <div class="flex items-center gap-2">
          <span class="text-xs font-medium text-text-muted">
            {lang === 'en' ? 'Recipe loaded' : 'Receta cargada'}
          </span>
          <span class="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            <Check size={11} strokeWidth={2.5} aria-hidden="true" />
            {lang === 'en' ? 'Active' : 'Activa'}
          </span>
        </div>

        <p class="text-sm font-medium text-text-main mt-0.5 mb-0 truncate">
          {recipeName}
        </p>

        <p class="text-xs text-text-muted mt-0.5 mb-0 line-clamp-1 leading-snug">
          {recipeDesc}
        </p>
      </div>

      <button
        type="button"
        onclick={onclose}
        class="text-text-muted hover:text-text-main p-1 rounded-md hover:bg-bg-surface-muted shrink-0 cursor-pointer transition-colors"
        aria-label={lang === 'en' ? 'Dismiss notification' : 'Cerrar notificación'}
      >
        <X size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>

      <div class="progress-line absolute bottom-0 inset-x-0 h-[2px] bg-brand-primary"></div>
    </div>
  </div>
{/if}
