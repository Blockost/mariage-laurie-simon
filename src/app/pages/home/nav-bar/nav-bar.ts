import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HOME_CONTENT } from '../../../content/home-content';
import { SECTIONS_CONFIG, SectionId } from '../../../content/sections';
import { LanguageSwitcher } from '../../../shared/language-switcher/language-switcher';
import { NavItem, NavLinks } from './nav-links/nav-links';

@Component({
  selector: 'app-nav-bar',
  imports: [NavLinks, TranslatePipe, LanguageSwitcher],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {
  protected readonly isScrolled = signal(false);
  protected readonly isDrawerOpen = signal(false);
  protected readonly initials = HOME_CONTENT.couple.initials;
  protected readonly nav = HOME_CONTENT.nav;

  private readonly sections = inject(SECTIONS_CONFIG);

  /** Every section's nav entry, in page order; `fragment` is the section's id. */
  private readonly sectionNavItems: readonly (NavItem & { readonly fragment: SectionId })[] = [
    { label: HOME_CONTENT.location.title, fragment: 'location' },
    { label: HOME_CONTENT.eventDetails.title, fragment: 'event-details' },
    { label: HOME_CONTENT.accommodations.title, fragment: 'accommodations' },
    { label: HOME_CONTENT.dressCode.title, fragment: 'dress-code' },
    { label: HOME_CONTENT.faq.title, fragment: 'faq' },
  ];

  /**
   * The home and "our story" links (always shown), then a link per section that isn't hidden
   * (coming-soon sections keep theirs). The config is fixed at build time, so this is computed once.
   */
  protected readonly navItems: readonly NavItem[] = [
    { label: HOME_CONTENT.nav.home, fragment: 'home' },
    { label: HOME_CONTENT.ourStory.title, fragment: 'our-story' },
    ...this.sectionNavItems.filter((item) => this.sections[item.fragment] !== 'hidden'),
  ];

  /**
   * The nav is a fixed-position overlay atop the full-bleed hero, so there's no
   * "nav's own height" to measure. Instead, it fades in an opaque background once
   * scrolled past roughly the hero's height (60% of viewport height), matching the
   * design spec.
   */
  private readonly onScroll = () => {
    this.isScrolled.set(window.scrollY > window.innerHeight * 0.6);
  };

  private readonly onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      this.closeDrawer();
    }
  };

  /**
   * window/document access is confined to the browser-only `afterNextRender`
   * callback (and the cleanup registered inside it) so none of it runs during
   * SSR/prerendering.
   */
  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this.onScroll();

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', this.onScroll);
        window.removeEventListener('keydown', this.onKeydown);
        document.body.style.overflow = '';
      });
    });
  }

  protected openDrawer(): void {
    this.isDrawerOpen.set(true);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', this.onKeydown);
  }

  protected closeDrawer(): void {
    this.isDrawerOpen.set(false);
    document.body.style.overflow = '';
    window.removeEventListener('keydown', this.onKeydown);
  }
}
