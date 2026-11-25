<script lang="ts">
  import { GitBranch, ShieldCheck, Wrench } from '@lucide/svelte';

  let {
    title = '',
    description = '',
    iconComponent = null,
    lucideIcon = '',
    isActive = false,
    isLocked = false,
    lang = 'es',
    onclick = () => {}
  } = $props<{
    title: string;
    description: string;
    iconComponent?: any;
    lucideIcon?: string;
    isActive?: boolean;
    isLocked?: boolean;
    lang?: string;
    onclick: () => void;
  }>();
</script>

<button
  type="button"
  onclick={isLocked ? undefined : onclick}
  disabled={isLocked}
  aria-pressed={isLocked ? true : isActive}
  class="flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border text-left w-full h-full select-none
    transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60
    {isLocked
      ? 'bg-bg-surface border-border-elevated cursor-default'
      : isActive
        ? 'bg-brand-primary/[0.06] border-brand-primary cursor-pointer active:scale-[0.985]'
        : 'bg-bg-surface border-border-subtle hover:bg-bg-surface-muted hover:border-border-elevated cursor-pointer active:scale-[0.985]'}"
>
  <div class="flex items-start gap-3 min-w-0 flex-1">
    <div class="w-9 h-9 flex items-center justify-center rounded-lg bg-bg-base border border-border-subtle p-1.5 shrink-0 text-text-muted">
      {#if iconComponent}
        {#if typeof iconComponent === 'string'}
          <img src={iconComponent} class="w-full h-full object-contain" alt="" />
        {:else if typeof iconComponent === 'function'}
          {@const Icon = iconComponent}
          <Icon width="100%" height="100%" />
        {/if}
      {:else if lucideIcon === 'ci'}
        <GitBranch size={16} strokeWidth={1.75} class={isActive ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
      {:else if lucideIcon === 'linter'}
        <ShieldCheck size={16} strokeWidth={1.75} class={isActive ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
      {:else}
        <Wrench size={16} strokeWidth={1.75} class={isActive ? 'text-brand-primary' : 'text-text-muted'} aria-hidden="true" />
      {/if}
    </div>

    <div class="flex flex-col gap-1 min-w-0">
      <span class="text-sm font-medium text-text-main leading-snug">{title}</span>
      <span class="text-[13px] text-text-muted leading-snug font-normal">{description}</span>
    </div>
  </div>

  <div class="flex items-center gap-2.5 shrink-0">
    {#if isLocked}
      <span class="text-[11px] font-mono px-1.5 py-0.5 rounded-[5px] border border-border-subtle bg-bg-base text-text-muted">
        {lang === 'en' ? 'Core' : 'Base'}
      </span>
    {/if}
    <div
      class="w-9 h-5 flex items-center rounded-full p-0.5 shrink-0 transition-colors duration-150
        {isLocked || isActive ? 'bg-brand-primary' : 'bg-border-elevated'}"
      aria-hidden="true"
    >
      <span
        class="w-4 h-4 rounded-full bg-white transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]
          {isLocked || isActive ? 'translate-x-4' : 'translate-x-0'}"
      ></span>
    </div>
  </div>
</button>
