<script lang="ts">
  import type { Component } from 'svelte';

  export interface StepItem {
    id: string;
    title: string;
    desc: string;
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

<div class="md:col-span-4 flex flex-row md:flex-col gap-3 overflow-x-auto pb-4 md:pb-0 md:pr-4 md:border-r border-border-subtle/30 select-none custom-scrollbar relative md:sticky md:top-24 md:self-start">
  {#each steps as step, idx}
    {@const StepIcon = step.icon}
    {@const isActive = activeStep === idx}
    {@const isCompleted = idx < activeStep}
    <button
      type="button"
      onclick={() => onSelectStep(idx)}
      class="flex items-center gap-3.5 p-3 rounded-2xl text-left hover:bg-bg-base/80 cursor-pointer shrink-0 group w-auto md:w-full relative select-none border transition-all duration-200
        {isActive 
          ? 'bg-gradient-to-r from-brand-primary/[0.12] to-brand-primary/[0.03] border-brand-primary/40 text-brand-primary font-bold shadow-xs' 
          : isCompleted
            ? 'border-transparent text-text-main/80 hover:border-border-subtle/50'
            : 'border-transparent text-text-muted hover:text-text-main hover:border-border-subtle/40'}"
    >
      <div class="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 relative
        {isActive 
          ? 'bg-brand-primary text-white shadow-sm shadow-brand-primary/30 scale-105' 
          : isCompleted
            ? 'bg-brand-primary/10 text-brand-primary'
            : 'bg-bg-surface/60 text-text-muted group-hover:text-text-main group-hover:bg-bg-surface'}"
      >
        <StepIcon size={16} />
      </div>
      
      <div class="hidden sm:flex flex-col gap-0.5 min-w-0">
        <span class="text-[11px] md:text-xs uppercase tracking-wider font-extrabold leading-none truncate
          {isActive ? 'text-brand-primary' : 'text-text-main'}">
          {step.title}
        </span>
        <span class="text-[10px] opacity-75 font-medium leading-none mt-1 truncate">{step.desc}</span>
      </div>
    </button>
  {/each}
</div>
