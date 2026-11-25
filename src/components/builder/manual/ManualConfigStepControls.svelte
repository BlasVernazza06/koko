<script lang="ts">
  import { ArrowLeft, ArrowRight } from '@lucide/svelte';

  interface Props {
    activeStep: number;
    totalSteps: number;
    lang?: string;
    onPrevious: () => void;
    onNext: () => void;
    onStepSelect: (step: number) => void;
  }

  let { activeStep, totalSteps, lang = 'es', onPrevious, onNext, onStepSelect }: Props = $props();
</script>

<div class="flex items-center justify-between pt-4 border-t border-border-subtle mt-6 select-none">
  <button
    type="button"
    onclick={onPrevious}
    disabled={activeStep === 0}
    class="px-3.5 py-2 border border-border-subtle bg-bg-surface rounded-lg text-[13px] font-medium cursor-pointer active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-bg-surface-muted text-text-main flex items-center gap-1.5 transition-[background-color,border-color,transform] duration-150"
  >
    <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
    <span>{lang === 'en' ? 'Previous' : 'Anterior'}</span>
  </button>

  <div class="flex items-center gap-2">
    <div class="hidden sm:flex items-center gap-1.5">
      {#each Array(totalSteps) as _, idx}
        <button
          type="button"
          onclick={() => onStepSelect(idx)}
          class="h-1.5 rounded-full transition-[width,background-color] duration-150 cursor-pointer
            {activeStep === idx ? 'bg-brand-primary w-5' : 'bg-border-elevated hover:bg-text-muted w-1.5'}"
          aria-label={lang === 'en' ? `Go to step ${idx + 1}` : `Ir al paso ${idx + 1}`}
        ></button>
      {/each}
    </div>
    <span class="sm:hidden text-xs font-mono tabular-nums text-text-muted">
      {activeStep + 1} / {totalSteps}
    </span>
  </div>

  <button
    type="button"
    onclick={onNext}
    disabled={activeStep === totalSteps - 1}
    class="px-3.5 py-2 bg-brand-primary text-white border border-brand-primary rounded-lg text-[13px] font-medium cursor-pointer active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 flex items-center gap-1.5 transition-[opacity,transform] duration-150"
  >
    <span>{lang === 'en' ? 'Next' : 'Siguiente'}</span>
    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
  </button>
</div>
