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

<div class="flex items-center justify-between pt-5 border-t border-border-subtle/30 mt-6 select-none">
  <button
    type="button"
    onclick={onPrevious}
    disabled={activeStep === 0}
    class="px-4 py-2 border border-border-subtle rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-bg-surface hover:text-text-main text-text-muted flex items-center gap-1.5 transition-all"
  >
    <ArrowLeft size={12} />
    <span>{lang === 'es' ? 'Atrás' : 'Back'}</span>
  </button>
  
  <div class="hidden sm:flex gap-1.5">
    {#each Array(totalSteps) as _, idx}
      <button
        type="button"
        onclick={() => onStepSelect(idx)}
        class="h-1.5 rounded-full transition-[width] duration-200 cursor-pointer {activeStep === idx ? 'bg-brand-primary w-5' : 'bg-border-subtle hover:bg-text-muted/40 w-1.5'}" 
        aria-label="Ir al paso {idx + 1}"
      ></button>
    {/each}
  </div>

  <button
    type="button"
    onclick={onNext}
    disabled={activeStep === totalSteps - 1}
    class="px-4 py-2 bg-brand-primary text-white border border-transparent rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-primary/95 flex items-center gap-1.5 transition-all"
  >
    <span>{lang === 'es' ? 'Siguiente' : 'Next'}</span>
    <ArrowRight size={12} />
  </button>
</div>
