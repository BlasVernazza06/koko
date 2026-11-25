<script lang="ts">
  import { Folder, FileCode, ChevronDown, ChevronRight, FolderOpen, ChevronsDownUp, ChevronsUpDown } from '@lucide/svelte';

  let {
    structurePreview = [],
    lang = 'es'
  } = $props<{
    structurePreview: Array<{
      type: string;
      name: string;
      depth?: number;
      indent?: boolean;
      doubleIndent?: boolean;
      tripleIndent?: boolean;
      quadIndent?: boolean;
      highlight?: string;
    }>;
    lang: string;
  }>();

  let collapsedIndices = $state<Record<number, boolean>>({});
  let scrollContainer = $state<HTMLElement | null>(null);
  let allCollapsed = $state(false);

  const fileCount = $derived(structurePreview.filter((item: { type: string }) => item.type === 'file').length);

  function toggleCollapse(index: number) {
    collapsedIndices[index] = !collapsedIndices[index];
  }

  function toggleAllDirs() {
    const next = !allCollapsed;
    allCollapsed = next;
    const updated: Record<number, boolean> = {};
    structurePreview.forEach((item: { type: string }, idx: number) => {
      if (item.type === 'dir' && idx > 0) {
        updated[idx] = next;
      }
    });
    collapsedIndices = updated;
  }

  function getItemDepth(item: any): number {
    if (item.depth !== undefined) return item.depth;
    if (item.quadIndent) return 4;
    if (item.tripleIndent) return 3;
    if (item.doubleIndent) return 2;
    if (item.indent) return 1;
    return 0;
  }

  function isItemVisible(index: number, item: any): boolean {
    const itemDepth = getItemDepth(item);
    if (itemDepth === 0) return true;

    let currentDepth = itemDepth;
    for (let i = index - 1; i >= 0; i--) {
      const prev = structurePreview[i];
      const prevDepth = getItemDepth(prev);

      if (prevDepth < currentDepth) {
        if (prev.type === 'dir' && collapsedIndices[i]) {
          return false;
        }
        currentDepth = prevDepth;
        if (currentDepth === 0) break;
      }
    }
    return true;
  }

  const t = $derived(
    lang === 'en'
      ? {
          files: 'files',
          collapseAll: 'Collapse dirs',
          expandAll: 'Expand dirs'
        }
      : {
          files: 'archivos',
          collapseAll: 'Colapsar carpetas',
          expandAll: 'Expandir carpetas'
        }
  );
</script>

<div class="flex flex-col gap-2 lg:flex-1 lg:min-h-0">
  <div class="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle text-xs text-text-muted select-none shrink-0">
    <span class="font-mono tabular-nums">{fileCount} {t.files}</span>
    <button
      type="button"
      onclick={toggleAllDirs}
      class="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-main cursor-pointer transition-colors"
    >
      {#if allCollapsed}
        <ChevronsUpDown size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>{t.expandAll}</span>
      {:else}
        <ChevronsDownUp size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>{t.collapseAll}</span>
      {/if}
    </button>
  </div>

  <div
    bind:this={scrollContainer}
    data-lenis-prevent
    class="tree-scroll space-y-0.5 font-mono text-xs text-text-muted max-h-[240px] lg:max-h-none lg:flex-1 lg:min-h-0 overflow-y-auto pr-1 select-none"
  >
    {#each structurePreview as item, idx}
      {@const depth = getItemDepth(item)}
      {#if isItemVisible(idx, item)}
        <div class="relative tree-node flex items-center group/node">
          {#if depth > 0}
            {#each Array(depth) as _, i}
              <div
                class="tree-line"
                style="left: {i * 1.05 + 0.6}rem"
              ></div>
            {/each}
          {/if}

          {#if item.type === 'dir'}
            <button
              type="button"
              onclick={() => toggleCollapse(idx)}
              class="flex items-center gap-1.5 cursor-pointer hover:text-text-main text-left w-full focus:outline-none py-1 rounded-md hover:bg-bg-surface-muted px-1"
              style="padding-left: {depth > 0 ? depth * 1.05 + 0.2 : 0}rem"
            >
              {#if !collapsedIndices[idx]}
                <ChevronDown size={11} strokeWidth={2} class="text-text-muted shrink-0" aria-hidden="true" />
                <FolderOpen size={14} strokeWidth={1.5} class="text-brand-primary shrink-0" aria-hidden="true" />
              {:else}
                <ChevronRight size={11} strokeWidth={2} class="text-text-muted shrink-0" aria-hidden="true" />
                <Folder size={14} strokeWidth={1.5} class="text-brand-primary shrink-0" aria-hidden="true" />
              {/if}
              <span class="text-text-main font-medium truncate">{item.name}</span>
            </button>
          {:else}
            <div
              class="flex items-center gap-1.5 py-1 rounded-md hover:bg-bg-surface-muted/60 px-1 w-full"
              style="padding-left: {depth > 0 ? depth * 1.05 + 0.75 : 0.5}rem"
            >
              <FileCode size={13} strokeWidth={1.5} class="{item.highlight || 'text-text-muted'} shrink-0" aria-hidden="true" />
              <span class="truncate text-text-muted group-hover/node:text-text-main">{item.name}</span>
            </div>
          {/if}
        </div>
      {/if}
    {/each}
  </div>
</div>

<style>
  .tree-scroll {
    scrollbar-width: thin;
    scrollbar-color: var(--border-elevated) transparent;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  .tree-line {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--border-subtle);
  }
</style>
