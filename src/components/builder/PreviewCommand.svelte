<script lang="ts">
  import { Check, Copy, ChevronDown, ChevronUp, Download, Terminal } from '@lucide/svelte';

  let {
    generatedCommand = '',
    selectedPackageManager = $bindable('pnpm'),
    selectedCommandType = $bindable('wrapper'),
    lang = 'es'
  } = $props<{
    generatedCommand: string;
    selectedPackageManager: string;
    selectedCommandType: string;
    lang: string;
  }>();

  let isCopied = $state(false);
  let isExpanded = $state(false);

  const translations = {
    es: {
      commandLabel: 'Comando CLI',
      copiedBtn: 'Copiado',
      copyBtn: 'Copiar',
      expandCmd: 'Ver flags',
      collapseCmd: 'Ocultar flags',
      releaseLink: 'Binario nativo en Releases'
    },
    en: {
      commandLabel: 'CLI command',
      copiedBtn: 'Copied',
      copyBtn: 'Copy',
      expandCmd: 'Show flags',
      collapseCmd: 'Hide flags',
      releaseLink: 'Download binary on Releases'
    }
  };

  const t = $derived(lang === 'en' ? translations.en : translations.es);

  const parsedCommand = $derived.by(() => {
    if (!generatedCommand) {
      return { baseCmd: '', flags: [] as Array<{ flag: string; value: string }> };
    }
    const parts = generatedCommand.trim().split(/\s+/);
    let i = 0;
    const baseParts: string[] = [];
    while (i < parts.length && !parts[i].startsWith('--')) {
      baseParts.push(parts[i]);
      i++;
    }
    const baseCmd = baseParts.join(' ');

    const flags: Array<{ flag: string; value: string }> = [];
    while (i < parts.length) {
      const part = parts[i];
      if (part.startsWith('--')) {
        const flag = part;
        let value = '';
        if (i + 1 < parts.length && !parts[i + 1].startsWith('--')) {
          value = parts[i + 1];
          i++;
        }
        flags.push({ flag, value });
      }
      i++;
    }

    return { baseCmd, flags };
  });

  const hasFlags = $derived(parsedCommand.flags.length > 0);
  const effectivePm = $derived(selectedPackageManager === 'none' ? 'pnpm' : selectedPackageManager);

  function copyCommand() {
    const inlineCommand = generatedCommand.trim().replace(/\s+/g, ' ');
    navigator.clipboard.writeText(inlineCommand);
    isCopied = true;
    setTimeout(() => {
      isCopied = false;
    }, 2000);
  }
</script>

