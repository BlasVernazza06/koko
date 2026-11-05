<script lang="ts">
  import { fade } from 'svelte/transition';
  import { 
    Settings, 
    FolderCode, 
    MonitorSmartphone, 
    Server, 
    Database, 
    Fingerprint, 
    Rocket
  } from '@lucide/svelte';
  import { getLayers, getInfrastructureOptions } from '@/data/builder.data';
  import TechCard from '@/components/builder/TechCard.svelte';
  import ExtraCard from '@/components/builder/ExtraCard.svelte';
  import { 
    isOptionDisabled as checkOptionDisabled, 
    getDisabledReason as checkDisabledReason, 
    FULLSTACK_FRONTENDS,
    type BuilderStackState 
  } from '@/lib/builderConstraints';
  import ManualConfigViewModeSwitcher from '@/components/builder/manual/ManualConfigViewModeSwitcher.svelte';
  import ManualConfigStepNav from '@/components/builder/manual/ManualConfigStepNav.svelte';
  import ManualConfigStepControls from '@/components/builder/manual/ManualConfigStepControls.svelte';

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
    lang: string;
  }>();

  // Multi-selection helper for tools
  function isToolActive(optionId: string): boolean {
    if (optionId === 'none') {
      return !selectedTools || selectedTools === 'none';
    }
    const tools = selectedTools === 'none' || !selectedTools ? [] : selectedTools.split(',').filter(Boolean);
    return tools.includes(optionId);
  }

  function toggleTool(optionId: string) {
    if (optionId === 'none') {
      selectedTools = 'none';
      return;
    }
    const tools = selectedTools === 'none' || !selectedTools ? [] : selectedTools.split(',').filter(Boolean);
    if (tools.includes(optionId)) {
      const remaining = tools.filter((t: string) => t !== optionId);
      selectedTools = remaining.length > 0 ? remaining.join(',') : 'none';
    } else {
      selectedTools = [...tools, optionId].join(',');
    }
  }

  const stackState: BuilderStackState = $derived({
    selectedFront,
    selectedNativeFront,
    selectedBack,
    selectedOrm,
    selectedApi,
    selectedPackageManager,
    selectedTools,
    selectedPayments,
    selectedDb,
    selectedAuth,
    selectedEmail,
    selectedTesting
  });

  // Constraints helper delegates to modular domain engine
  function isOptionDisabled(layerKey: string, optionId: string): boolean {
    return checkOptionDisabled(layerKey, optionId, stackState);
  }

  function getDisabledReason(layerKey: string, optionId: string): string {
    return checkDisabledReason(layerKey, optionId, stackState, lang);
  }

  function getSelectedId(layerKey: string): string {
    if (layerKey === 'frontend') return selectedFront;
    if (layerKey === 'native_frontend') return selectedNativeFront;
    if (layerKey === 'backend') return selectedBack;
    if (layerKey === 'orm') return selectedOrm;
    if (layerKey === 'api') return selectedApi;
    if (layerKey === 'package_manager') return selectedPackageManager;
    if (layerKey === 'tools') return selectedTools;
    if (layerKey === 'payments') return selectedPayments;
    if (layerKey === 'db') return selectedDb;
    if (layerKey === 'auth') return selectedAuth;
    if (layerKey === 'email') return selectedEmail;
    if (layerKey === 'testing') return selectedTesting;
    return '';
  }

  function setSelectedId(layerKey: string, optionId: string) {
    const FULLSTACK_FRONTENDS = ['next', 'tanstack-start', 'nuxt', 'svelte', 'astro'];
    if (layerKey === 'frontend') {
      selectedFront = selectedFront === optionId ? 'none' : optionId;
    } else if (layerKey === 'native_frontend') {
      selectedNativeFront = selectedNativeFront === optionId ? 'none' : optionId;
    } else if (layerKey === 'backend') {
      selectedBack = selectedBack === optionId ? 'none' : optionId;
      if (selectedBack === 'self' && !FULLSTACK_FRONTENDS.includes(selectedFront)) {
        selectedFront = 'next';
      }
    } else if (layerKey === 'orm') {
      selectedOrm = selectedOrm === optionId ? 'none' : optionId;
    } else if (layerKey === 'api') {
      selectedApi = selectedApi === optionId ? 'none' : optionId;
    } else if (layerKey === 'package_manager') {
      selectedPackageManager = selectedPackageManager === optionId ? 'none' : optionId;
    } else if (layerKey === 'tools') {
      toggleTool(optionId);
    } else if (layerKey === 'payments') {
      selectedPayments = selectedPayments === optionId ? 'none' : optionId;
    } else if (layerKey === 'db') {
      selectedDb = selectedDb === optionId ? 'none' : optionId;
    } else if (layerKey === 'auth') {
      selectedAuth = selectedAuth === optionId ? 'none' : optionId;
    } else if (layerKey === 'email') {
      selectedEmail = selectedEmail === optionId ? 'none' : optionId;
    } else if (layerKey === 'testing') {
      selectedTesting = selectedTesting === optionId ? 'none' : optionId;
    }
  }

  function isInfraActive(bindingKey: string): boolean {
    if (bindingKey === 'withDocker') return withDocker;
    if (bindingKey === 'withCi') return withCi;
    if (bindingKey === 'withLinter') return withLinter;
    if (bindingKey === 'withTesting') return withTesting;
    if (bindingKey === 'withTurborepo') return true;
    return false;
  }

  function toggleInfra(bindingKey: string) {
    if (bindingKey === 'withTurborepo') return; // Always active
    if (bindingKey === 'withDocker') withDocker = !withDocker;
    else if (bindingKey === 'withCi') withCi = !withCi;
    else if (bindingKey === 'withLinter') withLinter = !withLinter;
    else if (bindingKey === 'withTesting') withTesting = !withTesting;
  }

  let stepperRoot: HTMLDivElement | null = $state(null);

  function changeStep(idx: number) {
    activeStep = idx;
    if (typeof window !== 'undefined') {
      const builderElement = document.querySelector('.builder-container') || stepperRoot;
      if (builderElement) {
        const topOffset = builderElement.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
      }
    }
  }

  // View state variables
  let viewMode = $state<'stepper' | 'expanded'>('stepper');
  let activeStep = $state(0);

  const steps = $derived([
    {
      id: 'project',
      title: lang === 'es' ? 'Proyecto' : 'Project',
      desc: lang === 'es' ? 'Información básica' : 'Basic setup & monorepo',
      icon: FolderCode
    },
    {
      id: 'frontend',
      title: lang === 'es' ? 'Frontend' : 'Frontend',
      desc: lang === 'es' ? 'Web, Móvil y UI' : 'Web, Mobile & UI',
      icon: MonitorSmartphone
    },
    {
      id: 'backend',
      title: lang === 'es' ? 'Backend' : 'Backend',
      desc: lang === 'es' ? 'Motor y APIs' : 'Engine & API protocol',
      icon: Server
    },
    {
      id: 'data',
      title: lang === 'es' ? 'Persistencia' : 'Data',
      desc: lang === 'es' ? 'Base de datos y ORM' : 'Database & ORM',
      icon: Database
    },
    {
      id: 'services',
      title: lang === 'es' ? 'Servicios' : 'Services',
      desc: lang === 'es' ? 'Auth, Pagos y Email' : 'Auth, Payments & Email',
      icon: Fingerprint
    },
    {
      id: 'devops',
      title: lang === 'es' ? 'Calidad y DevOps' : 'DevOps & Quality',
      desc: lang === 'es' ? 'Contenedores y CI' : 'Containers, testing & linting',
      icon: Rocket
    }
  ]);

  // Derived reactive layer lookups for maximum reactivity & zero redundant array allocations
  const currentLayers = $derived(getLayers(lang));
  const currentInfraOptions = $derived(getInfrastructureOptions(lang));
  const layersMap = $derived(new Map(currentLayers.map(l => [l.key, l])));

  const pmLayer = $derived(layersMap.get('package_manager'));
  const feLayer = $derived(layersMap.get('frontend'));
  const mobLayer = $derived(layersMap.get('native_frontend'));
  const toolsLayer = $derived(layersMap.get('tools'));
  const beLayer = $derived(layersMap.get('backend'));
  const apiLayer = $derived(layersMap.get('api'));
  const dbLayer = $derived(layersMap.get('db'));
  const ormLayer = $derived(layersMap.get('orm'));
  const authLayer = $derived(layersMap.get('auth'));
  const payLayer = $derived(layersMap.get('payments'));
  const emailLayer = $derived(layersMap.get('email'));
  const testingLayer = $derived(layersMap.get('testing'));
  const turboOpt = $derived(currentInfraOptions.find(o => o.id === 'turborepo'));

  const translations = {
    es: {
      projectNameLabel: 'Nombre del Proyecto',
      extrasLabel: 'Infraestructura y Calidad de Código',
      none: 'Ninguno'
    },
    en: {
      projectNameLabel: 'Project Name',
      extrasLabel: 'Infrastructure & Code Quality',
      none: 'None'
    }
  };

  const t = $derived(lang === 'en' ? translations.en : translations.es);
