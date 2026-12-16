import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { HOME_CONTENT } from '../../../../content/home-content';
import { OurStorySection } from './our-story-section';

describe('OurStorySection', () => {
  let fixture: ComponentFixture<OurStorySection>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurStorySection],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(OurStorySection);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  it('should render a section with the our-story id and its title', () => {
    expect(element.querySelector('section#our-story')).not.toBeNull();
    expect(element.querySelector('.section-title')?.textContent?.trim()).toBe(
      HOME_CONTENT.ourStory.title,
    );
  });

  it('should render the couple photo with a translated alt text', () => {
    const img = element.querySelector('.story-photo-img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('images/wedding_us_bw.jpeg');
    expect(img.getAttribute('alt')).toBe(HOME_CONTENT.ourStory.photoAlt);
  });

  it('should render one paragraph per text key, then the signature', () => {
    const paragraphs = [...element.querySelectorAll('.story-paragraph')].map((p) =>
      p.textContent?.trim(),
    );
    expect(paragraphs).toEqual(HOME_CONTENT.ourStory.paragraphs);
    expect(element.querySelector('.story-signature')?.textContent?.trim()).toBe(
      HOME_CONTENT.couple.names,
    );
  });
});
