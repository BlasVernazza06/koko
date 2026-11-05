<script lang="ts">
  interface Props {
    lang?: string;
  }
  let { lang = 'es' }: Props = $props();
</script>

<div class="px-5 py-2.5 border-t border-border-subtle/80 bg-bg-surface/50 flex items-center justify-between text-[11px] text-text-muted">
  <div class="flex items-center gap-2 sm:gap-3">
    <div class="flex items-center gap-1">
      <kbd class="px-1.5 py-0.5 rounded-md border border-border-subtle bg-bg-base text-[10px]">↑</kbd>
      <kbd class="px-1.5 py-0.5 rounded-md border border-border-subtle bg-bg-base text-[10px]">↓</kbd>
      <span class="ml-0.5">{lang === 'es' ? 'Navegar' : 'Navigate'}</span>
    </div>
    <div class="hidden sm:flex items-center gap-1">
      <kbd class="px-1.5 py-0.5 rounded-md border border-border-subtle bg-bg-base text-[10px]">↵</kbd>
      <span class="ml-0.5">{lang === 'es' ? 'Abrir' : 'Open'}</span>
    </div>
    <div class="hidden sm:flex items-center gap-1">
      <kbd class="px-1.5 py-0.5 rounded-md border border-border-subtle bg-bg-base text-[10px]">tab</kbd>
      <span class="ml-0.5">{lang === 'es' ? 'Filtro' : 'Filter'}</span>
    </div>
  </div>
  <div class="flex items-center gap-1">
    <kbd class="px-1.5 py-0.5 rounded-md border border-border-subtle bg-bg-base text-[10px]">esc</kbd>
    <span class="ml-0.5">{lang === 'es' ? 'Cerrar' : 'Close'}</span>
  </div>
</div>
