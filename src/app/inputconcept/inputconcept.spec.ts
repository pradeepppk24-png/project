import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inputconcept } from './inputconcept';

describe('Inputconcept', () => {
  let component: Inputconcept;
  let fixture: ComponentFixture<Inputconcept>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inputconcept],
    }).compileComponents();

    fixture = TestBed.createComponent(Inputconcept);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
