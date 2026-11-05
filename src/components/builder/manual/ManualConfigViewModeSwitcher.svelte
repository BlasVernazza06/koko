<script lang="ts">
  import { ListOrdered, LayoutGrid } from '@lucide/svelte';

  interface Props {
    viewMode: 'stepper' | 'expanded';
    lang?: string;
    onModeChange: (mode: 'stepper' | 'expanded') => void;
  }

  let { viewMode, lang = 'es', onModeChange }: Props = $props();
</script>

<div class="flex items-center justify-between pb-3 border-b border-border-subtle/50 select-none">
  <span class="text-xs font-bold uppercase tracking-widest text-text-muted">
    {lang === 'es' ? 'Modo de Configuración' : 'Configuration Mode'}
  </span>
  <div class="inline-flex items-center gap-1.5 bg-bg-base border border-border-subtle p-1 rounded-xl text-xs shadow-2xs">
    <button
      type="button"
      onclick={() => onModeChange('stepper')}
      class="flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-bold uppercase tracking-wider cursor-pointer active:scale-95 transition-all
        {viewMode === 'stepper' 
          ? 'bg-brand-primary text-white shadow-sm' 
          : 'text-text-muted hover:text-text-main hover:bg-bg-surface/50'}"
    >
      <ListOrdered size={14} class={viewMode === 'stepper' ? 'opacity-100' : 'opacity-70'} />
      <span>{lang === 'es' ? 'Paso a Paso' : 'Step by Step'}</span>
    </button>
    <button
      type="button"
      onclick={() => onModeChange('expanded')}
      class="flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-bold uppercase tracking-wider cursor-pointer active:scale-95 transition-all
        {viewMode === 'expanded' 
          ? 'bg-brand-primary text-white shadow-sm' 
          : 'text-text-muted hover:text-text-main hover:bg-bg-surface/50'}"
    >
      <LayoutGrid size={14} class={viewMode === 'expanded' ? 'opacity-100' : 'opacity-70'} />
      <span>{lang === 'es' ? 'Ver Todo' : 'Show All'}</span>
    </button>
  </div>
</div>
