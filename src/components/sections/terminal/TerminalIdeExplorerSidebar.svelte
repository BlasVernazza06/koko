<script lang="ts">
  import { ChevronDown, ChevronRight, Folder, FileCode } from '@lucide/svelte';
  import type { SidebarFileItem } from '@/types/terminal-simulator.types';

  interface Props {
    sidebarFiles: SidebarFileItem[];
    phase: string;
  }

  let { sidebarFiles, phase }: Props = $props();
</script>

<div class="w-48 sm:w-56 bg-[#252526] border-r border-white/[0.04] flex flex-col text-xs text-[#cccccc] shrink-0 {phase.startsWith('typing') || phase.startsWith('input') || phase.startsWith('mode') || phase === 'manual-step' || phase === 'running' ? 'hidden md:flex' : 'flex'}">
  <div class="p-2.5 font-bold uppercase tracking-wider text-[10px] text-[#858585] flex items-center justify-between border-b border-white/[0.02]">
    <span>Explorer</span>
    <span>···</span>
  </div>
  
  <!-- Folder title -->
  <div class="px-2.5 py-1.5 flex items-center gap-1 font-bold text-[#e1e1e1] uppercase tracking-wide text-[10px] hover:bg-white/[0.02] cursor-pointer">
    <ChevronDown size={14} />
    <span>KOKO-PROJECT</span>
  </div>

  <!-- File list animation container -->
  <div class="flex-1 py-1 font-mono text-[11px] overflow-y-auto space-y-[2px] no-scrollbar">
    {#each sidebarFiles as item}
      {#if item.visible}
        <div class="group px-3 py-0.5 flex items-center gap-1 hover:bg-white/[0.03] cursor-pointer">
          <div class="flex shrink-0" style="width: {(item.indent - 1) * 8}px"></div>
          {#if item.type === 'dir'}
            {#if item.isOpen}
              <ChevronDown size={11} class="text-[#a0a0a0] shrink-0" />
              <Folder size={12} class="text-indigo-400 shrink-0" />
            {:else}
              <ChevronRight size={11} class="text-[#a0a0a0] shrink-0" />
              <Folder size={12} class="text-indigo-400 shrink-0" />
            {/if}
            <span class="truncate text-[#e1e1e1]">{item.name}</span>
          {:else}
            <div class="w-[11px] shrink-0"></div>
            <FileCode size={12} class={item.highlight ? 'text-emerald-400 shrink-0' : 'text-slate-400 shrink-0'} />
            <span class={item.highlight ? 'text-emerald-400 font-semibold truncate' : 'truncate text-[#cccccc]'}>{item.name}</span>
          {/if}
        </div>
      {/if}
    {/each}
  </div>
</div>
