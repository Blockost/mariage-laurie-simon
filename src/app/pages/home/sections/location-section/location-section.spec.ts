import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { LocationSection } from './location-section';

describe('LocationSection', () => {
  let component: LocationSection;
  let fixture: ComponentFixture<LocationSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationSection],
      providers: [provideTranslateService({})],
    }).compileComponents();

    fixture = TestBed.createComponent(LocationSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
