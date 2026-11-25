<script lang="ts">
  import { ArrowRight, Check } from '@lucide/svelte';
  import { getLayers } from '@/data/builder.data';
  import type { KokoTemplate, KokoTemplateConfig } from '@/types/builder.types';

  let {
    templates,
    activePresetId = null,
    lang = 'es',
    onapply
  } = $props<{
    templates: KokoTemplate[];
    activePresetId?: string | null;
    lang: string;
    onapply: (config: KokoTemplateConfig, template?: KokoTemplate) => void;
  }>();

  const optionLabels = $derived.by(() => {
    const map = new Map<string, string>();
    for (const layer of getLayers(lang)) {
      for (const opt of layer.options) {
        if (!opt.isNone) {
          map.set(`${layer.key}:${opt.id}`, opt.name);
        }
      }
    }
    return map;
  });

  function resolveLabel(layerKey: string, id?: string): string | null {
    if (!id || id === 'none') return null;
    return optionLabels.get(`${layerKey}:${id}`) ?? id;
  }

  function getTemplateBadges(config: KokoTemplateConfig): string[] {
    const badges: string[] = [];
    const candidates: Array<[string, string | undefined]> = [
      ['frontend', config.selectedFront],
      ['native_frontend', config.selectedNativeFront],
      ['backend', config.selectedBack === 'self' ? undefined : config.selectedBack],
      ['db', config.selectedDb],
      ['orm', config.selectedOrm],
      ['auth', config.selectedAuth],
      ['payments', config.selectedPayments],
      ['email', config.selectedEmail]
    ];

    for (const [layerKey, id] of candidates) {
      const label = resolveLabel(layerKey, id);
      if (label && !badges.includes(label)) {
        badges.push(label);
      }
    }

    if (config.withDocker) badges.push('Docker');
    return badges;
  }

  const t = $derived(
    lang === 'en'
      ? {
          title: 'Starter Recipes',
          subtitle: 'Validated stack combinations ready to load into the workbench and customize.',
          useRecipe: 'Apply recipe',
          applied: 'Loaded'
        }
      : {
          title: 'Recetas iniciales',
          subtitle: 'Combinaciones validadas listas para cargar en el configurador y ajustar por capa.',
          useRecipe: 'Cargar receta',
          applied: 'Cargada'
        }
  );
</script>

<div id="recipes-section" class="space-y-6 scroll-mt-28">
  <div class="pb-4 border-b border-border-subtle">
    <h2 class="text-base sm:text-lg font-medium text-text-main leading-tight">{t.title}</h2>
    <p class="text-[13px] text-text-muted mt-1 leading-relaxed max-w-xl">{t.subtitle}</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    {#each templates as template, idx (template.id)}
      {@const isSelected = activePresetId === template.id}
      {@const isOrphanWide = templates.length % 2 === 1 && idx === templates.length - 1}
      {@const badges = getTemplateBadges(template.config)}
      <button
        id={"recipe-" + template.id}
        type="button"
        onclick={() => onapply(template.config, template)}
        class="scroll-mt-28 flex flex-col justify-between items-start gap-4 p-5 rounded-xl border text-left w-full group select-none
          transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
          active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 cursor-pointer
          {isOrphanWide ? 'md:col-span-2' : ''}
          {isSelected
            ? 'bg-brand-primary/[0.06] border-brand-primary'
            : 'bg-bg-surface border-border-subtle hover:bg-bg-surface-muted hover:border-border-elevated'}"
      >
        <div class="space-y-3.5 w-full">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              {#if template.icon}
                <div class="w-10 h-10 flex items-center justify-center rounded-lg bg-bg-base border border-border-subtle shrink-0 p-1.5">
                  {#if typeof template.icon === 'string'}
                    <img src={template.icon} class="w-full h-full object-contain" alt="" />
                  {:else}
                    {@const Icon = template.icon}
                    <Icon width="100%" height="100%" />
                  {/if}
                </div>
              {/if}
              <div class="min-w-0">
                <span class="block text-sm sm:text-[15px] font-medium text-text-main leading-snug">
                  {lang === 'es' ? template.nameEs : template.nameEn}
                </span>
                <span class="block text-xs font-mono text-text-muted mt-0.5">
                  --preset {template.id}
                </span>
              </div>
            </div>

            {#if isSelected}
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-primary text-white text-xs font-medium shrink-0">
                <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                {t.applied}
              </span>
            {/if}
          </div>

          <p class="text-[13px] text-text-muted leading-relaxed m-0">
            {lang === 'es' ? template.descEs : template.descEn}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 w-full pt-3 border-t border-border-subtle">
          <div class="flex flex-wrap gap-1.5">
            {#each badges as badge}
              <span class="text-xs font-mono text-text-muted bg-bg-base border border-border-subtle px-2 py-0.5 rounded-md">
                {badge}
              </span>
            {/each}
          </div>

          <span class="inline-flex items-center gap-1.5 text-xs font-medium shrink-0 transition-colors
            {isSelected ? 'text-brand-primary' : 'text-text-muted group-hover:text-brand-primary'}">
            <span>{t.useRecipe}</span>
            <ArrowRight size={13} strokeWidth={1.75} class="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    {/each}
  </div>
</div>