<div class="space-y-3 font-sans">
  <!-- Header: Label + Installer Method Switch -->
  <div class="flex items-center justify-between gap-2 select-none">
    <div class="flex items-center gap-1.5 text-xs font-medium text-text-muted">
      <Terminal size={13} strokeWidth={1.75} class="text-brand-primary" aria-hidden="true" />
      <span>{t.commandLabel}</span>
    </div>

    <div class="inline-flex items-center gap-0.5 p-0.5 bg-bg-base border border-border-subtle rounded-lg select-none">
      <button
        type="button"
        onclick={() => selectedCommandType = 'wrapper'}
        class="px-2 py-1 text-xs font-mono font-medium rounded-md cursor-pointer transition-[background-color,color,transform] duration-150 active:scale-[0.97]
          {selectedCommandType === 'wrapper'
            ? 'bg-bg-elevated text-brand-primary border border-border-elevated'
            : 'border border-transparent text-text-muted hover:text-text-main'}"
      >
        {effectivePm}
      </button>
      <button
        type="button"
        onclick={() => selectedCommandType = 'binary'}
        class="px-2 py-1 text-xs font-mono font-medium rounded-md cursor-pointer transition-[background-color,color,transform] duration-150 active:scale-[0.97]
          {selectedCommandType === 'binary'
            ? 'bg-bg-elevated text-brand-primary border border-border-elevated'
            : 'border border-transparent text-text-muted hover:text-text-main'}"
      >
        koko
      </button>
      <button
        type="button"
        onclick={() => selectedCommandType = 'go'}
        class="px-2 py-1 text-xs font-mono font-medium rounded-md cursor-pointer transition-[background-color,color,transform] duration-150 active:scale-[0.97]
          {selectedCommandType === 'go'
            ? 'bg-bg-elevated text-brand-primary border border-border-elevated'
            : 'border border-transparent text-text-muted hover:text-text-main'}"
      >
        go
      </button>
    </div>
  </div>

  <!-- Theme-Adaptive High-Contrast Terminal Box (Zero horizontal clipping, zero double scrollbars) -->
  <div class="rounded-xl border border-border-subtle bg-bg-base overflow-hidden">
    <!-- Top action strip inside command block -->
    <div class="px-3 py-2 border-b border-border-subtle bg-bg-surface-muted/50 flex items-center justify-between gap-2 select-none">
      {#if hasFlags}
        <button
          type="button"
          onclick={() => isExpanded = !isExpanded}
          aria-expanded={isExpanded}
          class="inline-flex items-center gap-1 text-xs font-mono text-text-muted hover:text-text-main cursor-pointer transition-colors"
        >
          {#if isExpanded}
            <ChevronUp size={13} strokeWidth={1.75} class="text-brand-primary" aria-hidden="true" />
            <span>{t.collapseCmd}</span>
          {:else}
            <ChevronDown size={13} strokeWidth={1.75} class="text-brand-primary" aria-hidden="true" />
            <span>{t.expandCmd} ({parsedCommand.flags.length})</span>
          {/if}
        </button>
      {:else}
        <span class="text-xs font-mono text-text-muted">bash</span>
      {/if}

      <button
        type="button"
        onclick={copyCommand}
        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer active:scale-[0.97] transition-[background-color,color,transform] duration-150 shrink-0
          {isCopied
            ? 'bg-emerald-600 dark:bg-emerald-500 text-white'
            : 'bg-brand-primary text-white hover:opacity-90'}"
      >
        {#if isCopied}
          <Check size={12} strokeWidth={2.5} aria-hidden="true" />
          <span>{t.copiedBtn}</span>
        {:else}
          <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
          <span>{t.copyBtn}</span>
        {/if}
      </button>
    </div>

    <!-- Command Body: Wraps cleanly with zero horizontal cutoff -->
    <div class="p-3 font-mono text-[12.5px] leading-relaxed select-all text-text-main">
      <div class="break-words">
        <span class="text-brand-primary font-semibold select-none mr-1.5">$</span><span>{parsedCommand.baseCmd}</span>{#if !isExpanded && hasFlags}
          <button
            type="button"
            onclick={() => isExpanded = true}
            class="inline-flex items-center ml-1.5 px-1.5 py-0.5 rounded-[5px] text-[11px] bg-bg-surface-muted border border-border-subtle text-text-muted hover:text-text-main hover:border-border-elevated cursor-pointer select-none align-baseline transition-colors"
          >
            +{parsedCommand.flags.length} flags
          </button>
        {/if}
      </div>

      {#if isExpanded && hasFlags}
        <div
          data-lenis-prevent
          class="mt-2 pt-2 border-t border-border-subtle space-y-1 max-h-[min(22vh,160px)] overflow-y-auto overflow-x-hidden pr-1 flags-scroll"
        >
          {#each parsedCommand.flags as item}
            <div class="pl-3 flex flex-wrap items-baseline gap-x-1.5 break-all leading-relaxed">
              <span class="text-brand-primary font-medium">{item.flag}</span>
              {#if item.value}
                <span class="text-emerald-700 dark:text-emerald-400">{item.value}</span>
              {/if}
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>

  <!-- Secondary Native Binary Action -->
  <div class="flex justify-end">
    <a
      href="https://github.com/BlasVernazza06/koko-cli/releases"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-brand-primary transition-colors select-none"
    >
      <Download size={13} strokeWidth={1.75} aria-hidden="true" />
      <span>{t.releaseLink}</span>
    </a>
  </div>
</div>

<style>
  .flags-scroll {
    scrollbar-width: thin;
    scrollbar-color: var(--border-elevated) transparent;
    overscroll-behavior-y: contain;
  }
</style>
