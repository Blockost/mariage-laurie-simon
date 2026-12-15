import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { Accordion, AccordionItem } from './accordion';

const TEST_ITEMS: AccordionItem[] = [
  { title: 'Question one', content: 'Answer one' },
  { title: 'Question two', content: 'Answer two' },
  { title: 'Question three', content: 'Answer three' },
];

describe('Accordion', () => {
  let fixture: ComponentFixture<Accordion>;

  function triggers(): HTMLButtonElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.accordion-trigger'));
  }

  function panels(): HTMLElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.accordion-panel'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accordion],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(Accordion);
    fixture.componentRef.setInput('items', TEST_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render one item per entry, with the question as header text', () => {
    const headerTexts = triggers().map((trigger) =>
      trigger.querySelector('.accordion-question')?.textContent?.trim(),
    );
    expect(headerTexts).toEqual(TEST_ITEMS.map((item) => item.title));
  });

  it('should be collapsed by default', () => {
    expect(triggers().every((trigger) => trigger.getAttribute('aria-expanded') === 'false')).toBe(
      true,
    );
    expect(panels().every((panel) => !panel.classList.contains('is-open'))).toBe(true);
  });

  it('should open only the clicked panel', () => {
    triggers()[0].click();
    fixture.detectChanges();

    expect(triggers()[0].getAttribute('aria-expanded')).toBe('true');
    expect(panels()[0].classList.contains('is-open')).toBe(true);
    expect(triggers()[1].getAttribute('aria-expanded')).toBe('false');
    expect(panels()[1].classList.contains('is-open')).toBe(false);
  });

  it('should keep multiple panels open at the same time', () => {
    triggers()[0].click();
    fixture.detectChanges();
    triggers()[1].click();
    fixture.detectChanges();

    expect(triggers()[0].getAttribute('aria-expanded')).toBe('true');
    expect(triggers()[1].getAttribute('aria-expanded')).toBe('true');
    expect(panels()[0].classList.contains('is-open')).toBe(true);
    expect(panels()[1].classList.contains('is-open')).toBe(true);
  });

  it('should collapse an open panel when its header is clicked again', () => {
    triggers()[0].click();
    fixture.detectChanges();
    triggers()[0].click();
    fixture.detectChanges();

    expect(triggers()[0].getAttribute('aria-expanded')).toBe('false');
    expect(panels()[0].classList.contains('is-open')).toBe(false);
  });

  it('should render one paragraph per entry when the content is a list', () => {
    fixture.componentRef.setInput('items', [
      { title: 'Question', content: ['First paragraph', 'Second paragraph'] },
    ]);
    fixture.detectChanges();

    const paragraphs = Array.from(panels()[0].querySelectorAll('p'), (paragraph) =>
      paragraph.textContent?.trim(),
    );
    expect(paragraphs).toEqual(['First paragraph', 'Second paragraph']);
  });

  it('should render links in the content as clickable anchors, keeping new-tab attributes', () => {
    fixture.componentRef.setInput('items', [
      {
        title: 'Question',
        content:
          'See <a href="https://example.com/form" target="_blank" rel="noopener noreferrer">the form</a>.',
      },
    ]);
    fixture.detectChanges();

    const link = panels()[0].querySelector('p a');
    expect(link?.getAttribute('href')).toBe('https://example.com/form');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(link?.textContent).toBe('the form');
  });

  it('should strip unsafe markup from the content', () => {
    fixture.componentRef.setInput('items', [
      {
        title: 'Question',
        content: 'Safe<script>alert(1)</script><img src="x" onerror="alert(1)">',
      },
    ]);
    fixture.detectChanges();

    const paragraph = panels()[0].querySelector('p');
    expect(paragraph?.querySelector('script')).toBeNull();
    expect(paragraph?.querySelector('img')?.hasAttribute('onerror')).toBeFalsy();
  });

  it('should link each trigger and panel via aria-controls/aria-labelledby', () => {
    const allTriggers = triggers();
    const allPanels = panels();

    for (let i = 0; i < allTriggers.length; i++) {
      const trigger = allTriggers[i];
      const panel = allPanels[i];

      expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
      expect(panel.getAttribute('aria-labelledby')).toBe(trigger.id);
    }
  });
});
