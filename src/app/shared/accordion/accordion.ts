import { Component, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * One accordion entry: translation keys for its header and its panel's paragraph(s).
 * Panel paragraphs are rendered as HTML (sanitized by Angular), so translations may contain
 * links such as `<a href="…">…</a>`; headers are plain text.
 */
export interface AccordionItem {
  readonly title: string;
  readonly content: string | readonly string[];
}

@Component({
  selector: 'app-accordion',
  imports: [TranslatePipe],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class Accordion {
  private static instanceCount = 0;

  readonly items = input.required<readonly AccordionItem[]>();

  private readonly instanceId = `accordion-${Accordion.instanceCount++}`;
  private readonly openIndices = signal<ReadonlySet<number>>(new Set());

  protected isOpen(index: number): boolean {
    return this.openIndices().has(index);
  }

  protected toggle(index: number): void {
    this.openIndices.update((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  /** The panel's paragraphs: `content` as-is when it is a list, else a single paragraph. */
  protected paragraphs(item: AccordionItem): readonly string[] {
    return typeof item.content === 'string' ? [item.content] : item.content;
  }

  protected headerId(index: number): string {
    return `${this.instanceId}-header-${index}`;
  }

  protected panelId(index: number): string {
    return `${this.instanceId}-panel-${index}`;
  }
}
