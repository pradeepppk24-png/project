import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductForms } from './product-forms';

describe('ProductForms', () => {
  let component: ProductForms;
  let fixture: ComponentFixture<ProductForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductForms],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductForms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
