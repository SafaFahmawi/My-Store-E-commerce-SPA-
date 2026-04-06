import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductItemComponent } from './product-item.component';
import { RouterTestingModule } from '@angular/router/testing';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('ProductItemComponent', () => {
  let component: ProductItemComponent;
  let fixture: ComponentFixture<ProductItemComponent>;

  const mockProduct = { id: 1, name: 'Test Product', price: 10, imageUrl: 't.jpg', description: 'description' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductItemComponent, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductItemComponent);
    component = fixture.componentInstance;
    component.product = mockProduct;

    vi.stubGlobal('alert', vi.fn());

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit addToCartEvent when addToCart is called', () => {
    const emitSpy = vi.spyOn(component.addToCartEvent, 'emit');

    component.selectedQuantity = 3;

    component.addToCart();

    expect(emitSpy).toHaveBeenCalledWith({
      product: mockProduct,
      quantity: 3
    });
  });

  it('should update selectedQuantity correctly and be a number', () => {
    const event = { target: { value: '5' } };
    component.onQuantityChange(event);

    expect(component.selectedQuantity).toBe(5);
    expect(typeof component.selectedQuantity).toBe('number');
  });

  it('should display the product name in the template', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('h3');
    expect(title?.textContent).toContain(mockProduct.name);
  });
});