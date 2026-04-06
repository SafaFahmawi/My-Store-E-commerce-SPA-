import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailComponent } from './product-detail.component';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;
  let cartServiceMock: any;
  let productServiceMock: any;

  const mockProducts = [
    { id: 1, name: 'Product 1', price: 100, description: 'Desc 1', imageUrl: 'img1.jpg' }
  ];

  beforeEach(async () => {
    cartServiceMock = {
      addToCart: vi.fn()
    };

    productServiceMock = {
      getProducts: vi.fn().mockReturnValue(of(mockProducts))
    };

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent, RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: productServiceMock },
        { provide: CartService, useValue: cartServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '1' }))
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and load the correct product', () => {
    expect(component).toBeTruthy();
    component.product$.subscribe(product => {
      expect(product?.id).toBe(1);
    });
  });

  it('should update selectedQuantity correctly', () => {
    const event = { target: { value: '5' } };
    component.onQuantityChange(event);
    expect(component.selectedQuantity).toBe(5);
  });

  it('should call cartService.addToCart with correct data', () => {
    const testProduct = mockProducts[0];
    component.selectedQuantity = 3;
    component.addToCart(testProduct);
    expect(cartServiceMock.addToCart).toHaveBeenCalledWith(testProduct, 3);
  });

  it('should show success toast and hide it after timeout', async () => {
    vi.useFakeTimers();
    
    const testProduct = mockProducts[0];
    component.addToCart(testProduct);

    expect(component.showToast).toBe(true);

    vi.advanceTimersByTime(3000);

    expect(component.showToast).toBe(false);

    vi.useRealTimers();
  });

  it('should display the product name in the heading', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('h1.product-title');
    expect(title?.textContent).toContain('Product 1');
  });
});