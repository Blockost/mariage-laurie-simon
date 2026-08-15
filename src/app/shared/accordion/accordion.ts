import { Component, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface AccordionItem {
  readonly title: string;
  readonly content: string;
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

  protected headerId(index: number): string {
    return `${this.instanceId}-header-${index}`;
  }

  protected panelId(index: number): string {
    return `${this.instanceId}-panel-${index}`;
  }
}
