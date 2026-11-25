<script lang="ts">
  import { faqCarouselSlides } from '@/data/navigation.data';

  let { lang = 'es' } = $props<{ lang?: string }>();

  let currentIndex = $state(0);
  let isHovered = $state(false);

  const slides = faqCarouselSlides;

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  }

  function goToSlide(index: number) {
    currentIndex = index;
  }

  // Auto-play timer: only runs when user is actively hovering the carousel
  $effect(() => {
    if (!isHovered) return;
    const timer = setInterval(nextSlide, 4500);
    return () => clearInterval(timer);
  });
</script>

<!-- Right Column: Interactive FAQ Spotlight (40%) -->
<div
  class="w-[40%] flex flex-col justify-between"
  onmouseenter={() => (isHovered = true)}
  onmouseleave={() => (isHovered = false)}
  role="region"
  aria-label={lang === 'es' ? 'Respuestas rápidas' : 'Quick answers'}
>
  <div>
    <div class="flex items-center justify-between px-1 mb-3">
      <span class="text-[11px] font-bold uppercase tracking-widest text-text-muted">
        {lang === 'es' ? 'Respuestas Rápidas' : 'Quick Answers'}
      </span>
      <span class="text-[10px] font-mono text-text-muted/70 tabular-nums">
        {currentIndex + 1}/{slides.length}
      </span>
    </div>

    <!-- Clean Elevated Spotlight Card -->
    <div class="relative rounded-xl border border-border-subtle/80 bg-bg-base/80 p-4 min-h-[164px] overflow-hidden flex flex-col justify-between select-none shadow-2xs">
      <div class="relative w-full min-h-[104px] overflow-hidden">
        {#each slides as slide, index}
          <div
            class="transition-[transform,opacity] duration-250 ease-out absolute inset-0 flex flex-col gap-1.5 {index === currentIndex
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 pointer-events-none translate-x-3'}"
          >
            <h5 class="text-xs font-bold text-text-main leading-snug">
              {lang === 'es' ? slide.questionEs : slide.questionEn}
            </h5>
            <p class="text-[11px] text-text-muted leading-relaxed">
              {lang === 'es' ? slide.answerEs : slide.answerEn}
            </p>
          </div>
        {/each}
      </div>

      <!-- Carousel Controls -->
      <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-border-subtle/60">
        <div class="flex gap-1.5 items-center">
          {#each slides as _, index}
            <button
              type="button"
              onclick={() => goToSlide(index)}
              class="transition-[width,background-color] duration-200 cursor-pointer h-1.5 rounded-full {index === currentIndex
                ? 'bg-brand-primary w-4'
                : 'bg-text-muted/30 hover:bg-text-muted/60 w-1.5'}"
              aria-label={`Slide ${index + 1}`}
            ></button>
          {/each}
        </div>

        <div class="flex gap-1">
          <button
            type="button"
            onclick={prevSlide}
            class="w-6 h-6 rounded-md border border-border-subtle bg-bg-surface hover:border-border-elevated flex items-center justify-center text-text-muted hover:text-text-main active:scale-95 cursor-pointer transition-colors"
            aria-label="Previous question"
          >
            <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onclick={nextSlide}
            class="w-6 h-6 rounded-md border border-border-subtle bg-bg-surface hover:border-border-elevated flex items-center justify-center text-text-muted hover:text-text-main active:scale-95 cursor-pointer transition-colors"
            aria-label="Next question"
          >
            <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="mt-3 text-center">
    <a
      href={lang === 'en' ? '/en/docs/faq' : '/docs/faq'}
      class="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted hover:text-brand-primary underline underline-offset-4 decoration-border-elevated transition-colors"
    >
      {lang === 'es' ? 'Ver todas las preguntas en Docs' : 'Browse full FAQ in Docs'}
    </a>
  </div>
</div>
