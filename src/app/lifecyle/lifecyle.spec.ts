import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lifecyle } from './lifecyle';

describe('Lifecyle', () => {
  let component: Lifecyle;
  let fixture: ComponentFixture<Lifecyle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lifecyle],
    }).compileComponents();

    fixture = TestBed.createComponent(Lifecyle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
