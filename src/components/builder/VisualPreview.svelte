<script lang="ts">
  import { Layers, FolderTree, AlertCircle } from '@lucide/svelte';
  import PreviewCommand from '@/components/builder/PreviewCommand.svelte';
  import PreviewStructure from '@/components/builder/PreviewStructure.svelte';
  import SelectedTechBadge from '@/components/builder/SelectedTechBadge.svelte';
  import { validateProjectName } from '@/lib/projectValidation';

  type Translation = {
    projectNameLabel: string;
    projectNamePlaceholder: string;
    emptySummary: string;
    tabStack: string;
    tabStructure: string;
    hintRemove: string;
    techUnit: string;
  };

  const translations: Record<'es' | 'en', Translation> = {
    es: {
      projectNameLabel: 'Nombre del proyecto',
      projectNamePlaceholder: 'my-koko-app',
      emptySummary: 'Selecciona opciones para armar tu stack.',
      tabStack: 'Stack',
      tabStructure: 'Estructura',
      hintRemove: 'Clic en × para quitar',
      techUnit: 'seleccionadas'
    },
    en: {
      projectNameLabel: 'Project name',
      projectNamePlaceholder: 'my-koko-app',
      emptySummary: 'Choose layers on the left to assemble your stack.',
      tabStack: 'Stack',
      tabStructure: 'Structure',
      hintRemove: 'Click × to remove',
      techUnit: 'selected'
    }
  };

  let {
    projectName = $bindable('my-koko-app'),
    generatedCommand = '',
    structurePreview = [],
    selectedTechs = [],
    selectedPackageManager = $bindable('pnpm'),
    selectedCommandType = $bindable('wrapper'),
    onremove = () => {},
    lang = 'es'
  } = $props<{
    projectName: string;
    generatedCommand: string;
    structurePreview: Array<any>;
    selectedTechs: Array<{ layerKey: string; id: string; name: string; iconComponent: any; removable?: boolean }>;
    selectedPackageManager: string;
    selectedCommandType: string;
    onremove: (layerKey: string, id?: string) => void;
    lang?: 'es' | 'en' | string;
  }>();

  let activeTab = $state<'stack' | 'structure'>('stack');

  const t = $derived(translations[(lang as 'es' | 'en')] ?? translations.es);
  const nameValidation = $derived(validateProjectName(projectName, lang));
</script>

<div
  class="w-full rounded-2xl border border-border-subtle bg-bg-surface overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-none font-sans
    lg:max-h-[calc(100vh-6rem)] lg:flex lg:flex-col"
