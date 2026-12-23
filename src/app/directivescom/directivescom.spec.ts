import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Directivescom } from './directivescom';

describe('Directivescom', () => {
  let component: Directivescom;
  let fixture: ComponentFixture<Directivescom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Directivescom],
    }).compileComponents();

    fixture = TestBed.createComponent(Directivescom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
