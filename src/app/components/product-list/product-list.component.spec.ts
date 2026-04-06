import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { provideRouter, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let productServiceMock: any;
  let cartServiceMock: any;

  const mockProducts: Product[] = [
    { 
      id: 1, 
      name: 'Product A', 
      price: 10, 
      imageUrl: 'a.jpg', 
      description: 'Test description' 
    }
  ];

  beforeEach(async () => {
    productServiceMock = {
      getProducts: vi.fn().mockReturnValue(of(mockProducts))
    };

    cartServiceMock = {
      addToCart: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [
        { provide: ProductService, useValue: productServiceMock },
        { provide: CartService, useValue: cartServiceMock },
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { params: of({}) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
  });

  it('should create the product list component', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load and display products', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const productItems = compiled.querySelectorAll('app-product-item');
    
    expect(component.products.length).toBe(1);
    expect(productItems.length).toBe(1);
  });

  it('should show empty state message when no products are available', async () => {
    productServiceMock.getProducts.mockReturnValue(of([]));
    
    component.loadProducts();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(component.products.length).toBe(0);
    expect(compiled.textContent).toContain('No products'); 
  });

  it('should call cartService when a product is added', () => {
    fixture.detectChanges();
    const testProduct = mockProducts[0];
    
    component.onAddToCart({ product: testProduct, quantity: 1 });

    expect(cartServiceMock.addToCart).toHaveBeenCalledWith(testProduct, 1);
  });
});