<script lang="ts">
  import { Check, AlertCircle } from '@lucide/svelte';

  let {
    name = '',
    desc = '',
    iconComponent = null,
    default: isDefault = false,
    isActive = false,
    isDisabled = false,
    disabledReason = '',
    layerKey = '',
    lang = 'es',
    onclick = () => {}
  } = $props<{
    name: string;
    desc: string;
    iconComponent?: any;
    default?: boolean;
    isActive?: boolean;
    isDisabled?: boolean;
    disabledReason?: string;
    layerKey: string;
    hoverColor?: string;
    activeColor?: string;
    lang?: string;
    onclick: () => void;
  }>();
</script>

<button
  type="button"
  onclick={onclick}
  disabled={isDisabled && !isActive}
  aria-pressed={isActive}
  data-layer={layerKey}
  class="option-card relative flex flex-col items-start justify-between gap-3 p-3.5 rounded-xl border text-left w-full h-full select-none
    transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60
    {isDisabled
      ? 'bg-bg-surface/40 border-border-subtle text-text-muted opacity-75 cursor-not-allowed'
      : isActive
        ? 'bg-brand-primary/[0.06] border-brand-primary text-text-main cursor-pointer active:scale-[0.985]'
        : 'bg-bg-surface border-border-subtle hover:bg-bg-surface-muted hover:border-border-elevated text-text-main cursor-pointer active:scale-[0.985]'}"
>
  <div class="flex flex-col items-start gap-2 w-full">
    <div class="flex items-start justify-between w-full gap-2">
      <div class="flex items-center gap-2.5 min-w-0 flex-1">
        {#if iconComponent}
          <div class="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-base border border-border-subtle p-1.5 shrink-0 text-text-main">
            {#if typeof iconComponent === 'string'}
              <img src={iconComponent} class="w-full h-full object-contain" alt="" />
            {:else if typeof iconComponent === 'function'}
              {@const Icon = iconComponent}
              <Icon {isActive} width="100%" height="100%" />
            {/if}
          </div>
        {/if}
        <span class="text-sm font-medium text-text-main leading-snug break-words">{name}</span>
      </div>

      <div class="shrink-0 flex items-center pt-0.5">
        {#if isActive}
          <span class="w-5 h-5 rounded-md flex items-center justify-center bg-brand-primary text-white">
            <Check size={12} strokeWidth={2.75} aria-hidden="true" />
          </span>
        {:else if isDefault}
          <span class="px-1.5 py-0.5 rounded-[5px] border border-border-subtle bg-bg-base text-text-muted text-[11px] font-mono leading-none">
            {lang === 'en' ? 'Default' : 'Base'}
          </span>
        {/if}
      </div>
    </div>

    <p class="text-[13px] text-text-muted leading-snug font-normal m-0">
      {desc}
    </p>
  </div>

  {#if isDisabled && disabledReason}
    <div class="flex items-start gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-normal leading-snug mt-auto border border-rose-500/20 bg-rose-500/[0.06] px-2.5 py-1.5 rounded-lg w-full">
      <AlertCircle size={13} strokeWidth={1.75} class="shrink-0 mt-0.5" aria-hidden="true" />
      <span>{disabledReason}</span>
    </div>
  {/if}
</button>
