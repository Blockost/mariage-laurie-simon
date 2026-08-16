import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { AccommodationsSection } from './accommodations-section';

describe('AccommodationsSection', () => {
  let component: AccommodationsSection;
  let fixture: ComponentFixture<AccommodationsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccommodationsSection],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(AccommodationsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
