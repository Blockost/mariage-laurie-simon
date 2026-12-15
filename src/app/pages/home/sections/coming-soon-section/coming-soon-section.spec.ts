import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { HOME_CONTENT } from '../../../../content/home-content';
import { ComingSoonSection } from './coming-soon-section';

describe('ComingSoonSection', () => {
  let fixture: ComponentFixture<ComingSoonSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComingSoonSection],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(ComingSoonSection);
    fixture.componentRef.setInput('sectionId', 'dress-code');
    fixture.componentRef.setInput('title', HOME_CONTENT.dressCode.title);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should use the section id as the DOM id, so its nav link still works', () => {
    const section = fixture.nativeElement.querySelector('section') as HTMLElement;
    expect(section.id).toBe('dress-code');
  });

  it("should carry the section's surface class, so it keeps that section's colors", () => {
    const section = fixture.nativeElement.querySelector('section') as HTMLElement;
    expect(section.classList).toContain('surface-dress-code');
    expect(section.classList).toContain('coming-soon-section');
  });

  it('should render the section title and the coming-soon message', () => {
    const title = fixture.nativeElement.querySelector('.section-title') as HTMLElement;
    const message = fixture.nativeElement.querySelector('.message') as HTMLElement;
    expect(title.textContent?.trim()).toBe(HOME_CONTENT.dressCode.title);
    expect(message.textContent?.trim()).toBe(HOME_CONTENT.comingSoon.message);
  });
});
