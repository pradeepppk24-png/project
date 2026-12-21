import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carscomponent } from './carscomponent';

describe('Carscomponent', () => {
  let component: Carscomponent;
  let fixture: ComponentFixture<Carscomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carscomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Carscomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
