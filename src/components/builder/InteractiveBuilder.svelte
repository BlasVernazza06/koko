<script lang="ts">
  import { onMount } from 'svelte';
  import { templates } from '@/data/templates.data';
  import { getLayers, getInfrastructureOptions } from '@/data/builder.data';
  import VisualControls from '@/components/builder/VisualControls.svelte';
  import VisualPreview from '@/components/builder/VisualPreview.svelte';
  import { generateCliCommand } from '@/lib/builderCommandGenerator';
  import { generateStructurePreview } from '@/lib/builderStructureGenerator';
  import { FULLSTACK_FRONTENDS } from '@/lib/builderConstraints';

  let { lang = 'es' } = $props<{ lang?: string }>();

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

  // Workbench state
  let projectName = $state('my-koko-app');
  let selectedCommandType = $state('wrapper');
  let selectedFront = $state(getDefault('frontend', 'next'));
  let selectedNativeFront = $state(getDefault('native_frontend', 'none'));
  let selectedBack = $state(getDefault('backend', 'hono'));
  let selectedOrm = $state(getDefault('orm', 'drizzle'));
  let selectedApi = $state(getDefault('api', 'trpc'));
  let selectedDb = $state(getDefault('db', 'postgres'));
  let selectedAuth = $state(getDefault('auth', 'better-auth'));
  let selectedPackageManager = $state(getDefault('package_manager', 'pnpm'));
  let selectedTools = $state(getDefault('tools', 'zod'));
  let selectedPayments = $state(getDefault('payments', 'none'));
  let selectedEmail = $state(getDefault('email', 'none'));
  let selectedTesting = $state(getDefault('testing', 'none'));
  let withDocker = $state(isInfraDefault('docker', true));
  let withCi = $state(isInfraDefault('ci', false));
  let withLinter = $state(isInfraDefault('linter', true));
  let withTesting = $state(isInfraDefault('testing', false));
  let withTurborepo = $state(true);
  let activeTab = $state<'manual' | 'presets'>('manual');
  let activePresetId = $state<string | null>(null);

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const presetId = params.get('preset');
    const hash = window.location.hash;

    if (presetId || hash === '#recipes' || hash === '#recipes-section' || hash.startsWith('#recipe-')) {
      activeTab = 'presets';
    }

    if (presetId) {
      const template = templates.find(t => t.id === presetId);
      if (template) {
        activePresetId = template.id;
        projectName = 'my-koko-app';
        selectedFront = template.config.selectedFront;
        selectedNativeFront = template.config.selectedNativeFront;
        selectedBack = template.config.selectedBack;
        selectedDb = template.config.selectedDb;
        selectedAuth = template.config.selectedAuth;
        selectedPackageManager = template.config.selectedPackageManager;
        selectedTools = template.config.selectedTools;
        selectedPayments = template.config.selectedPayments;
        selectedEmail = template.config.selectedEmail || 'none';
        selectedTesting = template.config.selectedTesting || (template.config.withTesting ? 'vitest' : 'none');
        withDocker = template.config.withDocker;
        withTurborepo = true;
        if (template.config.selectedOrm !== undefined) selectedOrm = template.config.selectedOrm;
        if (template.config.selectedApi !== undefined) selectedApi = template.config.selectedApi;
        withCi = template.config.withCi || false;
        withLinter = template.config.withLinter || false;
        withTesting = template.config.withTesting || false;

        setTimeout(() => {
          const targetEl = document.getElementById(`recipe-${presetId}`) || document.getElementById('recipes-section');
          targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      }
    } else if (hash.startsWith('#recipe-')) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    } else if (hash === '#recipes' || hash === '#recipes-section') {
      setTimeout(() => {
        document.getElementById('recipes-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } else {
      if (params.has('frontend')) selectedFront = params.get('frontend')!;
      else if (params.has('front')) selectedFront = params.get('front')!;
      if (params.has('mobile')) selectedNativeFront = params.get('mobile')!;
      if (params.has('backend')) selectedBack = params.get('backend')!;
      else if (params.has('back')) selectedBack = params.get('back')!;
      if (params.has('orm')) selectedOrm = params.get('orm')!;
      if (params.has('api')) selectedApi = params.get('api')!;
      if (params.has('database')) selectedDb = params.get('database')!;
      else if (params.has('db')) selectedDb = params.get('db')!;
      if (params.has('auth')) selectedAuth = params.get('auth')!;
      if (params.has('package-manager')) selectedPackageManager = params.get('package-manager')!;
      else if (params.has('pm')) selectedPackageManager = params.get('pm')!;
      if (params.has('addons')) selectedTools = params.get('addons')!;
      else if (params.has('tools')) selectedTools = params.get('tools')!;
      if (params.has('payments')) selectedPayments = params.get('payments')!;
      if (params.has('email')) selectedEmail = params.get('email')!;
      if (params.has('testing')) selectedTesting = params.get('testing')!;
      else if (params.has('test')) selectedTesting = params.get('test')!;
      if (params.has('docker')) withDocker = params.get('docker') === 'true';
      if (params.has('ci')) withCi = params.get('ci') === 'true';
      if (params.has('linter')) withLinter = params.get('linter') === 'true';
      if (params.has('test')) withTesting = params.get('test') === 'true';
      withTurborepo = true;
    }
  });

  // Reactively auto-resolve cascading stack constraints
  $effect(() => {
    const isNonJs = ['go', 'fastapi', 'spring'].includes(selectedBack);

    if (!withTurborepo) {
      withTurborepo = true;
    }

    if (selectedBack === 'none') {
      if (selectedDb !== 'none') selectedDb = 'none';
      if (selectedOrm !== 'none') selectedOrm = 'none';
      if (selectedApi !== 'none') selectedApi = 'none';
      if (selectedAuth !== 'none') selectedAuth = 'none';
      if (selectedPayments !== 'none') selectedPayments = 'none';
    }

    if (selectedBack === 'self') {
      if (!FULLSTACK_FRONTENDS.includes(selectedFront)) {
        selectedFront = 'next';
      }
      if (selectedAuth === 'clerk' && !['next', 'tanstack-start'].includes(selectedFront)) {
        selectedAuth = 'better-auth';
      }
    }

    if (isNonJs && selectedApi !== 'none') {
      selectedApi = 'none';
    }

    if (['astro', 'nuxt', 'svelte', 'angular'].includes(selectedFront)) {
      if (selectedApi === 'trpc') selectedApi = 'orpc';
      if (selectedAuth === 'clerk') selectedAuth = 'better-auth';
    }

    if (selectedDb === 'none') {
      if (selectedOrm !== 'none') selectedOrm = 'none';
    } else if (selectedDb === 'mongodb') {
      if (selectedOrm !== 'mongoose' && selectedOrm !== 'prisma') {
        selectedOrm = 'mongoose';
      }
    } else if (selectedOrm === 'mongoose' || selectedOrm === 'none') {
      selectedOrm = 'drizzle';
    }

    if (selectedAuth === 'none') {
      if (selectedPayments !== 'none') selectedPayments = 'none';
    } else if (selectedPayments === 'polar' && selectedAuth !== 'better-auth') {
      selectedPayments = 'none';
    }

    if (selectedFront === 'none' && selectedTools.split(',').includes('shadcn')) {
      const remaining = selectedTools.split(',').filter(t => t !== 'shadcn');
      selectedTools = remaining.length > 0 ? remaining.join(',') : 'none';
    }

    if (selectedTesting === 'pytest' && selectedBack !== 'fastapi') {
      selectedTesting = 'none';
    }
    if (['playwright', 'jest', 'vitest', 'cypress'].includes(selectedTesting)) {
      const hasJsFrontend = selectedFront !== 'none' || (Boolean(selectedNativeFront) && selectedNativeFront !== 'none');
      const hasJsBackend = !['go', 'fastapi', 'spring', 'none'].includes(selectedBack);
      if (!hasJsFrontend && !hasJsBackend) {
        selectedTesting = 'none';
      }
    }
  });

  const infraShortLabels: Record<string, string> = {
    docker: 'Docker',
    ci: 'GitHub Actions',
    linter: 'Biome',
    turborepo: 'Turborepo'
  };

  const selectedTechOptions = $derived.by(() => {
    const list: Array<{ layerKey: string; id: string; name: string; iconComponent: any; removable: boolean }> = [];
    const layers = getLayers(lang);
    const infraOptions = getInfrastructureOptions(lang);

    const singleLayers = [
      { key: 'frontend', id: selectedFront },
      { key: 'native_frontend', id: selectedNativeFront },
      { key: 'backend', id: selectedBack },
      { key: 'orm', id: selectedOrm },
      { key: 'api', id: selectedApi },
      { key: 'auth', id: selectedAuth },
      { key: 'db', id: selectedDb },
      { key: 'package_manager', id: selectedPackageManager },
      { key: 'payments', id: selectedPayments },
      { key: 'email', id: selectedEmail },
      { key: 'testing', id: selectedTesting }
    ];

    for (const item of singleLayers) {
      const layer = layers.find(l => l.key === item.key);
      const option = layer?.options.find(o => o.id === item.id);
      if (option && !option.isNone) {
        list.push({
          layerKey: item.key,
          id: option.id,
          name: option.name,
          iconComponent: option.iconComponent,
          removable: true
        });
      }
    }

    const toolsLayer = layers.find(l => l.key === 'tools');
    if (toolsLayer && selectedTools && selectedTools !== 'none') {
      const toolIds = selectedTools.split(',').filter(Boolean);
      for (const toolId of toolIds) {
        const option = toolsLayer.options.find(o => o.id === toolId);
        if (option && !option.isNone) {
          list.push({
            layerKey: 'tools',
            id: option.id,
            name: option.name,
            iconComponent: option.iconComponent,
            removable: true
          });
        }
      }
    }

    const infraList = [
      { id: 'docker', active: withDocker, removable: true },
      { id: 'ci', active: withCi, removable: true },
      { id: 'linter', active: withLinter, removable: true },
      { id: 'turborepo', active: withTurborepo, removable: false }
    ];

    for (const item of infraList) {
      if (item.active) {
        const opt = infraOptions.find(o => o.id === item.id);
        if (opt) {
          list.push({
            layerKey: item.id,
            id: opt.id,
            name: infraShortLabels[item.id] ?? opt.title,
            iconComponent: opt.iconComponent,
            removable: item.removable
          });
        }
      }
    }

    return list;
  });

  function removeTech(layerKey: string, id?: string) {
    if (layerKey === 'frontend') selectedFront = 'none';
    else if (layerKey === 'native_frontend') selectedNativeFront = 'none';
    else if (layerKey === 'backend') selectedBack = 'none';
    else if (layerKey === 'orm') selectedOrm = 'none';
    else if (layerKey === 'api') selectedApi = 'none';
    else if (layerKey === 'auth') selectedAuth = 'none';
    else if (layerKey === 'db') selectedDb = 'none';
    else if (layerKey === 'package_manager') selectedPackageManager = 'none';
    else if (layerKey === 'tools') {
      if (id) {
        const tools = selectedTools.split(',').filter(t => t && t !== id);
        selectedTools = tools.length > 0 ? tools.join(',') : 'none';
      } else {
        selectedTools = 'none';
      }
    }
    else if (layerKey === 'payments') selectedPayments = 'none';
    else if (layerKey === 'email') selectedEmail = 'none';
    else if (layerKey === 'testing') {
      selectedTesting = 'none';
      withTesting = false;
    }
    else if (layerKey === 'docker') withDocker = false;
    else if (layerKey === 'ci') withCi = false;
    else if (layerKey === 'linter') withLinter = false;
  }

  const generatedCommand = $derived(
    generateCliCommand({
      projectName,
      selectedCommandType,
      selectedPackageManager,
      selectedFront,
      selectedNativeFront,
      selectedBack,
      selectedApi,
      selectedDb,
      selectedOrm,
      selectedAuth,
      selectedTools,
      selectedPayments,
      selectedEmail,
      selectedTesting,
      withDocker,
      withCi
    })
  );

  const structurePreview = $derived(
    generateStructurePreview({
      projectName,
      withTurborepo,
      selectedPackageManager,
      withDocker,
      withCi,
      withLinter,
      withTesting,
      selectedTesting,
      selectedFront,
      selectedNativeFront,
      selectedBack,
      selectedDb,
      selectedOrm,
      selectedAuth,
      selectedTools,
      selectedPayments,
      selectedEmail
    })
  );

  const pageHeading = $derived(
    lang === 'en'
      ? {
          title: 'Visual Stack Builder',
          subtitle: 'Assemble your monorepo architecture, inspect generated directories, and copy the exact Koko CLI command.'
        }
      : {
          title: 'Constructor de Stack',
          subtitle: 'Configura cada capa de tu monorepo, inspecciona la estructura generada y copia el comando exacto de Koko.'
        }
  );
</script>

<div class="w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-2 font-sans builder-container relative z-10">
  <!-- Compact Workbench Header -->
  <div class="mb-6 pb-5 border-b border-border-subtle">
    <h1 class="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] text-text-main m-0 leading-tight">
      {pageHeading.title}
    </h1>
    <p class="text-sm text-text-muted mt-1.5 mb-0 max-w-xl leading-relaxed">
      {pageHeading.subtitle}
    </p>
  </div>

  <!-- 65 / 35 Workbench Split -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
    <!-- LEFT: ARCHITECTURE CONTROLS (8 cols) -->
    <div class="lg:col-span-8 min-w-0">
      <VisualControls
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
        bind:activeTab
        bind:activePresetId
        {lang}
      />
    </div>

    <!-- RIGHT: UNIFIED STICKY INSPECTOR & CLI DOCK (4 cols) -->
    <aside class="lg:col-span-4 min-w-0 lg:sticky lg:top-[5.5rem] lg:self-start">
      <VisualPreview
        bind:projectName
        {generatedCommand}
        {structurePreview}
        selectedTechs={selectedTechOptions}
        onremove={removeTech}
        bind:selectedPackageManager={selectedPackageManager}
        bind:selectedCommandType={selectedCommandType}
        {lang}
      />
    </aside>
  </div>
</div>
