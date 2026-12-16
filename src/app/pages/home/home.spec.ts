import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { HOME_CONTENT } from '../../content/home-content';
import { SECTIONS_CONFIG, SectionsConfig } from '../../content/sections';
import { Home } from './home';

const MIXED_CONFIG: SectionsConfig = {
  location: 'visible',
  'event-details': 'visible',
  accommodations: 'visible',
  'dress-code': 'coming-soon',
  faq: 'hidden',
};

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideTranslateService({}),
        { provide: SECTIONS_CONFIG, useValue: MIXED_CONFIG },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should always render the our-story section, right after the hero', () => {
    expect(element.querySelector('app-hero + app-our-story-section')).not.toBeNull();
  });

  it('should render a visible section normally', () => {
    expect(element.querySelector('app-location-section')).not.toBeNull();
    expect(element.querySelector('app-coming-soon-section #location')).toBeNull();
  });

  it('should replace a coming-soon section with a placeholder carrying its id and title', () => {
    expect(element.querySelector('app-dress-code-section')).toBeNull();

    const placeholder = element.querySelector('app-coming-soon-section #dress-code');
    expect(placeholder).not.toBeNull();
    expect(placeholder?.querySelector('.section-title')?.textContent?.trim()).toBe(
      HOME_CONTENT.dressCode.title,
    );
  });

  it('should leave a hidden section out entirely', () => {
    expect(element.querySelector('app-faq-section')).toBeNull();
    expect(element.querySelector('#faq')).toBeNull();
    expect(element.querySelector('a[href="#faq"]')).toBeNull();
  });
});
