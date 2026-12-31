import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Recentemployee } from './recentemployee';

describe('Recentemployee', () => {
  let component: Recentemployee;
  let fixture: ComponentFixture<Recentemployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Recentemployee],
    }).compileComponents();

    fixture = TestBed.createComponent(Recentemployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
