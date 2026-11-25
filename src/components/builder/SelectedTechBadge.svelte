<script lang="ts">
  import { X } from '@lucide/svelte';

  let {
    name = '',
    iconComponent = null,
    removable = true,
    onremove = () => {}
  } = $props<{
    name: string;
    iconComponent?: any;
    removable?: boolean;
    onremove?: () => void;
  }>();
</script>

<div class="inline-flex items-center gap-1.5 py-1 px-2 rounded-lg border border-border-subtle bg-bg-base text-xs font-medium text-text-main select-none">
  {#if iconComponent}
    <div class="w-4 h-4 flex items-center justify-center shrink-0">
      {#if typeof iconComponent === 'string'}
        <img src={iconComponent} class="w-3.5 h-3.5 object-contain" alt="" />
      {:else if typeof iconComponent === 'function'}
        {@const Icon = iconComponent}
        <Icon isActive={true} width="14" height="14" />
      {/if}
    </div>
  {/if}
  <span>{name}</span>

  {#if removable}
    <button
      type="button"
      onclick={onremove}
      class="ml-0.5 p-0.5 rounded-[4px] hover:bg-rose-500/10 text-text-muted hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer active:scale-90 transition-colors"
      aria-label="Remove {name}"
    >
      <X size={11} strokeWidth={2.25} aria-hidden="true" />
    </button>
  {/if}
</div>
