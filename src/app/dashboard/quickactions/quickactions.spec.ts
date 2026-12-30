import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quickactions } from './quickactions';

describe('Quickactions', () => {
  let component: Quickactions;
  let fixture: ComponentFixture<Quickactions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quickactions],
    }).compileComponents();

    fixture = TestBed.createComponent(Quickactions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
