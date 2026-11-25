<script lang="ts">
  import { Plus } from '@lucide/svelte';
  import { faqsEs, faqsEn } from '@/data/faq.data';

  let { lang = 'es' } = $props<{ lang?: string }>();

  const faqs = $derived(lang === 'es' ? faqsEs : faqsEn);
  let openFaqId = $state<string | null>(faqsEs[0]?.id ?? null);

  function toggleFaq(id: string) {
    openFaqId = openFaqId === id ? null : id;
  }
</script>

<div class="w-full">
  {#each faqs as faq (faq.id)}
    {@const isOpen = openFaqId === faq.id}
    <div class="border-t border-border-subtle/75 last:border-b">
      <button
        type="button"
        id={`faq-button-${faq.id}`}
        aria-controls={`faq-panel-${faq.id}`}
        aria-expanded={isOpen}
        onclick={() => toggleFaq(faq.id)}
        class="group flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base rounded-lg"
      >
        <span class="text-sm sm:text-[16px] font-semibold tracking-tight text-text-main transition-opacity duration-200 group-hover:opacity-70">
          {faq.question}
        </span>

        <span
          class="faq-plus-btn flex size-8 shrink-0 items-center justify-center rounded-full border border-border-subtle/80 bg-bg-surface/80 dark:bg-bg-surface/65 backdrop-blur-md text-text-muted shadow-2xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] {isOpen ? 'rotate-45 text-text-main' : 'rotate-0'}"
          aria-hidden="true"
        >
          <Plus size={16} />
        </span>
      </button>

      <div
        id={`faq-panel-${faq.id}`}
        role="region"
        aria-labelledby={`faq-button-${faq.id}`}
        class="faq-content-grid {isOpen ? 'is-open' : ''}"
      >
        <div class="overflow-hidden min-h-0">
          <div class="faq-answer-body pb-6 pr-10 text-xs sm:text-sm text-text-muted leading-relaxed max-w-2xl">
            {@html faq.answer}
          </div>
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  .faq-content-grid {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition:
      grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 220ms ease-out;
  }

  .faq-content-grid.is-open {
    grid-template-rows: 1fr;
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .faq-content-grid,
    .faq-plus-btn {
      transition: none !important;
    }
  }

  :global(.faq-answer-body code) {
    font-family: var(--font-mono);
    font-size: 0.82em;
    font-weight: 600;
    line-height: 1.35;
    padding: 0.14rem 0.48rem;
    margin: 0 0.08rem;
    border-radius: 0.45rem;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    color: var(--text-main);
    display: inline-block;
    vertical-align: baseline;
    white-space: nowrap;
  }

  :global(.dark .faq-answer-body code) {
    background-color: var(--bg-elevated);
    border-color: var(--border-elevated);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  }

  :global(.faq-answer-body a) {
    color: var(--brand-primary);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, var(--brand-primary) 40%, transparent);
    text-underline-offset: 3.5px;
    font-weight: 500;
    transition: color 150ms ease, text-decoration-color 150ms ease;
  }

  :global(.faq-answer-body a:hover) {
    color: var(--brand-secondary);
    text-decoration-color: var(--brand-primary);
  }

  :global(.dark .faq-answer-body a) {
    color: #9b8df7;
    text-decoration-color: rgba(155, 141, 247, 0.5);
  }

  :global(.dark .faq-answer-body a:hover) {
    color: #b4a7fc;
    text-decoration-color: #9b8df7;
  }

  :global(.faq-answer-body a:hover code) {
    border-color: var(--brand-primary);
    color: var(--brand-primary);
  }
</style>