</script>

<div class="space-y-6">
  <!-- View Mode Switcher -->
  <ManualConfigViewModeSwitcher {viewMode} {lang} onModeChange={(mode) => viewMode = mode} />

  {#if viewMode === 'stepper'}
    <!-- STEPPER LAYOUT -->
    <div bind:this={stepperRoot} in:fade={{ duration: 120 }} class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start scroll-mt-24">
      <!-- Steps Navigation Sidebar (Sticky to accompany scroll) -->
      <ManualConfigStepNav {steps} {activeStep} {lang} onSelectStep={changeStep} />

      <!-- Current Step Panel -->
      <div class="md:col-span-8 flex flex-col justify-between min-h-[460px]">
        <div class="space-y-4">
          <!-- Step Header -->
          <div class="pb-3 border-b border-border-subtle/40 select-none">
            <h2 class="text-base sm:text-lg font-bold text-text-main flex items-center gap-2">
              <span class="text-[10px] font-bold font-mono px-2.5 py-0.5 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-md">
                {lang === 'es' ? 'PASO' : 'STEP'} {activeStep + 1} / 6
              </span>
              {steps[activeStep].title}
            </h2>
            <p class="text-xs text-text-muted mt-1.5 font-medium leading-relaxed">{steps[activeStep].desc}</p>
          </div>

          <!-- Options Container -->
          <div class="space-y-6">
            <!-- Step Fields -->
              {#if activeStep === 0}
                <!-- Step 1: Proyecto -->
                <div class="space-y-6" in:fade={{ duration: 100 }}>
                  <!-- Package Manager -->
                  {#if pmLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-secondary pl-2.5">{pmLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each pmLayer.options as opt}
                          {@const isActive = selectedPackageManager === opt.id}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            layerKey="package_manager"
                            onclick={() => selectedPackageManager = opt.id}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- Monorepo Option (Always active by default) -->
                  {#if turboOpt}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{lang === 'es' ? 'Monorepo' : 'Monorepo'}</span>
                      <ExtraCard
                        title={turboOpt.title}
                        description={turboOpt.description}
                        iconComponent={turboOpt.iconComponent}
                        isActive={true}
                        isLocked={true}
                        onclick={() => {}}
                      />
                    </div>
                  {/if}
                </div>

              {:else if activeStep === 1}
                <!-- Step 2: Frontend -->
                <div class="space-y-6" in:fade={{ duration: 100 }}>
                  <!-- Web Frontend -->
                  {#if feLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-secondary pl-2.5">{feLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each feLayer.options as opt}
                          {@const isActive = selectedFront === opt.id}
                          {@const isDisabled = isOptionDisabled('frontend', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('frontend', opt.id)}
                            layerKey="frontend"
                            onclick={() => !isDisabled && setSelectedId('frontend', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- Mobile Frontend -->
                  {#if mobLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{mobLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each mobLayer.options as opt}
                          {@const isActive = selectedNativeFront === opt.id}
                          {@const isDisabled = isOptionDisabled('native_frontend', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('native_frontend', opt.id)}
                            layerKey="native_frontend"
                            onclick={() => !isDisabled && setSelectedId('native_frontend', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- Tools (Multiselection enabled) -->
                  {#if toolsLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-secondary pl-2.5">{toolsLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each toolsLayer.options as opt}
                          {@const isActive = isToolActive(opt.id)}
                          {@const isDisabled = isOptionDisabled('tools', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('tools', opt.id)}
                            layerKey="tools"
                            onclick={() => !isDisabled && toggleTool(opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>

              {:else if activeStep === 2}
                <!-- Step 3: Backend & APIs -->
                <div class="space-y-6" in:fade={{ duration: 100 }}>
                  <!-- Backend Framework -->
                  {#if beLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{beLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each beLayer.options as opt}
                          {@const isActive = selectedBack === opt.id}
                          {@const isDisabled = isOptionDisabled('backend', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('backend', opt.id)}
                            layerKey="backend"
                            onclick={() => !isDisabled && setSelectedId('backend', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- API -->
                  {#if apiLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{apiLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each apiLayer.options as opt}
                          {@const isActive = selectedApi === opt.id}
                          {@const isDisabled = isOptionDisabled('api', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('api', opt.id)}
                            layerKey="api"
                            onclick={() => !isDisabled && setSelectedId('api', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>

              {:else if activeStep === 3}
                <!-- Step 4: Datos -->
                <div class="space-y-6" in:fade={{ duration: 100 }}>
                  <!-- Database -->
                  {#if dbLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{dbLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each dbLayer.options as opt}
                          {@const isActive = selectedDb === opt.id}
                          {@const isDisabled = isOptionDisabled('db', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('db', opt.id)}
                            layerKey="db"
                            onclick={() => !isDisabled && setSelectedId('db', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- ORM -->
                  {#if ormLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-secondary pl-2.5">{ormLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each ormLayer.options as opt}
                          {@const isActive = selectedOrm === opt.id}
                          {@const isDisabled = isOptionDisabled('orm', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('orm', opt.id)}
                            layerKey="orm"
                            onclick={() => !isDisabled && setSelectedId('orm', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>

              {:else if activeStep === 4}
                <!-- Step 5: Servicios -->
                <div class="space-y-6" in:fade={{ duration: 100 }}>
                  <!-- Auth -->
                  {#if authLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{authLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each authLayer.options as opt}
                          {@const isActive = selectedAuth === opt.id}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            layerKey="auth"
                            onclick={() => selectedAuth = opt.id}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- Payments -->
                  {#if payLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-secondary pl-2.5">{payLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each payLayer.options as opt}
                          {@const isActive = selectedPayments === opt.id}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            layerKey="payments"
                            onclick={() => selectedPayments = opt.id}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}

                  <!-- Email -->
                  {#if emailLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{emailLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each emailLayer.options as opt}
                          {@const isActive = selectedEmail === opt.id}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            hoverColor={opt.hoverColor}
                            activeColor={opt.activeColor}
                            layerKey="email"
                            onclick={() => selectedEmail = opt.id}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>

              {:else if activeStep === 5}
                <!-- Step 6: DevOps y Calidad -->
                <div class="space-y-4" in:fade={{ duration: 100 }}>
                  {#each currentInfraOptions as option (option.id)}
                    <!-- Skip turborepo since it is managed in step 1 -->
                    {#if option.id !== 'turborepo'}
                      <ExtraCard
                        title={option.title}
                        description={option.description}
                        iconComponent={option.iconComponent}
                        lucideIcon={option.lucideIcon}
                        isActive={isInfraActive(option.bindingKey)}
                        isLocked={option.isLocked}
                        onclick={() => toggleInfra(option.bindingKey)}
                      />
                    {/if}
                  {/each}

                  {#if testingLayer}
                    <div class="space-y-3">
                      <span class="block text-xs font-bold uppercase tracking-widest text-text-muted border-l-2 border-brand-primary pl-2.5">{testingLayer.label}</span>
                      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {#each testingLayer.options as opt}
                          {@const isActive = selectedTesting === opt.id}
                          {@const isDisabled = isOptionDisabled('testing', opt.id)}
                          <TechCard
                            name={opt.name}
                            desc={opt.desc}
                            iconComponent={opt.iconComponent}
                            default={opt.default}
                            {isActive}
                            {isDisabled}
                            disabledReason={getDisabledReason('testing', opt.id)}
                            hoverColor={opt.hoverColor}
                            activeColor={opt.activeColor}
                            layerKey="testing"
                            onclick={() => !isDisabled && setSelectedId('testing', opt.id)}
                          />
                        {/each}
                      </div>
                    </div>
                  {/if}
                </div>
              {/if}
            </div>
        </div>

        <!-- Stepper Navigation Controls -->
        <ManualConfigStepControls 
          {activeStep} 
          totalSteps={steps.length} 
          {lang} 
          onPrevious={() => changeStep(Math.max(0, activeStep - 1))} 
          onNext={() => changeStep(Math.min(steps.length - 1, activeStep + 1))} 
          onStepSelect={changeStep} 
        />
      </div>
    </div>
  {:else}
    <!-- EXPANDED/SCROLL LAYOUT -->
    <div in:fade={{ duration: 120 }} class="space-y-8">
      <!-- Technology Layers mapped dynamically (including email) -->
      {#each currentLayers as layer (layer.key)}
        {@const LayerIcon = layer.icon}
        <div class="rounded-2xl border border-border-subtle bg-bg-surface/30 p-6 shadow-sm space-y-6">
          <div class="flex items-center justify-between pb-3 border-b border-border-subtle/50 select-none">
            <div class="flex items-center gap-2.5">
              <LayerIcon size={18} class={layer.colorClass} aria-hidden="true" />
              <span class="text-sm font-bold uppercase tracking-widest text-text-main">{layer.label}</span>
            </div>
            <span class="text-xs {layer.colorClass} font-bold font-mono">{layer.step}</span>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {#each layer.options as opt (opt.id)}
              {@const isActive = layer.key === 'tools' ? isToolActive(opt.id) : getSelectedId(layer.key) === opt.id}
              {@const isDisabled = isOptionDisabled(layer.key, opt.id)}
              <TechCard
                name={opt.name}
                desc={opt.desc}
                iconComponent={opt.iconComponent}
                default={opt.default}
                {isActive}
                {isDisabled}
                disabledReason={getDisabledReason(layer.key, opt.id)}
                hoverColor={opt.hoverColor}
                activeColor={opt.activeColor}
                layerKey={layer.key}
                onclick={() => !isDisabled && (layer.key === 'tools' ? toggleTool(opt.id) : setSelectedId(layer.key, opt.id))}
              />
            {/each}
          </div>
        </div>
      {/each}

      <!-- Infrastructure / Quality Add-ons mapped dynamically -->
      <div class="rounded-2xl border border-border-subtle bg-bg-surface/30 p-6 shadow-sm space-y-6">
        <div class="flex items-center justify-between pb-3 border-b border-border-subtle/50 select-none">
          <div class="flex items-center gap-2.5">
            <Settings size={18} class="text-text-muted" aria-hidden="true" />
            <span class="text-sm font-bold uppercase tracking-widest text-text-main">{t.extrasLabel}</span>
          </div>
          <span class="text-xs text-text-muted font-bold font-mono">08 / QUALITY & DEV</span>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {#each currentInfraOptions as option (option.id)}
            <ExtraCard
              title={option.title}
              description={option.description}
              iconComponent={option.iconComponent}
              lucideIcon={option.lucideIcon}
              isActive={option.isLocked ? true : isInfraActive(option.bindingKey)}
              isLocked={option.isLocked}
              onclick={() => toggleInfra(option.bindingKey)}
            />
          {/each}
        </div>
      </div>
    </div>
  {/if}
</div>
