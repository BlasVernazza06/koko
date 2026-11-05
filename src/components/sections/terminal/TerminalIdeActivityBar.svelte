<script lang="ts">
  import { Files, Search, GitBranch, Play, Blocks, Settings } from '@lucide/svelte';
</script>

<div class="w-12 bg-[#181818] border-r border-white/[0.04] flex flex-col items-center justify-between py-4 text-[#858585] hidden sm:flex">
  <div class="flex flex-col gap-5 items-center w-full">
    <div class="text-white border-l-2 border-brand-primary pl-[10px] pr-[12px] py-1 cursor-pointer">
      <Files size={20} />
    </div>
    <div class="hover:text-white cursor-pointer">
      <Search size={20} />
    </div>
    <div class="hover:text-white cursor-pointer">
      <GitBranch size={20} />
    </div>
    <div class="hover:text-white cursor-pointer">
      <Play size={20} />
    </div>
    <div class="hover:text-white cursor-pointer">
      <Blocks size={20} />
    </div>
  </div>
  
  <div class="hover:text-white cursor-pointer">
    <Settings size={20} />
  </div>
</div>
