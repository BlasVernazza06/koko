<script lang="ts">
  import { ListOrdered, LayoutGrid } from '@lucide/svelte';

  interface Props {
    viewMode: 'expanded' | 'stepper';
    lang?: string;
    onModeChange: (mode: 'expanded' | 'stepper') => void;
  }

  let { viewMode, lang = 'es', onModeChange }: Props = $props();
</script>

<div
  class="inline-flex items-center gap-1 bg-bg-surface border border-border-subtle p-1 rounded-lg text-xs select-none shrink-0"
  role="group"
  aria-label={lang === 'en' ? 'Configuration view mode' : 'Modo de visualización'}
>
  <button
    type="button"
    onclick={() => onModeChange('expanded')}
    aria-pressed={viewMode === 'expanded'}
    class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap cursor-pointer
      transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]
      {viewMode === 'expanded'
        ? 'bg-bg-elevated text-text-main border border-border-elevated shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
        : 'border border-transparent text-text-muted hover:text-text-main'}"
  >
    <LayoutGrid size={14} strokeWidth={1.75} class={viewMode === 'expanded' ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
    <span>{lang === 'en' ? 'Full Blueprint' : 'Blueprint'}</span>
  </button>

  <button
    type="button"
    onclick={() => onModeChange('stepper')}
    aria-pressed={viewMode === 'stepper'}
    class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap cursor-pointer
      transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]
      {viewMode === 'stepper'
        ? 'bg-bg-elevated text-text-main border border-border-elevated shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
        : 'border border-transparent text-text-muted hover:text-text-main'}"
  >
    <ListOrdered size={14} strokeWidth={1.75} class={viewMode === 'stepper' ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
    <span>{lang === 'en' ? 'Step by Step' : 'Paso a Paso'}</span>
  </button>
</div>
