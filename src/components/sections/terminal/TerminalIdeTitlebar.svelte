<script lang="ts">
  interface Props {
    phase: string;
  }
  let { phase }: Props = $props();
</script>

<div class="h-9 bg-[#1c1c1c] border-b border-white/[0.04] flex items-center justify-between px-3 text-xs text-[#a0a0a0] select-none">
  <div class="flex items-center gap-2">
    <!-- Window controls (macOS style) -->
    <div class="flex items-center gap-1.5 mr-4">
      <span class="w-3 h-3 rounded-full bg-[#ff5f56] flex items-center justify-center text-[8px] text-black/60 font-bold"></span>
      <span class="w-3 h-3 rounded-full bg-[#ffbd2e] flex items-center justify-center text-[8px] text-black/60 font-bold"></span>
      <span class="w-3 h-3 rounded-full bg-[#27c93f] flex items-center justify-center text-[8px] text-black/60 font-bold"></span>
    </div>
    <!-- Menu Options -->
    <div class="hidden md:flex items-center gap-3 text-[11px] font-light">
      <span class="hover:text-white cursor-pointer">File</span>
      <span class="hover:text-white cursor-pointer">Edit</span>
      <span class="hover:text-white cursor-pointer">Selection</span>
      <span class="hover:text-white cursor-pointer">View</span>
      <span class="hover:text-white cursor-pointer">Go</span>
      <span class="hover:text-white cursor-pointer">Run</span>
      <span class="hover:text-white cursor-pointer">Terminal</span>
      <span class="hover:text-white cursor-pointer">Help</span>
    </div>
  </div>

  <!-- Document / Project Title & Live Phase Status -->
  <div class="flex items-center gap-2">
    <span class="text-[11px] font-normal tracking-wide truncate max-w-xs md:max-w-md text-slate-300">
      koko-project — Visual Studio Code
    </span>
    <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-brand-primary/15 text-brand-primary border border-brand-primary/30">
      <span class="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
      {phase === 'sidebar-building' ? 'Tree Build' : phase === 'complete' ? 'Completed' : 'Simulating CLI'}
    </span>
  </div>

  <!-- Extra control placeholder -->
  <div class="flex items-center gap-4 text-[#858585] text-[11px]">
    <span class="hover:text-white cursor-pointer hidden sm:inline">Layout</span>
    <span class="hover:text-white cursor-pointer">🗖</span>
  </div>
</div>
