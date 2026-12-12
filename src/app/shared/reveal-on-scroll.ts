import { afterNextRender, Directive, DestroyRef, ElementRef, inject, signal } from '@angular/core';

/**
 * Shrinks the observer's viewport from the bottom, so an element is revealed once its top edge
 * rises past 85% of the screen height. Measured against the viewport rather than with a ratio
 * `threshold`, so it also works for sections much taller than the screen (a 15% threshold could
 * never be reached by a section more than ~6.7 screens tall, e.g. accommodations on phones).
 */
const REVEAL_ROOT_MARGIN = '0px 0px -15% 0px';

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
        { threshold: 0, rootMargin: REVEAL_ROOT_MARGIN },
      );
      observer.observe(elementRef.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
