<script lang="ts">
  import {
    FolderCode,
    MonitorSmartphone,
    Server,
    Database,
    Fingerprint,
    Rocket
  } from '@lucide/svelte';
  import { getLayers, getInfrastructureOptions } from '@/data/builder.data';
  import type { Layer } from '@/types/builder.types';
  import TechCard from '@/components/builder/TechCard.svelte';
  import ExtraCard from '@/components/builder/ExtraCard.svelte';
  import {
    isOptionDisabled as checkOptionDisabled,
    getDisabledReason as checkDisabledReason,
    FULLSTACK_FRONTENDS,
    type BuilderStackState
  } from '@/lib/builderConstraints';
  import ManualConfigViewModeSwitcher from '@/components/builder/manual/ManualConfigViewModeSwitcher.svelte';
  import ManualConfigStepNav, { type StepItem } from '@/components/builder/manual/ManualConfigStepNav.svelte';
  import ManualConfigStepControls from '@/components/builder/manual/ManualConfigStepControls.svelte';

  let {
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
    projectName?: string;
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

  let viewMode = $state<'expanded' | 'stepper'>('expanded');
  let activeStep = $state(0);
  let activeSectionId = $state('project');
  let stepperRoot: HTMLDivElement | null = $state(null);
  let jumpStripEl: HTMLDivElement | null = $state(null);
  let ignoreScrollSpyUntil = 0;

  $effect(() => {
    if (viewMode !== 'expanded' || typeof window === 'undefined') return;

    const sectionIds = ['project', 'frontend', 'backend', 'data', 'services', 'devops'];
    let rafId: number | null = null;

    const updateActiveSectionFromScroll = () => {
      rafId = null;
      if (Date.now() < ignoreScrollSpyUntil) return;

      const headerThreshold = window.innerWidth >= 768 ? 168 : 150;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

      if (nearBottom) {
        const lastEl = document.getElementById(`blueprint-${sectionIds[sectionIds.length - 1]}`);
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight) {
          if (activeSectionId !== 'devops') {
            activeSectionId = 'devops';
          }
          return;
        }
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(`blueprint-${id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headerThreshold) {
          current = id;
        }
      }

      if (current !== activeSectionId) {
        activeSectionId = current;
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSectionFromScroll);
    };

    updateActiveSectionFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  });

  $effect(() => {
    if (viewMode !== 'expanded' || !jumpStripEl) return;
    const activeChip = jumpStripEl.querySelector(`[data-jump-id="${activeSectionId}"]`) as HTMLElement | null;
    if (activeChip) {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  });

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

  function isOptionDisabled(layerKey: string, optionId: string): boolean {
    return checkOptionDisabled(layerKey, optionId, stackState);
  }

  function getDisabledReason(layerKey: string, optionId: string): string {
    return checkDisabledReason(layerKey, optionId, stackState, lang);
  }

  function isToolActive(optionId: string): boolean {
    if (optionId === 'none') return !selectedTools || selectedTools === 'none';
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

  function getSelectedId(layerKey: string): string {
    switch (layerKey) {
      case 'frontend': return selectedFront;
      case 'native_frontend': return selectedNativeFront;
      case 'backend': return selectedBack;
      case 'orm': return selectedOrm;
      case 'api': return selectedApi;
      case 'package_manager': return selectedPackageManager;
      case 'tools': return selectedTools;
      case 'payments': return selectedPayments;
      case 'db': return selectedDb;
      case 'auth': return selectedAuth;
      case 'email': return selectedEmail;
      case 'testing': return selectedTesting;
      default: return '';
    }
  }

  function setSelectedId(layerKey: string, optionId: string) {
    if (layerKey === 'tools') {
      toggleTool(optionId);
      return;
    }
    switch (layerKey) {
      case 'frontend':
        selectedFront = selectedFront === optionId ? 'none' : optionId;
        break;
      case 'native_frontend':
        selectedNativeFront = selectedNativeFront === optionId ? 'none' : optionId;
        break;
      case 'backend':
        selectedBack = selectedBack === optionId ? 'none' : optionId;
        if (selectedBack === 'self' && !FULLSTACK_FRONTENDS.includes(selectedFront)) {
          selectedFront = 'next';
        }
        break;
      case 'orm':
        selectedOrm = selectedOrm === optionId ? 'none' : optionId;
        break;
      case 'api':
        selectedApi = selectedApi === optionId ? 'none' : optionId;
        break;
      case 'package_manager':
        selectedPackageManager = selectedPackageManager === optionId ? 'none' : optionId;
        break;
      case 'payments':
        selectedPayments = selectedPayments === optionId ? 'none' : optionId;
        break;
      case 'db':
        selectedDb = selectedDb === optionId ? 'none' : optionId;
        break;
      case 'auth':
        selectedAuth = selectedAuth === optionId ? 'none' : optionId;
        break;
      case 'email':
        selectedEmail = selectedEmail === optionId ? 'none' : optionId;
        break;
      case 'testing':
        selectedTesting = selectedTesting === optionId ? 'none' : optionId;
        break;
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
    if (bindingKey === 'withTurborepo') return;
    if (bindingKey === 'withDocker') withDocker = !withDocker;
    else if (bindingKey === 'withCi') withCi = !withCi;
    else if (bindingKey === 'withLinter') withLinter = !withLinter;
    else if (bindingKey === 'withTesting') withTesting = !withTesting;
  }

  const currentLayers = $derived(getLayers(lang));
  const currentInfraOptions = $derived(getInfrastructureOptions(lang));
  const layersMap = $derived(new Map(currentLayers.map(l => [l.key, l])));

  function optionDisplayName(layerKey: string, id: string): string | null {
    if (!id || id === 'none') return null;
    const layer = layersMap.get(layerKey);
    const opt = layer?.options.find(o => o.id === id);
    return opt && !opt.isNone ? opt.name : null;
  }

  function joinSummary(parts: Array<string | null>, fallback: string): string {
    const clean = parts.filter((p): p is string => Boolean(p));
    return clean.length > 0 ? clean.join(' · ') : fallback;
  }

  const toolsSummaryList = $derived(
    selectedTools && selectedTools !== 'none'
      ? selectedTools.split(',').map((id: string) => optionDisplayName('tools', id)).filter(Boolean)
      : []
  );

  const steps: StepItem[] = $derived.by(() => {
    const isEs = lang === 'es';
    const noneLabel = isEs ? 'Ninguno' : 'None';

    const devopsParts: string[] = [];
    const testingName = optionDisplayName('testing', selectedTesting);
    if (testingName) devopsParts.push(testingName);
    if (withDocker) devopsParts.push('Docker');
    if (withCi) devopsParts.push('CI');
    if (withLinter) devopsParts.push('Biome');

    return [
      {
        id: 'project',
        num: '01',
        title: isEs ? 'Proyecto y gestor' : 'Project & manager',
        summary: joinSummary([optionDisplayName('package_manager', selectedPackageManager), 'Turborepo'], 'Turborepo'),
        icon: FolderCode
      },
      {
        id: 'frontend',
        num: '02',
        title: isEs ? 'Frontend y UI' : 'Frontend & UI',
        summary: joinSummary(
          [
            optionDisplayName('frontend', selectedFront),
            optionDisplayName('native_frontend', selectedNativeFront),
            ...(toolsSummaryList as string[])
          ],
          noneLabel
        ),
        icon: MonitorSmartphone
      },
      {
        id: 'backend',
        num: '03',
        title: isEs ? 'Backend y API' : 'Backend & API',
        summary: joinSummary([optionDisplayName('backend', selectedBack), optionDisplayName('api', selectedApi)], noneLabel),
        icon: Server
      },
      {
        id: 'data',
        num: '04',
        title: isEs ? 'Persistencia' : 'Data & ORM',
        summary: joinSummary([optionDisplayName('db', selectedDb), optionDisplayName('orm', selectedOrm)], noneLabel),
        icon: Database
      },
      {
        id: 'services',
        num: '05',
        title: isEs ? 'Servicios' : 'Services',
        summary: joinSummary(
          [
            optionDisplayName('auth', selectedAuth),
            optionDisplayName('payments', selectedPayments),
            optionDisplayName('email', selectedEmail)
          ],
          noneLabel
        ),
        icon: Fingerprint
      },
      {
        id: 'devops',
        num: '06',
        title: isEs ? 'Calidad y DevOps' : 'Quality & DevOps',
        summary: joinSummary(devopsParts, noneLabel),
        icon: Rocket
      }
    ];
  });

  const sectionLayerKeys: Record<string, string[]> = {
    project: ['package_manager'],
    frontend: ['frontend', 'native_frontend', 'tools'],
    backend: ['backend', 'api'],
    data: ['db', 'orm'],
    services: ['auth', 'payments', 'email'],
    devops: ['testing']
  };

  function jumpToSection(id: string) {
    activeSectionId = id;
    ignoreScrollSpyUntil = Date.now() + 700;
    if (typeof window === 'undefined') return;
    const target = document.getElementById(`blueprint-${id}`);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth >= 768 ? 148 : 128);
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  function changeStep(idx: number) {
    activeStep = idx;
    if (typeof window !== 'undefined' && stepperRoot) {
      const topOffset = stepperRoot.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  }
</script>

{#snippet renderLayerBlock(layer: Layer)}
  <div class="space-y-2.5">
    <div class="flex items-center justify-between gap-2">
      <h4 class="text-[13px] font-medium text-text-muted m-0">{layer.label}</h4>
      {#if layer.key === 'tools'}
        <span class="text-xs font-mono text-text-muted">
          {lang === 'en' ? 'Multi-select' : 'Selección múltiple'}
        </span>
      {/if}
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {#each layer.options as opt (layer.key + '-' + opt.id)}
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
          layerKey={layer.key}
          {lang}
          onclick={() => !isDisabled && setSelectedId(layer.key, opt.id)}
        />
      {/each}
    </div>
  </div>
{/snippet}

{#snippet renderSectionBody(sectionId: string)}
  <div class="space-y-6">
    {#each sectionLayerKeys[sectionId] || [] as layerKey (layerKey)}
      {@const layer = layersMap.get(layerKey)}
      {#if layer}
        {@render renderLayerBlock(layer)}
      {/if}
    {/each}

    {#if sectionId === 'project'}
      {@const turboOpt = currentInfraOptions.find(o => o.id === 'turborepo')}
      {#if turboOpt}
        <div class="space-y-2.5">
          <h4 class="text-[13px] font-medium text-text-muted m-0">
            {lang === 'en' ? 'Workspace structure' : 'Estructura de monorepo'}
          </h4>
          <ExtraCard
            title={turboOpt.title}
            description={turboOpt.description}
            iconComponent={turboOpt.iconComponent}
            isActive={true}
            isLocked={true}
            {lang}
            onclick={() => {}}
          />
        </div>
      {/if}
    {/if}

    {#if sectionId === 'devops'}
      <div class="space-y-2.5">
        <h4 class="text-[13px] font-medium text-text-muted m-0">
          {lang === 'en' ? 'Infrastructure & automation' : 'Infraestructura y automatización'}
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {#each currentInfraOptions.filter(o => o.id !== 'turborepo') as option (option.id)}
            <ExtraCard
              title={option.title}
              description={option.description}
              iconComponent={option.iconComponent}
              lucideIcon={option.lucideIcon}
              isActive={isInfraActive(option.bindingKey)}
              isLocked={option.isLocked}
              {lang}
              onclick={() => toggleInfra(option.bindingKey)}
            />
          {/each}
        </div>
      </div>
    {/if}
  </div>
{/snippet}

<div class="space-y-5">
  <!-- Compact Mode Header -->
  <div class="flex flex-wrap items-center justify-between gap-3">
    <p class="text-[13px] text-text-muted m-0">
      {viewMode === 'expanded'
        ? (lang === 'en' ? 'All stack layers in a single view. Incompatible choices lock automatically.' : 'Todas las capas en una vista. Las opciones incompatibles se bloquean automáticamente.')
        : (lang === 'en' ? 'Guided configuration across 6 architecture domains.' : 'Configuración guiada en 6 dominios de arquitectura.')}
    </p>
    <ManualConfigViewModeSwitcher {viewMode} {lang} onModeChange={(mode) => viewMode = mode} />
  </div>

  {#if viewMode === 'expanded'}
    <!-- FULL BLUEPRINT LAYOUT (DEFAULT) -->
    <div class="relative">
      <!-- Sticky Quick Category Jump Strip (100% opaque shield beneath solid header) -->
      <nav
        aria-label={lang === 'en' ? 'Jump to layer' : 'Ir a sección'}
        class="sticky top-16 md:top-20 z-20 -mx-2 px-2 py-3 bg-bg-base border-b border-border-subtle mb-6"
      >
        <div bind:this={jumpStripEl} data-lenis-prevent class="flex items-center gap-1.5 overflow-x-auto jump-strip">
          {#each steps as sec (sec.id)}
            {@const isCurrent = activeSectionId === sec.id}
            <button
              type="button"
              data-jump-id={sec.id}
              onclick={() => jumpToSection(sec.id)}
              aria-current={isCurrent ? 'location' : undefined}
              class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer shrink-0 border
                transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]
                {isCurrent
                  ? 'bg-brand-primary/[0.08] border-brand-primary/50 text-text-main'
                  : 'bg-bg-surface border-border-subtle text-text-muted hover:text-text-main hover:bg-bg-surface-muted'}"
            >
              <span class="font-mono text-[11px] {isCurrent ? 'text-brand-primary font-semibold' : 'text-text-muted'}">{sec.num}</span>
              <span>{sec.title}</span>
            </button>
          {/each}
        </div>
      </nav>

      <!-- All 6 Architectural Sections -->
      <div class="space-y-10">
        {#each steps as section, idx (section.id)}
          {@const SectionIcon = section.icon}
          <section
            id="blueprint-{section.id}"
            class="scroll-mt-36 {idx > 0 ? 'pt-8 border-t border-border-subtle' : ''}"
          >
            <header class="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <div class="flex items-center gap-2.5">
                <span class="font-mono text-xs text-text-muted tabular-nums">{section.num}</span>
                <SectionIcon size={16} strokeWidth={1.75} class="text-brand-primary shrink-0" aria-hidden="true" />
                <h3 class="text-base font-medium text-text-main m-0">{section.title}</h3>
              </div>
              <span class="text-xs font-mono text-text-muted">
                {section.summary}
              </span>
            </header>

            {@render renderSectionBody(section.id)}
          </section>
        {/each}
      </div>
    </div>
  {:else}
    <!-- STEPPER ALTERNATIVE LAYOUT -->
    <div
      bind:this={stepperRoot}
      class="rounded-2xl border border-border-subtle bg-bg-surface/35 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start scroll-mt-24"
    >
      <ManualConfigStepNav {steps} {activeStep} {lang} onSelectStep={changeStep} />

      <div class="md:col-span-8 flex flex-col justify-between min-h-[420px]">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle select-none">
            <h2 class="text-base font-medium text-text-main flex items-center gap-2 m-0">
              <span class="text-xs font-mono tabular-nums px-2 py-0.5 bg-bg-base border border-border-subtle text-brand-primary rounded-md">
                {steps[activeStep].num} / 06
              </span>
              <span>{steps[activeStep].title}</span>
            </h2>
            <span class="text-xs font-mono text-text-muted">
              {steps[activeStep].summary}
            </span>
          </div>

          {@render renderSectionBody(steps[activeStep].id)}
        </div>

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
  {/if}
</div>

<style>
  .jump-strip {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .jump-strip::-webkit-scrollbar {
    display: none;
  }
</style>
