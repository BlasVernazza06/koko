<script lang="ts">
  import type { Component } from 'svelte';

  export interface StepItem {
    id: string;
    num: string;
    title: string;
    summary: string;
    icon: Component<any>;
  }

  interface Props {
    steps: StepItem[];
    activeStep: number;
    lang?: string;
    onSelectStep: (idx: number) => void;
  }

  let { steps, activeStep, lang = 'es', onSelectStep }: Props = $props();
</script>

<nav
  aria-label={lang === 'en' ? 'Architecture steps' : 'Pasos de arquitectura'}
  class="md:col-span-4 flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0 md:pr-4 md:border-r border-border-subtle select-none step-nav-scroll md:sticky md:top-24 md:self-start"
>
  {#each steps as step, idx (step.id)}
    {@const StepIcon = step.icon}
    {@const isActive = activeStep === idx}
    <button
      type="button"
      onclick={() => onSelectStep(idx)}
      aria-current={isActive ? 'step' : undefined}
      class="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left cursor-pointer shrink-0 w-auto md:w-full border
        transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]
        {isActive
          ? 'bg-brand-primary/[0.08] border-brand-primary/50 text-text-main'
          : 'bg-transparent border-transparent text-text-muted hover:text-text-main hover:bg-bg-surface-muted'}"
    >
      <span
        class="w-7 h-7 rounded-md flex items-center justify-center shrink-0 border transition-colors
          {isActive
            ? 'bg-brand-primary text-white border-brand-primary'
            : 'bg-bg-base border-border-subtle text-text-muted'}"
      >
        <StepIcon size={15} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div class="flex flex-col min-w-0">
        <span class="text-[13px] font-medium leading-tight whitespace-nowrap md:truncate
          {isActive ? 'text-text-main' : 'text-text-main/90'}">
          <span class="font-mono text-xs text-text-muted mr-1 md:hidden">{idx + 1}.</span>{step.title}
        </span>
        <span class="hidden md:block text-xs font-mono text-text-muted truncate mt-0.5">
          {step.summary}
        </span>
      </div>
    </button>
  {/each}
</nav>

<style>
  .step-nav-scroll {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .step-nav-scroll::-webkit-scrollbar {
    display: none;
  }
</style>
