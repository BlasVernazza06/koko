<script lang="ts">
  import PresetsView from '@/components/builder/PresetsView.svelte';
  import ManualConfigView from '@/components/builder/ManualConfigView.svelte';
  import RecipeToast from '@/components/builder/RecipeToast.svelte';
  import { templates } from '@/data/templates.data';
  import type { KokoTemplate, KokoTemplateConfig } from '@/types/builder.types';
  import { getLayers, getInfrastructureOptions } from '@/data/builder.data';
  import { SlidersHorizontal, Layers, RotateCcw, Check } from '@lucide/svelte';

  const defaultLayers = getLayers('es');
  function getDefault(key: string, fallback: string): string {
    const layer = defaultLayers.find(l => l.key === key);
    if (!layer) return fallback;
    const defaultOption = layer.options.find(o => o.default);
    return defaultOption ? defaultOption.id : fallback;
  }

  const defaultInfra = getInfrastructureOptions('es');
  function isInfraDefault(id: string, fallback: boolean): boolean {
    const opt = defaultInfra.find(o => o.id === id);
    return opt && opt.default !== undefined ? opt.default : fallback;
  }

  let isResetting = $state(false);
  let toastVisible = $state(false);
  let toastRecipeName = $state('');
  let toastRecipeDesc = $state('');
  let toastRecipeIcon = $state<any>(null);

  let {
    projectName = $bindable('my-koko-app'),
    selectedFront = $bindable('next'),
    selectedNativeFront = $bindable('none'),
    selectedBack = $bindable('hono'),
    selectedOrm = $bindable('drizzle'),
    selectedApi = $bindable('trpc'),
    selectedPackageManager = $bindable('pnpm'),
    selectedTools = $bindable('zod'),
    selectedPayments = $bindable('stripe'),
    selectedDb = $bindable('postgres'),
    selectedAuth = $bindable('better-auth'),
    selectedEmail = $bindable('none'),
    selectedTesting = $bindable('none'),
    withDocker = $bindable(true),
    withCi = $bindable(false),
    withLinter = $bindable(true),
    withTesting = $bindable(false),
    withTurborepo = $bindable(true),
    activeTab = $bindable<'manual' | 'presets'>('manual'),
    activePresetId = $bindable<string | null>(null),
    lang = 'es'
  } = $props<{
    projectName: string;
    selectedFront: string;
    selectedNativeFront: string;
    selectedBack: string;
    selectedOrm: string;
    selectedApi: string;
    selectedPackageManager: string;
    selectedTools: string;
    selectedPayments: string;
    selectedDb: string;
    selectedAuth: string;
    selectedEmail: string;
    selectedTesting?: string;
    withDocker: boolean;
    withCi: boolean;
    withLinter: boolean;
    withTesting: boolean;
    withTurborepo: boolean;
    activeTab?: 'manual' | 'presets';
    activePresetId?: string | null;
    lang: string;
  }>();

  function resetToDefaults() {
    projectName = 'my-koko-app';
    selectedFront = getDefault('frontend', 'next');
    selectedNativeFront = getDefault('native_frontend', 'none');
    selectedBack = getDefault('backend', 'hono');
    selectedOrm = getDefault('orm', 'drizzle');
    selectedApi = getDefault('api', 'trpc');
    selectedPackageManager = getDefault('package_manager', 'pnpm');
    selectedTools = getDefault('tools', 'zod');
    selectedPayments = getDefault('payments', 'none');
    selectedDb = getDefault('db', 'postgres');
    selectedAuth = getDefault('auth', 'better-auth');
    selectedEmail = getDefault('email', 'none');
    selectedTesting = getDefault('testing', 'none');
    withDocker = isInfraDefault('docker', true);
    withCi = isInfraDefault('ci', false);
    withLinter = isInfraDefault('linter', true);
    withTesting = isInfraDefault('testing', false);
    withTurborepo = true;
    activePresetId = null;

    isResetting = true;
    setTimeout(() => {
      isResetting = false;
    }, 1500);
  }

  function applyTemplate(config: KokoTemplateConfig, template?: KokoTemplate) {
    selectedFront = config.selectedFront;
    selectedNativeFront = config.selectedNativeFront;
    selectedBack = config.selectedBack;
    selectedDb = config.selectedDb;
    selectedAuth = config.selectedAuth;
    selectedPackageManager = config.selectedPackageManager;
    selectedTools = config.selectedTools;
    selectedPayments = config.selectedPayments;
    selectedEmail = config.selectedEmail || 'none';
    if (config.selectedTesting !== undefined) {
      selectedTesting = config.selectedTesting;
    } else {
      selectedTesting = config.withTesting ? 'vitest' : 'none';
    }
    withDocker = config.withDocker;
    withCi = config.withCi ?? false;
    withLinter = config.withLinter ?? false;
    withTesting = config.withTesting ?? false;
    withTurborepo = config.withTurborepo ?? true;
    if (config.selectedOrm !== undefined) selectedOrm = config.selectedOrm;
    if (config.selectedApi !== undefined) selectedApi = config.selectedApi;

    if (template) {
      activePresetId = template.id;
      toastRecipeName = lang === 'es' ? template.nameEs : template.nameEn;
      toastRecipeDesc = lang === 'es' ? template.descEs : template.descEn;
      toastRecipeIcon = template.icon;
      toastVisible = true;
    }
  }