>
  <!-- ZONE 1: PROJECT NAME -->
  <div class="px-4 py-3.5 border-b border-border-subtle shrink-0">
    <div class="flex items-center justify-between gap-2 mb-1.5">
      <label for="sidebar-pname" class="text-xs font-medium text-text-muted select-none">
        {t.projectNameLabel}
      </label>
      {#if nameValidation.valid}
        <span class="text-[11px] font-mono text-text-muted">./{nameValidation.sanitized}</span>
      {/if}
    </div>

    <div
      class="flex items-center bg-bg-base border rounded-lg px-3 py-1.5 transition-[border-color,box-shadow] duration-150
        {nameValidation.valid
          ? 'border-border-subtle focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/15'
          : 'border-rose-500/60 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-500/15'}"
    >
      <input
        id="sidebar-pname"
        type="text"
        bind:value={projectName}
        placeholder={t.projectNamePlaceholder}
        aria-invalid={!nameValidation.valid}
        class="w-full bg-transparent border-none outline-none text-sm text-text-main placeholder-text-muted/50 p-0 focus:ring-0 font-mono"
      />
    </div>

    {#if !nameValidation.valid && nameValidation.error}
      <p class="mt-1.5 mb-0 flex items-start gap-1.5 text-xs text-rose-600 dark:text-rose-400 leading-snug">
        <AlertCircle size={13} strokeWidth={1.75} class="shrink-0 mt-0.5" aria-hidden="true" />
        <span>{nameValidation.error}</span>
      </p>
    {/if}
  </div>

  <!-- ZONE 2: STACK & DIRECTORY INSPECTOR (flex-1 yields space cleanly when CLI flags expand) -->
  <div class="flex flex-col lg:flex-1 lg:min-h-[140px] overflow-hidden">
    <!-- Segmented Inspector Tabs -->
    <div class="px-4 py-2 bg-bg-surface-muted/50 border-b border-border-subtle flex items-center justify-between gap-2 select-none shrink-0">
      <div class="inline-flex items-center gap-1 p-0.5 rounded-lg bg-bg-base border border-border-subtle w-full">
        <button
          type="button"
          onclick={() => activeTab = 'stack'}
          aria-pressed={activeTab === 'stack'}
          class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer
            transition-[background-color,color,transform] duration-150 active:scale-[0.98]
            {activeTab === 'stack'
              ? 'bg-bg-elevated text-text-main border border-border-elevated'
              : 'border border-transparent text-text-muted hover:text-text-main'}"
        >
          <Layers size={13} strokeWidth={1.75} class={activeTab === 'stack' ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
          <span>{t.tabStack}</span>
          {#if selectedTechs.length > 0}
            <span class="px-1.5 py-0.5 rounded-[5px] text-[11px] font-mono tabular-nums leading-none bg-bg-surface-muted text-text-main border border-border-subtle">
              {selectedTechs.length}
            </span>
          {/if}
        </button>

        <button
          type="button"
          onclick={() => activeTab = 'structure'}
          aria-pressed={activeTab === 'structure'}
          class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer
            transition-[background-color,color,transform] duration-150 active:scale-[0.98]
            {activeTab === 'structure'
              ? 'bg-bg-elevated text-text-main border border-border-elevated'
              : 'border border-transparent text-text-muted hover:text-text-main'}"
        >
          <FolderTree size={13} strokeWidth={1.75} class={activeTab === 'structure' ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
          <span>{t.tabStructure}</span>
        </button>
      </div>
    </div>

    <!-- Inspector Content Viewport -->
    <div class="p-4 flex flex-col lg:flex-1 lg:min-h-0 overflow-hidden">
      {#if activeTab === 'stack'}
        {#if selectedTechs.length > 0}
          <div class="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-border-subtle text-xs text-text-muted select-none shrink-0">
            <span class="font-mono tabular-nums">{selectedTechs.length} {t.techUnit}</span>
            <span>{t.hintRemove}</span>
          </div>
          <div
            data-lenis-prevent
            class="flex flex-wrap gap-1.5 max-h-[220px] lg:max-h-none lg:flex-1 lg:min-h-0 overflow-y-auto pr-1 inspector-scroll content-start"
          >
            {#each selectedTechs as tech (tech.layerKey + '-' + tech.id)}
              <SelectedTechBadge
                name={tech.name}
                iconComponent={tech.iconComponent}
                removable={tech.removable ?? true}
                onremove={() => onremove(tech.layerKey, tech.id)}
              />
            {/each}
          </div>
        {:else}
          <div class="py-6 text-center flex flex-col items-center justify-center gap-2 lg:flex-1">
            <img src="/koko-pensando.png" alt="Koko" class="w-11 h-11 object-contain opacity-80" />
            <p class="text-xs text-text-muted m-0 max-w-[220px] leading-relaxed">{t.emptySummary}</p>
          </div>
        {/if}
      {:else}
        <PreviewStructure {structurePreview} {lang} />
      {/if}
    </div>
  </div>

  <!-- ZONE 3: CLI COMMAND DOCK (Always fully visible inside sticky inspector) -->
  <div class="px-4 py-3.5 bg-bg-surface-muted/45 border-t border-border-subtle shrink-0">
    <PreviewCommand
      {generatedCommand}
      bind:selectedPackageManager={selectedPackageManager}
      bind:selectedCommandType={selectedCommandType}
      {lang}
    />
  </div>
</div>

<style>
  .inspector-scroll {
    scrollbar-width: thin;
    scrollbar-color: var(--border-elevated) transparent;
    overscroll-behavior: contain;
  }
</style>
