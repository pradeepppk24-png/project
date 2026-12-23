import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipilinecomponent } from './pipilinecomponent';

describe('Pipilinecomponent', () => {
  let component: Pipilinecomponent;
  let fixture: ComponentFixture<Pipilinecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pipilinecomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Pipilinecomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