</script>

<div class="relative z-10 font-sans">
  <!-- Primary Workbench Toolbar -->
  <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-border-subtle">
    <div
      class="inline-flex items-center gap-1 p-1 rounded-xl border border-border-subtle bg-bg-surface select-none"
      role="tablist"
      aria-label={lang === 'en' ? 'Builder sections' : 'Secciones del constructor'}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'manual'}
        onclick={() => activeTab = 'manual'}
        class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap cursor-pointer
          transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]
          {activeTab === 'manual'
            ? 'bg-brand-primary text-white'
            : 'text-text-muted hover:text-text-main hover:bg-bg-surface-muted'}"
      >
        <SlidersHorizontal size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{lang === 'en' ? 'Configure' : 'Configuración'}</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'presets'}
        onclick={() => activeTab = 'presets'}
        class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap cursor-pointer
          transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]
          {activeTab === 'presets'
            ? 'bg-brand-primary text-white'
            : 'text-text-muted hover:text-text-main hover:bg-bg-surface-muted'}"
      >
        <Layers size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>{lang === 'en' ? 'Recipes' : 'Recetas'}</span>
        <span
          class="px-1.5 py-0.5 rounded-[5px] text-[11px] font-mono tabular-nums leading-none
            {activeTab === 'presets' ? 'bg-white/20 text-white' : 'bg-bg-base text-text-muted border border-border-subtle'}"
        >
          {templates.length}
        </span>
      </button>
    </div>

    <button
      type="button"
      onclick={resetToDefaults}
      class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-subtle bg-bg-surface hover:bg-bg-surface-muted text-text-muted hover:text-text-main text-[13px] font-medium cursor-pointer active:scale-[0.98] transition-[background-color,color,transform] duration-150 select-none"
      title={lang === 'en' ? 'Restore default stack choices' : 'Restablecer stack por defecto'}
    >
      {#if isResetting}
        <Check size={14} strokeWidth={2} class="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span class="text-emerald-600 dark:text-emerald-400">{lang === 'en' ? 'Reset' : 'Restablecido'}</span>
      {:else}
        <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
        <span>{lang === 'en' ? 'Reset' : 'Restablecer'}</span>
      {/if}
    </button>
  </div>

  <!-- Active Workbench Content -->
  {#if activeTab === 'presets'}
    <PresetsView {templates} {activePresetId} {lang} onapply={applyTemplate} />
  {:else}
    <ManualConfigView
      bind:projectName
      bind:selectedFront
      bind:selectedNativeFront
      bind:selectedBack
      bind:selectedOrm
      bind:selectedApi
      bind:selectedPackageManager
      bind:selectedTools
      bind:selectedPayments
      bind:selectedDb
      bind:selectedAuth
      bind:selectedEmail
      bind:selectedTesting
      bind:withDocker
      bind:withCi
      bind:withLinter
      bind:withTesting
      bind:withTurborepo
      {lang}
    />
  {/if}

  <RecipeToast
    visible={toastVisible}
    recipeName={toastRecipeName}
    recipeDesc={toastRecipeDesc}
    recipeIcon={toastRecipeIcon}
    {lang}
    onclose={() => toastVisible = false}
  />
</div>
