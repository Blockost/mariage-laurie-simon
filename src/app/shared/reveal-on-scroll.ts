import { afterNextRender, Directive, DestroyRef, ElementRef, inject, signal } from '@angular/core';

const REVEAL_THRESHOLD = 0.15;

/**
 * Fades and slides its host element in the first time it scrolls into view.
 * Reveals immediately when the user prefers reduced motion.
 */
@Directive({
  selector: '[appRevealOnScroll]',
  host: {
    class: 'reveal-on-scroll',
    '[class.is-revealed]': 'isRevealed()',
  },
})
export class RevealOnScroll {
  protected readonly isRevealed = signal(false);

  /**
   * window/IntersectionObserver access is confined to the browser-only
   * `afterNextRender` callback, the same SSR-safety pattern used by NavBar's
   * scroll listener.
   */
  constructor() {
    const elementRef = inject(ElementRef<HTMLElement>);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.isRevealed.set(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isRevealed.set(true);
            observer.unobserve(elementRef.nativeElement);
          }
        },
        { threshold: REVEAL_THRESHOLD },
      );
      observer.observe(elementRef.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
